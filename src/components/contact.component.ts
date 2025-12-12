import { Component } from '@angular/core';
import { ScrollRevealDirective } from '../services/scroll-reveal.directive';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [ScrollRevealDirective],
  template: `
    <div class="min-h-screen bg-slate-50 pt-24 pb-20">
      <div class="container mx-auto px-6">
        
        <div class="text-center mb-16">
          <h1 appScrollReveal class="text-4xl md:text-5xl font-serif text-slate-900 mb-4">Contact Us</h1>
          <p appScrollReveal class="text-slate-500 delay-100">We are here to help you plan your stay.</p>
        </div>

        <div class="grid lg:grid-cols-2 gap-12 bg-white rounded-xl shadow-sm overflow-hidden">
          
          <!-- Contact Info -->
          <div appScrollReveal class="p-10 md:p-14 space-y-10 bg-slate-900 text-white">
            <div>
              <h3 class="text-2xl font-serif mb-6 text-amber-500">Get in Touch</h3>
              <p class="text-slate-300 leading-relaxed">
                Have questions about booking or need special arrangements? Reach out to our front desk team 24/7.
              </p>
            </div>

            <div class="space-y-6">
              <div class="flex items-start">
                <div class="bg-amber-600/20 p-3 rounded-lg mr-4 text-amber-500">
                  <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                </div>
                <div>
                  <h4 class="font-bold text-sm uppercase tracking-wider mb-1">Phone</h4>
                  <p class="text-lg">096 001 4444</p>
                </div>
              </div>

              <div class="flex items-start">
                 <div class="bg-amber-600/20 p-3 rounded-lg mr-4 text-amber-500">
                  <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                </div>
                <div>
                  <h4 class="font-bold text-sm uppercase tracking-wider mb-1">Location</h4>
                  <p class="text-lg">XQR3+7G, Addis Ababa</p>
                  <p class="text-slate-400 text-sm">Lancha Area</p>
                </div>
              </div>

              <div class="flex items-start">
                 <div class="bg-amber-600/20 p-3 rounded-lg mr-4 text-amber-500">
                  <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                </div>
                <div>
                  <h4 class="font-bold text-sm uppercase tracking-wider mb-1">Check-in / Out</h4>
                  <p class="text-sm text-slate-300">Check-in: <span class="text-white">2:00 PM</span></p>
                  <p class="text-sm text-slate-300">Check-out: <span class="text-white">12:00 PM</span></p>
                </div>
              </div>
            </div>
          </div>

          <!-- Form (Mock) -->
          <div appScrollReveal class="p-10 md:p-14 delay-200">
            <h3 class="text-2xl font-serif mb-6 text-slate-900">Send us a Message</h3>
            <form class="space-y-6" (submit)="$event.preventDefault()">
              <div class="grid md:grid-cols-2 gap-6">
                <div>
                  <label class="block text-xs uppercase font-bold text-slate-500 mb-2">Name</label>
                  <input type="text" class="w-full border border-slate-300 rounded px-4 py-3 focus:outline-none focus:border-amber-600 transition-colors" placeholder="John Doe">
                </div>
                <div>
                  <label class="block text-xs uppercase font-bold text-slate-500 mb-2">Email</label>
                  <input type="email" class="w-full border border-slate-300 rounded px-4 py-3 focus:outline-none focus:border-amber-600 transition-colors" placeholder="john@example.com">
                </div>
              </div>
              <div>
                <label class="block text-xs uppercase font-bold text-slate-500 mb-2">Subject</label>
                 <select class="w-full border border-slate-300 rounded px-4 py-3 focus:outline-none focus:border-amber-600 transition-colors bg-white">
                   <option>Room Inquiry</option>
                   <option>Dining Reservation</option>
                   <option>Event Booking</option>
                   <option>Other</option>
                 </select>
              </div>
              <div>
                <label class="block text-xs uppercase font-bold text-slate-500 mb-2">Message</label>
                <textarea rows="4" class="w-full border border-slate-300 rounded px-4 py-3 focus:outline-none focus:border-amber-600 transition-colors" placeholder="How can we help you?"></textarea>
              </div>
              <button class="bg-amber-600 text-white px-8 py-3 uppercase text-sm font-bold tracking-widest hover:bg-amber-700 transition-colors w-full md:w-auto rounded-sm">
                Send Message
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  `
})
export class ContactComponent {}