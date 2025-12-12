import { Component } from '@angular/core';
import { NgOptimizedImage, CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ScrollRevealDirective } from '../services/scroll-reveal.directive';

interface Room {
  title: string;
  price: number;
  description: string;
  features: string[];
  images: string[];
}

@Component({
  selector: 'app-rooms',
  standalone: true,
  imports: [NgOptimizedImage, RouterLink, ScrollRevealDirective, CurrencyPipe],
  template: `
    <div class="bg-slate-50 min-h-screen pt-24 pb-20">
      <div class="container mx-auto px-6">
        <div class="text-center max-w-2xl mx-auto mb-16">
          <span appScrollReveal class="text-amber-600 font-bold uppercase tracking-widest text-xs mb-2 block">Accommodation</span>
          <h1 appScrollReveal class="text-5xl font-serif text-slate-900 mb-6 delay-100">Our Rooms</h1>
          <p appScrollReveal class="text-slate-600 delay-200">
            Designed for your utmost comfort, our rooms feature modern amenities, plush bedding, and elegant decor.
          </p>
        </div>

        <div class="space-y-24">
          @for (room of rooms; track room.title; let i = $index) {
            <div appScrollReveal class="flex flex-col lg:flex-row gap-12 items-center bg-white p-6 shadow-sm rounded-lg overflow-hidden" [class.lg:flex-row-reverse]="i % 2 !== 0">
              
              <!-- Image Gallery Grid -->
              <div class="lg:w-1/2 w-full h-[400px] grid grid-cols-2 grid-rows-2 gap-2">
                @for (img of room.images; track img; let imgIdx = $index) {
                  <div class="relative overflow-hidden w-full h-full group">
                    <img [ngSrc]="img" fill class="object-cover transition-transform duration-700 group-hover:scale-110" [alt]="room.title + ' ' + imgIdx">
                  </div>
                }
              </div>

              <!-- Content -->
              <div class="lg:w-1/2 w-full space-y-6">
                <div class="flex justify-between items-start">
                   <h2 class="text-3xl font-serif text-slate-900">{{ room.title }}</h2>
                   <div class="text-right">
                     <div class="text-amber-600 font-bold text-xl">{{ room.price | currency:'ETB ':'symbol':'1.0-0' }}</div>
                     <span class="text-xs text-slate-400">/ night</span>
                   </div>
                </div>
                
                <p class="text-slate-600 leading-relaxed">{{ room.description }}</p>

                <div class="border-t border-slate-100 pt-6">
                  <h3 class="text-sm font-bold uppercase text-slate-900 mb-4">Room Amenities</h3>
                  <div class="grid grid-cols-2 gap-y-2 gap-x-4">
                    @for (feature of room.features; track feature) {
                      <div class="flex items-center text-slate-600 text-sm">
                        <span class="text-amber-500 mr-2">✓</span> {{ feature }}
                      </div>
                    }
                  </div>
                </div>

                <div class="pt-4">
                  <a routerLink="/contact" class="inline-block bg-slate-900 text-white px-8 py-3 uppercase text-xs font-bold tracking-widest hover:bg-amber-600 transition-colors">
                    Book This Room
                  </a>
                </div>
              </div>

            </div>
          }
        </div>
      </div>
    </div>
  `
})
export class RoomsComponent {
  rooms: Room[] = [
    {
      title: "Standard Single Room",
      price: 5538,
      description: "Perfect for solo travelers, our Single Room offers a cozy retreat with a comfortable bed and a functional workspace. Enjoy the peace and quiet after a busy day in the city.",
      features: ["Free Wi-Fi", "Breakfast Included", "Work Desk", "Private Bathroom", "Daily Housekeeping", "Flat-screen TV"],
      images: [
        "https://images.trvl-media.com/lodging/20000000/19280000/19277600/19277552/18c3b927.jpg?impolicy=resizecrop&rw=1200&ra=fit",
        "https://images.trvl-media.com/lodging/20000000/19280000/19277600/19277552/d6ae7e07.jpg?impolicy=resizecrop&rw=1200&ra=fit",
        "https://images.trvl-media.com/lodging/20000000/19280000/19277600/19277552/bc8739c8.jpg?impolicy=resizecrop&rw=1200&ra=fit",
        "https://images.trvl-media.com/lodging/20000000/19280000/19277600/19277552/85766e7a.jpg?impolicy=resizecrop&rw=1200&ra=fit"
      ]
    },
    {
      title: "Deluxe Double Room",
      price: 7475,
      description: "Our Double Room provides extra space and luxury. Featuring a large double bed and a seating area, it is ideal for couples or those desiring more room to relax. Includes a modern ensuite bathroom.",
      features: ["King Size Bed", "Free Wi-Fi", "Breakfast Included", "City View", "Seating Area", "Minibar", "Rain Shower"],
      images: [
        "https://images.trvl-media.com/lodging/20000000/19280000/19277600/19277552/35497df2.jpg?impolicy=resizecrop&rw=1200&ra=fit",
        "https://images.trvl-media.com/lodging/20000000/19280000/19277600/19277552/6f2615f2.jpg?impolicy=resizecrop&rw=1200&ra=fit",
        "https://images.trvl-media.com/lodging/20000000/19280000/19277600/19277552/16b8f841.jpg?impolicy=resizecrop&rw=1200&ra=fit",
        "https://images.trvl-media.com/lodging/20000000/19280000/19277600/19277552/bbfd9d19.jpg?impolicy=resizecrop&rw=1200&ra=fit"
      ]
    },
     {
      title: "Executive Suite (Living)",
      price: 9837,
      description: "Experience the ultimate in luxury with our Executive Suite. Featuring a separate living area, dining space, and premium furnishings, it's your home away from home.",
      features: ["Separate Living Area", "Dining Table", "24/7 Room Service", "Luxury Toiletries", "Coffee Machine", "Bathrobes & Slippers"],
      images: [
        "https://images.trvl-media.com/lodging/20000000/19280000/19277600/19277552/f338f7e0.jpg?impolicy=resizecrop&rw=1200&ra=fit",
        "https://images.trvl-media.com/lodging/20000000/19280000/19277600/19277552/e48cba07.jpg?impolicy=resizecrop&rw=1200&ra=fit",
        "https://images.trvl-media.com/lodging/20000000/19280000/19277600/19277552/d4b70b79.jpg?impolicy=resizecrop&rw=1200&ra=fit",
        "https://images.trvl-media.com/lodging/20000000/19280000/19277600/19277552/0cceb637.jpg?impolicy=resizecrop&rw=1200&ra=fit"
      ]
    }
  ];
}