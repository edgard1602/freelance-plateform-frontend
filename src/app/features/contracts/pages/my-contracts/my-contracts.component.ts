import { Component, inject, signal, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { LucideAngularModule, Check, LoaderCircle, Clock, FileText, Star } from 'lucide-angular';
import { ContractService } from '../../services/contract.service';
import { ContractDto } from '../../models/contract.model';
import { CONTRACT_STATUS_TOKENS } from '../../../../shared/ui/badge/status-tokens';
import { TokenStorageService } from '../../../../core/services/token-storage.service';
import { ReviewModalComponent } from '../../../reviews/components/review-modal/review-modal.component';

@Component({
  selector: 'app-my-contracts',
  standalone: true,
  imports: [RouterLink, CurrencyPipe, DatePipe, LucideAngularModule, ReviewModalComponent],
  templateUrl: './my-contracts.component.html',
})
export class MyContractsComponent implements OnInit {
  private contractService = inject(ContractService);
  private tokenStorage = inject(TokenStorageService);

  readonly Check = Check;
  readonly LoaderCircle = LoaderCircle;
  readonly Clock = Clock;
  readonly FileText = FileText;
  readonly Star = Star;

  statusTokens = CONTRACT_STATUS_TOKENS;
  currentUser = this.tokenStorage.currentUser;

  contracts = signal<ContractDto[]>([]);
  loading = signal(true);
  confirmingId = signal<string | null>(null);
  reviewModalContract = signal<ContractDto | null>(null);
  reviewedContractIds = signal<Set<string>>(new Set());

  ngOnInit(): void {
    this.load();
  }

  private load(): void {
    this.loading.set(true);
    this.contractService.getMyContracts(undefined, 0, 50).subscribe({
      next: (res) => {
        this.contracts.set(res.content);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
      },
    });
  }

  isClientOf(contract: ContractDto): boolean {
    return this.currentUser()?.id === contract.clientId;
  }

  hasConfirmed(contract: ContractDto): boolean {
    return this.isClientOf(contract)
      ? contract.clientConfirmedCompletion
      : contract.freelancerConfirmedCompletion;
  }

  otherPartyName(contract: ContractDto): string {
    return this.isClientOf(contract) ? contract.freelancerName : contract.clientName;
  }

  confirm(contract: ContractDto): void {
    if (this.confirmingId()) return;
    this.confirmingId.set(contract.id);

    this.contractService.confirmCompletion(contract.id).subscribe({
      next: (updated) => {
        this.contracts.update((list) => list.map((c) => (c.id === updated.id ? updated : c)));
        this.confirmingId.set(null);
      },
      error: () => {
        this.confirmingId.set(null);
      },
    });
  }

  openReviewModal(contract: ContractDto): void {
    this.reviewModalContract.set(contract);
  }

  onReviewModalClosed(): void {
    this.reviewModalContract.set(null);
  }

  onReviewSubmitted(contractId: string): void {
    this.reviewModalContract.set(null);
    this.reviewedContractIds.update((set) => new Set(set).add(contractId));
  }

  hasReviewed(contractId: string): boolean {
    return this.reviewedContractIds().has(contractId);
  }
  otherPartyId(contract: ContractDto): string {
    return this.isClientOf(contract) ? contract.freelancerId : contract.clientId;
  }
}