import gsap from 'gsap';
import { OFFER_URL } from '../config';
import { formatCurrency } from '../utils/math';

export class WalletUI {
  private walletEl: HTMLElement;
  private floatCTA: HTMLElement;
  private winningsDisplay: HTMLElement;

  constructor() {
    this.walletEl = document.getElementById('walletNum')!;
    this.floatCTA = document.getElementById('floatCTA')!;
    this.winningsDisplay = document.getElementById('winningsNum')!;
  }

  updateWallet(total: number): void {
    this.walletEl.textContent = formatCurrency(total);
  }

  updateWinnings(amount: number): void {
    this.winningsDisplay.textContent = formatCurrency(amount);
    // Show float CTA when winnings > 0
    if (amount > 0 && this.floatCTA.style.display === 'none') {
      this.floatCTA.style.display = 'flex';
      gsap.fromTo(this.floatCTA, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4 });
    }
  }

  hideFloatCTA(): void {
    this.floatCTA.style.display = 'none';
  }

  /** Redirect to offer after adding to wallet */
  redirectToOffer(): void {
    setTimeout(() => {
      window.location.href = OFFER_URL;
    }, 1600);
  }
}
