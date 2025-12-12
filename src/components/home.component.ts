import { Component } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ScrollRevealDirective } from '../services/scroll-reveal.directive';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [NgOptimizedImage, RouterLink, ScrollRevealDirective],
  template: `
    <!-- Hero Section -->
    <header class="relative h-[85vh] w-full overflow-hidden">
      <div class="absolute inset-0 bg-black/40 z-10"></div>
      <img 
        ngSrc="https://images.trvl-media.com/lodging/20000000/19280000/19277600/19277552/c07f4ce4.jpg?impolicy=resizecrop&rw=1200&ra=fit" 
        fill priority 
        alt="Hera Addis Hotel Exterior"
        class="object-cover w-full h-full animate-kenburns"
      >
      
      <div class="absolute z-20 inset-0 flex flex-col justify-center items-center text-center text-white px-4">
        <h2 appScrollReveal class="text-xs md:text-sm font-bold tracking-[0.5em] uppercase mb-4 text-amber-400">Welcome to</h2>
        <h1 appScrollReveal class="text-5xl md:text-7xl font-serif font-bold mb-6 drop-shadow-lg delay-100">Hera Addis</h1>
        <p appScrollReveal class="text-lg md:text-xl font-light mb-8 max-w-2xl text-slate-100 delay-200">
          Experience the pinnacle of Ethiopian hospitality in the heart of Addis Ababa.
        </p>
        <div appScrollReveal class="flex gap-4 delay-300">
          <a routerLink="/rooms" class="bg-amber-600 hover:bg-amber-700 text-white px-8 py-3 uppercase tracking-wider text-sm font-semibold transition-colors duration-300">
            View Rooms
          </a>
          <a routerLink="/contact" class="border border-white hover:bg-white hover:text-slate-900 text-white px-8 py-3 uppercase tracking-wider text-sm font-semibold transition-colors duration-300">
            Book Now
          </a>
        </div>
      </div>
    </header>

    <!-- Welcome / About -->
    <section class="py-20 bg-white">
      <div class="container mx-auto px-6 text-center max-w-4xl">
        <span appScrollReveal class="text-amber-600 text-sm font-bold uppercase tracking-widest mb-2 block">Discover</span>
        <h2 appScrollReveal class="text-4xl font-serif text-slate-900 mb-8 delay-100">A Stay Like No Other</h2>
        <p appScrollReveal class="text-slate-600 leading-loose mb-10 delay-200 text-lg">
          Located in the vibrant Lancha area of Addis Ababa, Hera Addis Hotel offers a blend of modern luxury and traditional warmth. Whether you are here for business or leisure, our 3-star amenities, free Wi-Fi, and exquisite dining ensure a memorable stay.
        </p>
        <div appScrollReveal class="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 delay-300">
          <div class="p-6 bg-slate-50">
            <div class="text-amber-600 text-3xl mb-4">✦</div>
            <h3 class="font-serif text-xl mb-2">Prime Location</h3>
            <p class="text-slate-500 text-sm">Located centrally in Lancha, giving you easy access to the city.</p>
          </div>
          <div class="p-6 bg-slate-50">
            <div class="text-amber-600 text-3xl mb-4">☕</div>
            <h3 class="font-serif text-xl mb-2">Free Breakfast</h3>
            <p class="text-slate-500 text-sm">Start your day with our complimentary delicious breakfast spread.</p>
          </div>
          <div class="p-6 bg-slate-50">
            <div class="text-amber-600 text-3xl mb-4">📶</div>
            <h3 class="font-serif text-xl mb-2">High-Speed WiFi</h3>
            <p class="text-slate-500 text-sm">Stay connected with our complimentary high-speed internet access.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Rooms Teaser -->
    <section class="py-20 bg-slate-100">
      <div class="container mx-auto px-6">
        <div class="flex flex-col md:flex-row items-center gap-12">
          <div appScrollReveal class="md:w-1/2 relative h-[400px] w-full shadow-xl">
             <img 
              ngSrc="https://images.trvl-media.com/lodging/20000000/19280000/19277600/19277552/35497df2.jpg?impolicy=resizecrop&rw=1200&ra=fit" 
              fill 
              class="object-cover"
              alt="Luxury Room"
            >
          </div>
          <div appScrollReveal class="md:w-1/2 delay-100">
            <h4 class="text-amber-600 font-bold uppercase tracking-widest text-sm mb-2">Accommodation</h4>
            <h2 class="text-4xl font-serif text-slate-900 mb-6">Comfort & Elegance</h2>
            <p class="text-slate-600 mb-8 leading-relaxed">
              Our rooms are designed to provide the ultimate relaxation. From our standard single rooms to our spacious double suites, every detail is crafted for your comfort. Enjoy premium bedding, modern bathrooms, and stunning views of Addis Ababa.
            </p>
            <a routerLink="/rooms" class="inline-block border-b-2 border-amber-600 text-slate-900 pb-1 font-semibold hover:text-amber-600 transition-colors">
              Explore Our Rooms
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- Dining Teaser -->
    <section class="py-20">
      <div class="container mx-auto px-6">
        <div class="flex flex-col md:flex-row-reverse items-center gap-12">
          <div appScrollReveal class="md:w-1/2 relative h-[400px] w-full shadow-xl">
             <img 
              ngSrc="https://images.trvl-media.com/lodging/20000000/19280000/19277600/19277552/7bc4712a.jpg?impolicy=resizecrop&rw=1200&ra=fit" 
              fill 
              class="object-cover"
              alt="Dining Area"
            >
          </div>
          <div appScrollReveal class="md:w-1/2 delay-100 text-right md:text-right">
            <h4 class="text-amber-600 font-bold uppercase tracking-widest text-sm mb-2">Dining</h4>
            <h2 class="text-4xl font-serif text-slate-900 mb-6">Taste of Excellence</h2>
            <p class="text-slate-600 mb-8 leading-relaxed">
              Indulge in a culinary journey at our in-house restaurant. We serve a variety of local Ethiopian delicacies and international favorites, prepared with the freshest ingredients.
            </p>
            <a routerLink="/dining" class="inline-block border-b-2 border-amber-600 text-slate-900 pb-1 font-semibold hover:text-amber-600 transition-colors">
              View Dining Options
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- Map/CTA -->
    <section class="py-24 bg-slate-900 text-white text-center relative overflow-hidden">
      <div class="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
      <div class="container mx-auto px-6 relative z-10">
        <h2 appScrollReveal class="text-4xl font-serif mb-6">Ready to Experience Hera Addis?</h2>
        <p appScrollReveal class="text-slate-400 mb-10 max-w-xl mx-auto delay-100">
          Book your stay today and enjoy exclusive rates. Free cancellation options available.
        </p>
        <a appScrollReveal routerLink="/contact" class="inline-block bg-amber-600 hover:bg-amber-700 text-white px-10 py-4 uppercase tracking-wider font-bold transition-transform hover:-translate-y-1 delay-200">
          Check Availability
        </a>
      </div>
    </section>
  `
})
export class HomeComponent {}