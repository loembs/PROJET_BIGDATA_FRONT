import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FraudService, FraudCheckResult } from '../../services/fraud';

@Component({
  selector: 'app-fraud-checker',
  imports: [FormsModule],
  templateUrl: './fraud-checker.html',
  styleUrl: './fraud-checker.css',
})
export class FraudChecker {
  private readonly fraudService = inject(FraudService);

  protected readonly operationTypes = ['CASH_OUT', 'TRANSFER', 'PAYMENT', 'CASH_IN'];
  protected readonly operationLabels: Record<string, string> = {
    CASH_OUT: 'Retrait d\'argent',
    TRANSFER: 'Transfert d\'argent',
    PAYMENT: 'Paiement',
    CASH_IN: 'Dépôt',
  };

  protected readonly form = signal({
    type: 'CASH_OUT',
    amount: 45000,
    oldbalanceOrg: 50000,
    newbalanceOrig: 5000,
  });

  protected readonly loading = signal(false);
  protected readonly error = signal<string | null>(null);
  protected readonly result = signal<FraudCheckResult | null>(null);

  protected readonly calculatedBalance = computed(() => {
    const { oldbalanceOrg, amount } = this.form();
    return Number(oldbalanceOrg) - Number(amount);
  });

  protected readonly probabilityPercent = computed(() => {
    const result = this.result();
    return result ? Math.round(result.probability * 100) : 0;
  });

  protected onSubmit(): void {
    this.loading.set(true);
    this.error.set(null);
    this.result.set(null);

    const payload = {
      type: this.form().type,
      amount: Number(this.form().amount),
      oldbalanceOrg: Number(this.form().oldbalanceOrg),
      newbalanceOrig: Number(this.form().newbalanceOrig),
    };

    this.fraudService.check(payload).subscribe({
      next: (response) => {
        this.result.set(response);
        this.loading.set(false);
      },
      error: (err: Error) => {
        this.error.set(err.message);
        this.loading.set(false);
      },
    });
  }
}
