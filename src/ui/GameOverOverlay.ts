import gsap from 'gsap';
import { formatCurrency } from '../utils/math';

export class GameOverOverlay {
  el: HTMLElement;
  private winningsEl: HTMLElement;
  private onAddWallet: () => void;
  private onRetry: () => void;

  constructor(onAddWallet: () => void, onRetry: () => void) {
    this.onAddWallet = onAddWallet;
    this.onRetry = onRetry;
    this.el = document.getElementById('goOv')!;
    this.winningsEl = document.getElementById('goWinnings')!;

    document.getElementById('goWalletBtn')!.addEventListener('click', () => this.onAddWallet());
    document.getElementById('goRetryBtn')!.addEventListener('click', () => this.onRetry());
  }

  show(winnings: number): void {
    this.winningsEl.textContent = formatCurrency(winnings);
    this.el.style.display = 'flex';
    gsap.fromTo(this.el,
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 0.5, ease: 'back.out(1.2)' },
    );
    // Animate the winnings number
    gsap.fromTo(this.winningsEl,
      { scale: 0.5 },
      { scale: 1, duration: 0.6, ease: 'elastic.out(1, 0.5)', delay: 0.2 },
    );
  }

  hide(): void {
    gsap.to(this.el, {
      opacity: 0, y: 20, duration: 0.3, ease: 'power2.in',
      onComplete: () => { this.el.style.display = 'none'; },
    });
  }
}
