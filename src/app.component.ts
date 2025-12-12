import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, NgClass],
  template: `
    <nav class="fixed w-full z-50 transition-all duration-300" 
         [class.bg-white]="isScrolled()" 
         [class.shadow-md]="isScrolled()"
         [class.bg-black/30]="!isScrolled() && !isMenuOpen()"
         [class.backdrop-blur-sm]="!isScrolled() && !isMenuOpen()"
         [class.py-2]="isScrolled()" 
         [class.py-4]="!isScrolled()">
      <div class="container mx-auto px-6 flex justify-between items-center">
        <!-- Logo -->
        <a routerLink="/" class="text-2xl font-bold tracking-wider flex flex-col items-center group">
           <span [class.text-amber-500]="isScrolled()" [class.text-white]="!isScrolled()">HERA ADDIS</span>
           <span class="text-xs tracking-[0.3em] opacity-80" [class.text-slate-600]="isScrolled()" [class.text-slate-200]="!isScrolled()">HOTEL</span>
        </a>

        <!-- Desktop Menu -->
        <div class="hidden md:flex space-x-8 items-center">
          @for (link of links; track link.path) {
            <a [routerLink]="link.path" 
               routerLinkActive="text-amber-500 font-semibold" 
               [routerLinkActiveOptions]="{exact: true}"
               class="uppercase text-sm tracking-widest hover:text-amber-500 transition-colors"
               [class.text-slate-800]="isScrolled()"
               [class.text-white]="!isScrolled()">
              {{ link.label }}
            </a>
          }
          <a routerLink="/contact" class="px-5 py-2 bg-amber-600 text-white text-sm font-semibold uppercase tracking-wider hover:bg-amber-700 transition-colors rounded-sm">
            Book Now
          </a>
        </div>

        <!-- Mobile Menu Button -->
        <button (click)="toggleMenu()" class="md:hidden focus:outline-none" [class.text-slate-800]="isScrolled()" [class.text-white]="!isScrolled()">
          <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            @if (isMenuOpen()) {
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
            } @else {
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
            }
          </svg>
        </button>
      </div>

      <!-- Mobile Menu Dropdown -->
      @if (isMenuOpen()) {
        <div class="md:hidden bg-white shadow-xl absolute w-full left-0 top-full">
          <div class="flex flex-col py-4 px-6 space-y-4">
            @for (link of links; track link.path) {
              <a [routerLink]="link.path" 
                 (click)="closeMenu()"
                 routerLinkActive="text-amber-600 font-bold pl-2 border-l-4 border-amber-600"
                 class="text-slate-800 uppercase text-sm tracking-widest hover:text-amber-600 block py-2">
                {{ link.label }}
              </a>
            }
          </div>
        </div>
      }
    </nav>

    <main class="min-h-screen">
      <router-outlet></router-outlet>
    </main>

    <footer class="bg-slate-900 text-slate-300 py-12">
      <div class="container mx-auto px-6 grid md:grid-cols-3 gap-8">
        <div>
          <h3 class="text-white text-xl font-serif mb-4">Hera Addis Hotel</h3>
          <p class="mb-4 text-sm leading-relaxed">Experience luxury and comfort in the heart of Addis Ababa. Your perfect stay awaits at Lancha.</p>
          <div class="text-amber-500 font-bold">HERA ADDIS HOTEL</div>
        </div>
        <div>
          <h4 class="text-white text-lg font-serif mb-4">Contact Us</h4>
          <p class="mb-2 text-sm"><span class="block text-slate-500 text-xs uppercase">Phone</span> 096 001 4444</p>
          <p class="mb-2 text-sm"><span class="block text-slate-500 text-xs uppercase">Address</span> XQR3+7G, Addis Ababa (Lancha)</p>
          <p class="text-sm"><span class="block text-slate-500 text-xs uppercase">Email</span> info@heraaddis.com</p>
        </div>
        <div>
          <h4 class="text-white text-lg font-serif mb-4">Amenities</h4>
          <div class="grid grid-cols-2 gap-2 text-sm">
            <span>✓ Free WiFi</span>
            <span>✓ Free Breakfast</span>
            <span>✓ Parking</span>
            <span>✓ Room Service</span>
            <span>✓ Restaurant</span>
            <span>✓ Concierge</span>
          </div>
        </div>
      </div>
      <div class="border-t border-slate-800 mt-12 pt-8 text-center text-xs text-slate-500">
        &copy; 2024 Hera Addis Hotel. All rights reserved.
      </div>
    </footer>
  `
})
export class AppComponent {
  isScrolled = signal(false);
  isMenuOpen = signal(false);

  links = [
    { path: '/', label: 'Home' },
    { path: '/rooms', label: 'Rooms' },
    { path: '/dining', label: 'Dining' },
    { path: '/contact', label: 'Contact' }
  ];

  constructor() {
    // Basic scroll listener for navbar style
    if (typeof window !== 'undefined') {
      window.addEventListener('scroll', () => {
        this.isScrolled.set(window.scrollY > 50);
      });
    }
  }

  toggleMenu() {
    this.isMenuOpen.update(v => !v);
  }

  closeMenu() {
    this.isMenuOpen.set(false);
  }
}