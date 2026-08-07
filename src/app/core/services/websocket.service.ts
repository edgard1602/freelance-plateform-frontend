// core/services/websocket.service.ts — ajout d'un callback onConnect
import { Injectable, signal } from '@angular/core';
import { Client, IMessage } from '@stomp/stompjs';
import SockJS from 'sockjs-client';
import { TokenStorageService } from './token-storage.service';
import { inject } from '@angular/core';

export type WsStatus = 'connected' | 'connecting' | 'disconnected' | 'error';

@Injectable({ providedIn: 'root' })
export class WebsocketService {
  private tokenStorage = inject(TokenStorageService);
  private stompClient: Client | null = null;

  private readonly _status = signal<WsStatus>('disconnected');
  readonly status = this._status.asReadonly();

  private pendingSubscriptions: Array<() => void> = [];

  connect(): void {
    if (this.stompClient?.active) return;

    this._status.set('connecting');

    this.stompClient = new Client({
      webSocketFactory: () => new SockJS('/api/ws'),
      connectHeaders: {
        Authorization: `Bearer ${this.tokenStorage.accessToken()}`,
      },
      reconnectDelay: 4000,
      onConnect: () => {
        console.log('✅ STOMP CONNECTED');
        this._status.set('connected');
        // Exécute toutes les souscriptions en attente une fois la connexion réellement établie
        this.pendingSubscriptions.forEach(fn => fn());
        this.pendingSubscriptions = [];
      },
      onDisconnect: () => this._status.set('disconnected'),
      onWebSocketError: () => this._status.set('error'),
      onStompError: () => this._status.set('error'),
    });

    this.stompClient.activate();
  }

  subscribe<T>(destination: string, callback: (msg: T) => void) {
    if (this.stompClient?.connected) {
      return this.stompClient.subscribe(destination, (message: IMessage) => {
        callback(JSON.parse(message.body));
      });
    } else {
      // Reporte la souscription jusqu'à ce que la connexion soit établie
      this.pendingSubscriptions.push(() => this.subscribe(destination, callback));
      return undefined;
    }
  }

  publish(destination: string, body: unknown): void {
    this.stompClient?.publish({ destination, body: JSON.stringify(body) });
  }

  disconnect(): void {
    this.stompClient?.deactivate();
    this.stompClient = null;
    this._status.set('disconnected');
    this.pendingSubscriptions = [];
  }
}