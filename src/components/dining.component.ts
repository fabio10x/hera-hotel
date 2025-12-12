import { Component } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { ScrollRevealDirective } from '../services/scroll-reveal.directive';

@Component({
  selector: 'app-dining',
  standalone: true,
  imports: [NgOptimizedImage, ScrollRevealDirective],
  template: `
    <!-- Header -->
    <div class="relative h-[60vh] flex items-center justify-center">
      <div class="absolute inset-0 bg-black/50 z-10"></div>
      <img 
        ngSrc="https://images.trvl-media.com/lodging/20000000/19280000/19277600/19277552/7bc4712a.jpg?impolicy=resizecrop&rw=1200&ra=fit" 
        fill priority 
        class="object-cover" 
        alt="Hera Dining"
      >
      <div class="relative z-20 text-center text-white p-6">
        <h1 appScrollReveal class="text-5xl md:text-6xl font-serif mb-4">Dining & Lounge</h1>
        <p appScrollReveal class="text-xl font-light tracking-wide delay-100">Exquisite flavors in an elegant setting</p>
      </div>
    </div>

    <!-- Content -->
    <section class="py-20 bg-white">
      <div class="container mx-auto px-6">
        
        <div class="grid md:grid-cols-2 gap-16 items-center mb-24">
          <div appScrollReveal class="space-y-6">
            <h2 class="text-3xl font-serif text-slate-900">The Restaurant</h2>
            <div class="w-16 h-1 bg-amber-600"></div>
            <p class="text-slate-600 leading-loose">
              Start your day with a rich breakfast buffet featuring fresh fruits, pastries, and traditional Ethiopian coffee. For lunch and dinner, our chefs prepare a fusion of local Habesha dishes and international cuisine, ensuring every palate is satisfied.
            </p>
            <ul class="space-y-2 text-slate-700">
               <li class="flex items-center"><span class="text-amber-600 mr-2">●</span> Breakfast: 6:00 AM - 10:00 AM</li>
               <li class="flex items-center"><span class="text-amber-600 mr-2">●</span> Lunch: 12:00 PM - 3:00 PM</li>
               <li class="flex items-center"><span class="text-amber-600 mr-2">●</span> Dinner: 6:00 PM - 10:00 PM</li>
            </ul>
          </div>
          <div appScrollReveal class="grid grid-cols-2 gap-4 delay-100">
            <div class="h-64 relative overflow-hidden rounded-lg">
               <img ngSrc="https://images.trvl-media.com/lodging/20000000/19280000/19277600/19277552/7bc4712a.jpg?impolicy=resizecrop&rw=1200&ra=fit" fill class="object-cover hover:scale-105 transition-transform duration-500" alt="Dining 1">
            </div>
             <div class="h-64 relative overflow-hidden rounded-lg mt-8">
               <img ngSrc="https://images.trvl-media.com/lodging/20000000/19280000/19277600/19277552/d6fcf5f9.jpg?impolicy=resizecrop&rw=1200&ra=fit" fill class="object-cover hover:scale-105 transition-transform duration-500" alt="Dining 2">
            </div>
          </div>
        </div>

        <div class="grid md:grid-cols-2 gap-16 items-center">
          <div appScrollReveal class="md:order-2 space-y-6">
            <h2 class="text-3xl font-serif text-slate-900">Lobby Lounge</h2>
            <div class="w-16 h-1 bg-amber-600"></div>
            <p class="text-slate-600 leading-loose">
              Our spacious living and lounge areas are perfect for casual meetings or relaxing with a drink. Enjoy the comfortable seating, calming ambiance, and attentive service from our staff.
            </p>
            <p class="text-slate-600">
              Ideal for afternoon tea or evening cocktails.
            </p>
          </div>
          <div appScrollReveal class="md:order-1 grid grid-cols-2 gap-4 delay-100">
             <div class="h-64 relative overflow-hidden rounded-lg shadow-lg">
               <img ngSrc="https://images.trvl-media.com/lodging/20000000/19280000/19277600/19277552/f338f7e0.jpg?impolicy=resizecrop&rw=1200&ra=fit" fill class="object-cover hover:scale-105 transition-transform duration-500" alt="Lounge Area">
            </div>
             <div class="h-64 relative overflow-hidden rounded-lg shadow-lg mt-8">
               <img ngSrc="https://images.trvl-media.com/lodging/20000000/19280000/19277600/19277552/d3f647f6.jpg?impolicy=resizecrop&rw=1200&ra=fit" fill class="object-cover hover:scale-105 transition-transform duration-500" alt="Lounge Detail">
            </div>
          </div>
        </div>

      </div>
    </section>
  `
})
export class DiningComponent {}