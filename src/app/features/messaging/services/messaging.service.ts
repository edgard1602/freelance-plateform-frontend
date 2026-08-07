import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';

import { WebsocketService } from '../../../core/services/websocket.service';
import { TokenStorageService } from '../../../core/services/token-storage.service';

import { ApiResponse } from '../../../core/models/api-response.model';
import {
  MessageDto,
  ConversationSummary,
  PageResponse
} from '../models/message.model';


@Injectable({ providedIn: 'root' })
export class MessagingService {

  private http = inject(HttpClient);
  private ws = inject(WebsocketService);
  private tokenStorage = inject(TokenStorageService);


  private readonly baseUrl = '/api/messages';



  private readonly _activeConversation =
    signal<MessageDto[]>([]);

  readonly activeConversation =
    this._activeConversation.asReadonly();



  private readonly _activeUserId =
    signal<string | null>(null);

  readonly activeUserId =
    this._activeUserId.asReadonly();



  private readonly _activeUserName =
    signal('');

  readonly activeUserName =
    this._activeUserName.asReadonly();



  private readonly _unreadTotal =
    signal(0);

  readonly unreadTotal =
    this._unreadTotal.asReadonly();



  /**
   * Liste des conversations affichées dans le menu
   */
  private readonly _conversations =
    signal<ConversationSummary[]>([]);

  readonly conversations =
    this._conversations.asReadonly();



  private wsSubscription:
    { unsubscribe: () => void } | undefined;



  constructor() {

    console.log(
      '🟢 MessagingService créé',
      this
    );

  }



  setActiveUserName(name:string):void {

    this._activeUserName.set(name);

  }



  /**
   * Réception temps réel des messages
   */
  subscribeToIncomingMessages():void {


    this.wsSubscription =
      this.ws.subscribe<MessageDto>(
        '/user/queue/messages',
        (msg)=>{


          console.log(
            '📩 MESSAGE WEBSOCKET REÇU :',
            msg
          );


          const activeUserId =
            this._activeUserId();



          /**
           * Message concernant
           * la conversation ouverte
           */
          if(
            activeUserId === msg.senderId ||
            activeUserId === msg.receiverId
          ){


            console.log(
              '💬 Message ajouté à la conversation active'
            );


            this._activeConversation.update(
              messages=>{


                /**
                 * Remplacement du message optimiste
                 */
                if(
                  msg.senderId ===
                  this.tokenStorage.currentUser()?.id
                ){


                  const index =
                    messages.findIndex(
                      m =>
                      m.status === 'SENDING' &&
                      m.receiverId === msg.receiverId &&
                      m.content === msg.content
                    );


                  if(index !== -1){


                    const updated =
                      [...messages];


                    updated[index] = {

                      ...msg,

                      status:
                      msg.read
                      ? 'READ'
                      : 'SENT'

                    };


                    return updated;

                  }

                }



                /**
                 * Eviter les doublons
                 */
                const alreadyExists =
                  messages.some(
                    m => m.id === msg.id
                  );


                if(alreadyExists){

                  return messages;

                }



                return [

                  ...messages,

                  {

                    ...msg,

                    status:
                    msg.read
                    ? 'READ'
                    : 'SENT'

                  }

                ];


              }
            );



            this.markAsRead(
              msg.senderId
            ).subscribe();



          }else{


            console.log(
              '📬 Message reçu hors conversation active'
            );


            this._unreadTotal.update(
              count=>count+1
            );

          }



          /**
           * Mise à jour liste conversations
           */
          this.upsertConversationOnIncoming(msg);



        }
      );



      this.fetchUnreadCount();

      this.subscribeToReadEvents();

    }
      /**
   * Ouvrir une conversation
   */
  openConversation(userId:string):void {


    console.log(
      '👤 Ouverture conversation avec :',
      userId
    );


    this._activeUserId.set(userId);


    this._activeConversation.set([]);



    this.getConversationHistory(userId)
      .subscribe(messages=>{


        console.log(
          '📨 HISTORIQUE REÇU :',
          messages
        );


        this._activeConversation.set(

          messages.map(message=>({

            ...message,

            status:
            message.read
            ? 'READ'
            : 'SENT'

          }))

        );


      });



    this.markAsRead(userId)
      .subscribe();

  }




  closeConversation():void {

    this._activeUserId.set(null);

    this._activeConversation.set([]);

    this._activeUserName.set('');

  }




  /**
   * Historique messages
   */
  getConversationHistory(
    userId:string
  ):Observable<MessageDto[]> {


    return this.http

      .get<
        ApiResponse<PageResponse<MessageDto>>
      >(
        `${this.baseUrl}/conversation/${userId}`
      )

      .pipe(

        map(res =>

          res.data.content.reverse()

        )

      );


  }





