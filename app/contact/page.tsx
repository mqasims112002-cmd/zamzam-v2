import Header from "../../components/Header";
import Footer from "../../components/Footer";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-black text-white flex flex-col justify-between">
      <Header />

      {/* Hero Title Section */}
      <section className="relative overflow-hidden py-12 lg:py-24 text-center">
        {/* ambient glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#C9A227]/5 blur-[120px] rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <p className="text-[10px] sm:text-sm font-semibold uppercase tracking-[4px] sm:tracking-[6px] text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] via-[#F3E5AB] to-[#AA7C11] mb-2 sm:mb-3">
            Get in Touch
          </p>
          <h1 className="text-3xl sm:text-6xl font-black tracking-tight text-white">
            Contact Us
          </h1>
          <div className="mt-3 w-16 h-[1px] bg-gradient-to-r from-transparent via-[#C9A227] to-transparent mx-auto" />
          <p className="mt-4 sm:mt-6 text-neutral-400 text-sm sm:text-lg max-w-xl mx-auto leading-relaxed font-light">
            We would love to assist you. Connect with our concierge team for premium sizing help, styling advice, or order information.
          </p>
        </div>
      </section>

      {/* Content Columns Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-16 sm:pb-24 grid lg:grid-cols-2 gap-8 lg:gap-16 w-full relative z-10">
        
        {/* Left Column: Contact cards */}
        <div className="flex flex-col gap-5 w-full">
          {/* Card 1: Location */}
          <div className="group flex items-start gap-4 sm:gap-5 p-5 sm:p-6 rounded-2xl border border-neutral-900 bg-neutral-950/60 hover:border-[#C9A227]/30 transition-all duration-300">
            <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-[#C9A227]/10 text-[#C9A227] border border-[#C9A227]/20 flex-shrink-0 group-hover:scale-105 transition-transform">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <div>
              <h3 className="text-[10px] uppercase tracking-wider text-neutral-400 font-bold">Store Location</h3>
              <p className="text-white font-medium mt-1 text-sm sm:text-base">Barkas, Hyderabad, Telangana, India</p>
              <p className="text-xs text-neutral-500 mt-1">Visit our physical boutique for premium curation.</p>
            </div>
          </div>

          {/* Card 2: Phone */}
          <div className="group flex items-start gap-4 sm:gap-5 p-5 sm:p-6 rounded-2xl border border-neutral-900 bg-neutral-950/60 hover:border-[#C9A227]/30 transition-all duration-300">
            <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-[#C9A227]/10 text-[#C9A227] border border-[#C9A227]/20 flex-shrink-0 group-hover:scale-105 transition-transform">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            </div>
            <div>
              <h3 className="text-[10px] uppercase tracking-wider text-neutral-400 font-bold">Phone Support</h3>
              <div className="mt-1 flex flex-col gap-1 text-white font-medium text-sm sm:text-base">
                <a href="tel:+919398239063" className="hover:text-[#C9A227] transition-colors">+91 9398239063</a>
                <a href="tel:+918247495384" className="hover:text-[#C9A227] transition-colors">+91 8247495384</a>
              </div>
              <p className="text-xs text-neutral-500 mt-1">Available for direct inquiries and sizing advice.</p>
            </div>
          </div>

          {/* Card 3: WhatsApp */}
          <div className="group flex items-start gap-4 sm:gap-5 p-5 sm:p-6 rounded-2xl border border-neutral-900 bg-neutral-950/60 hover:border-[#C9A227]/30 transition-all duration-300">
            <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-[#C9A227]/10 text-[#C9A227] border border-[#C9A227]/20 flex-shrink-0 group-hover:scale-105 transition-transform">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
            </div>
            <div>
              <h3 className="text-[10px] uppercase tracking-wider text-neutral-400 font-bold">WhatsApp Direct</h3>
              <a href="https://wa.me/919398239063" target="_blank" rel="noopener noreferrer" className="text-white font-medium mt-1 hover:text-[#C9A227] transition-colors block text-sm sm:text-base">
                +91 9398239063
              </a>
              <p className="text-xs text-neutral-500 mt-1">Fast track ordering and instant design updates.</p>
            </div>
          </div>

          {/* Card 4: Email */}
          <div className="group flex items-start gap-4 sm:gap-5 p-5 sm:p-6 rounded-2xl border border-neutral-900 bg-neutral-950/60 hover:border-[#C9A227]/30 transition-all duration-300">
            <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-[#C9A227]/10 text-[#C9A227] border border-[#C9A227]/20 flex-shrink-0 group-hover:scale-105 transition-transform">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <div>
              <h3 className="text-[10px] uppercase tracking-wider text-neutral-400 font-bold">Email Concierge</h3>
              <a href="mailto:contact@zamzamcollection.com" className="text-white font-medium mt-1 hover:text-[#C9A227] transition-colors block text-sm sm:text-base">
                contact@zamzamcollection.com
              </a>
              <p className="text-xs text-neutral-500 mt-1">For corporate orders, suggestions, or complaints.</p>
            </div>
          </div>
        </div>

        {/* Right Column: Hours, Map and CTAs */}
        <div className="flex flex-col gap-5 w-full">
          {/* Business Hours */}
          <div className="p-5 sm:p-6 rounded-2xl border border-neutral-900 bg-neutral-950/60 shadow-lg">
            <h3 className="text-xs sm:text-sm uppercase tracking-wider text-neutral-400 font-bold mb-4 flex items-center gap-3">
              <svg className="w-5 h-5 text-[#C9A227]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Business Hours
            </h3>
            <div className="space-y-3 text-xs sm:text-sm text-neutral-300">
              <div className="flex justify-between border-b border-neutral-900/60 pb-3">
                <span>Monday - Saturday</span>
                <span className="text-white font-semibold">10:00 AM - 10:00 PM</span>
              </div>
              <div className="flex justify-between pt-1">
                <span>Sunday</span>
                <span className="text-[#C9A227] font-bold">12:00 PM - 08:00 PM</span>
              </div>
            </div>
          </div>

          {/* Embedded Google Maps */}
          <div className="relative overflow-hidden rounded-2xl p-[1px] bg-gradient-to-tr from-neutral-800/80 via-neutral-900 to-[#C9A227]/30 shadow-2xl h-64 sm:h-72 w-full">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15234.331289139043!2d78.46820295804368!3d17.335017169123846!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb981e1fe8dfbb%3A0xa1969df2df5b2257!2sBarkas%2C%20Hyderabad%2C%20Telangana!5e0!3m2!1sen!2sin!4v1717387340000!5m2!1sen!2sin"
              className="w-full h-full border-0 rounded-2xl grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all duration-700"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          {/* Checkout Direct Action CTAs */}
          <div className="flex flex-col gap-4 mt-2">
            <a
              href="https://wa.me/919398239063?text=Hi%2C+I+want+to+inquire+about+your+collection."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-4 bg-gradient-to-r from-[#C9A227] to-[#AA7C11] text-black font-extrabold rounded-xl text-center shadow-[0_4px_20px_rgba(201,162,39,0.25)] hover:shadow-[0_4px_30px_rgba(201,162,39,0.5)] hover:scale-[1.02] transition-all duration-300 block text-sm"
            >
              Chat on WhatsApp
            </a>

            <a
              href="https://maps.app.goo.gl/SnBj6kfqnpvijeCo7?g_st=ac"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-4 border border-neutral-800 text-neutral-400 font-semibold rounded-xl text-center hover:bg-neutral-900/60 hover:text-white hover:scale-[1.02] transition-all duration-300 block text-sm"
            >
              Open Google Maps
            </a>
          </div>
        </div>

      </div>

      <Footer />
    </main>
  );
}