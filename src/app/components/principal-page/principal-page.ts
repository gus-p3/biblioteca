import { AfterViewInit, Component } from '@angular/core';

@Component({
  selector: 'app-principal-page',
  standalone: false,
  templateUrl: './principal-page.html',
  styleUrl: './principal-page.css'
})
export class PrincipalPage implements AfterViewInit {
  

    private currentIndex = 0;
  private cardWidth = 320;
  private gap = 32;

  ngAfterViewInit() {
    this.centerCarousel();
  }

  centerCarousel() {
    const track = document.querySelector('.carousel-track') as HTMLElement;
    if (track && track.children.length > 0) {
      const containerWidth = track.parentElement?.clientWidth || 0;
      const visibleCards = Math.floor(containerWidth / (this.cardWidth + this.gap));
      this.currentIndex = Math.floor((track.children.length - visibleCards) / 2);
      this.updateCarousel();
    }
  }

  moveCarousel(direction: number) {
    const track = document.querySelector('.carousel-track') as HTMLElement;
    if (track) {
      this.currentIndex += direction;
      
      // Limitar el índice para que no se salga de los límites
      const maxIndex = track.children.length - 1;
      this.currentIndex = Math.max(0, Math.min(this.currentIndex, maxIndex));
      
      this.updateCarousel();
    }
  }

  private updateCarousel() {
    const track = document.querySelector('.carousel-track') as HTMLElement;
    if (track) {
      const transformValue = -this.currentIndex * (this.cardWidth + this.gap);
      track.style.transform = `translateX(${transformValue}px)`;
    }
  }
}