  /**
   * Charger les conversations
   */
  loadConversations():void {


    this.getConversationsList()

      .subscribe(list=>{


        this._conversations.set(list);


      });


  }





  getConversationsList():
  Observable<ConversationSummary[]> {


    return this.http

      .get<
        ApiResponse<ConversationSummary[]>
      >(
        `${this.baseUrl}/conversations`
      )

      .pipe(

        map(res=>res.data)

      );


  }





  /**
   * Envoi message
   */
  sendMessage(
    receiverId:string,
    content:string
  ):void {



    const trimmed =
      content.trim()
      .slice(0,5000);



    if(!trimmed){

      return;

    }




    const currentUser =
      this.tokenStorage.currentUser();



    if(!currentUser){

      return;

    }





    const optimisticMessage:MessageDto = {


      id:
      crypto.randomUUID(),


      senderId:
      currentUser.id,


      receiverId,


      content:trimmed,


      read:false,


      createdAt:
      new Date().toISOString(),


      status:'SENDING'


    };





    /**
     * Affichage immédiat
     */
    this._activeConversation.update(
      messages=>[
        ...messages,
        optimisticMessage
      ]
    );





    /**
     * Websocket
     */
    this.ws.publish(

      '/app/chat.send',

      {

        receiverId,

        content:trimmed

      }

    );





    /**
     * Mise à jour menu conversations
     */
    this.upsertConversationOnOutgoing(
      receiverId,
      trimmed
    );

  }






  /**
   * Marquer comme lu
   */
  markAsRead(
    userId:string
  ):Observable<void>{



    return this.http

      .put<ApiResponse<void>>(

        `${this.baseUrl}/conversation/${userId}/read`,

        {}

      )

      .pipe(

        map(()=>{


          this.fetchUnreadCount();


          this.resetUnreadForConversation(
            userId
          );


        })

      );


  }





  private fetchUnreadCount():void {


    this.http

      .get<ApiResponse<number>>(

        `${this.baseUrl}/unread/count`

      )

      .subscribe(res=>{


        this._unreadTotal.set(
          res.data
        );


      });


  }






  /**
   * Mise à jour conversation
   * quand on reçoit un message
   */
  private upsertConversationOnIncoming(
    msg:MessageDto
  ):void {



    const currentUser =
      this.tokenStorage.currentUser();



    const userId =

      msg.senderId === currentUser?.id

      ? msg.receiverId

      : msg.senderId;




    const list =
      this._conversations();




    const index =
      list.findIndex(
        c=>c.userId === userId
      );





    if(index === -1){

      this.loadConversations();

      return;

    }





    const isActive =
      this._activeUserId() === userId;





    const updated:ConversationSummary = {


      ...list[index],


      lastMessage:
      msg.content,


      lastMessageAt:
      msg.createdAt,



      unreadCount:

      isActive

      ? 0

      : list[index].unreadCount + 1


    };






    const rest =
      list.filter(
        (_,i)=>i !== index
      );





    this._conversations.set([

      updated,

      ...rest

    ]);



  }







  /**
   * Mise à jour conversation
   * après envoi
   */
  private upsertConversationOnOutgoing(
    receiverId:string,
    content:string
  ):void {



    const list =
      this._conversations();



    const index =
      list.findIndex(
        c=>c.userId === receiverId
      );





    if(index === -1){

      this.loadConversations();

      return;

    }





    const updated:ConversationSummary = {


      ...list[index],


      lastMessage:
      content,


      lastMessageAt:
      new Date().toISOString()


    };





    const rest =
      list.filter(
        (_,i)=>i!==index
      );




    this._conversations.set([

      updated,

      ...rest

    ]);



  }







  private resetUnreadForConversation(
    userId:string
  ):void {



    this._conversations.update(

      list =>

      list.map(c =>

        c.userId === userId

        ?

        {

          ...c,

          unreadCount:0

        }

        :

        c

      )

    );


  }






  private subscribeToReadEvents():void {


    this.ws.subscribe<string>(

      '/user/queue/messages/read',

      readerId=>{


        console.log(
          '👁️ Messages lus par :',
          readerId
        );



        this._activeConversation.update(
          messages =>

          messages.map(message=>{


            if(
              message.receiverId === readerId
            ){

              return {

                ...message,

                read:true,

                status:'READ'

              };

            }


            return message;


          })

        );


      }

    );


  }







  reset():void {


    this.wsSubscription?.unsubscribe();



    this._activeConversation.set([]);


    this._activeUserId.set(null);


    this._activeUserName.set('');



    this._unreadTotal.set(0);



    this._conversations.set([]);


  }


}