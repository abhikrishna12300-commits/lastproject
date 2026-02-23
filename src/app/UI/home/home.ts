import { Component, AfterViewInit } from '@angular/core';

declare var bootstrap: any;

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements AfterViewInit {
  private carousel: any = null;
  private autoSlideInterval = 2000; // Auto-slide every 2 seconds

  ngAfterViewInit(): void {
    const carouselElement = document.getElementById('carouselBanners');
    if (carouselElement) {
      // Initialize Bootstrap carousel
      this.carousel = new bootstrap.Carousel(carouselElement, {
        interval: false, // Disable automatic sliding
        wrap: true, // Loop back to start
        touch: true, // Enable touch/swipe support
        ride: false // Disable automatic slide on page load
      });
    }
  }

  // You can call these methods to control the carousel
  changeAutoSlideInterval(milliseconds: number): void {
    this.autoSlideInterval = milliseconds;
    if (this.carousel) {
      this.carousel.dispose();
      const carouselElement = document.getElementById('carouselBanners');
      if (carouselElement) {
        this.carousel = new bootstrap.Carousel(carouselElement, {
          interval: this.autoSlideInterval,
          wrap: true,
          touch: true,
          ride: 'carousel'
        });
      }
    }
  }

  stopAutoSlide(): void {
    if (this.carousel) {
      this.carousel.pause();
    }
  }

  startAutoSlide(): void {
    if (this.carousel) {
      this.carousel.cycle();
    }
  }
}
