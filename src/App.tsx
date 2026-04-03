import { Phone, MapPin, Clock, Star, ArrowRight, Fuel, Zap, ShieldCheck, CheckCircle2, MessageSquare, Navigation } from 'lucide-react';
import { motion } from 'motion/react';
import { useState, FormEvent } from 'react';

// --- Components ---

const Navbar = () => (
  <nav className="sticky top-0 z-40 glass-nav">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between h-16 items-center">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-brand-blue rounded-full flex items-center justify-center">
            <Fuel className="text-white w-5 h-5" />
          </div>
          <span className="font-display font-bold text-xl text-brand-blue">Ballenoil</span>
        </div>
        <div className="hidden md:flex items-center gap-6">
          <a href="#services" className="text-sm font-medium hover:text-brand-blue transition-colors">Services</a>
          <a href="#location" className="text-sm font-medium hover:text-brand-blue transition-colors">Location</a>
          <a href="#reviews" className="text-sm font-medium hover:text-brand-blue transition-colors">Reviews</a>
          <a href="tel:+34900730760" className="bg-brand-blue text-white px-4 py-2 rounded-full text-sm font-bold flex items-center gap-2 hover:bg-opacity-90 transition-all">
            <Phone size={16} /> +34 900 730 760
          </a>
        </div>
        <div className="md:hidden">
           <a href="tel:+34900730760" className="text-brand-blue p-2">
            <Phone size={24} />
          </a>
        </div>
      </div>
    </div>
  </nav>
);

const Hero = () => (
  <section className="relative min-h-[80vh] flex items-center overflow-hidden">
    <div className="absolute inset-0 z-0">
      <img 
        src="https://images.unsplash.com/photo-1545147986-a9d6f210df77?q=80&w=2070&auto=format&fit=crop" 
        alt="Gas Station" 
        className="w-full h-full object-cover brightness-[0.4]"
        referrerPolicy="no-referrer"
      />
    </div>
    <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-2xl text-white"
      >
        <div className="inline-flex items-center gap-2 bg-brand-green/20 border border-brand-green/30 px-3 py-1 rounded-full mb-6">
          <span className="w-2 h-2 bg-brand-green rounded-full animate-pulse"></span>
          <span className="text-xs font-bold uppercase tracking-wider text-brand-green">Open 24 Hours</span>
        </div>
        <h1 className="text-5xl md:text-7xl mb-6 leading-tight">
          Fast • Affordable • 24-Hour Fuel in <span className="text-brand-orange">Barcelona</span>
        </h1>
        <div className="flex items-center gap-4 mb-8">
          <div className="flex items-center gap-1 text-brand-orange">
            {[...Array(5)].map((_, i) => <Star key={i} size={18} fill={i < 4 ? "currentColor" : "none"} />)}
          </div>
          <span className="text-sm font-medium">4.5 / 5 (77 Reviews)</span>
        </div>
        <p className="text-lg text-slate-300 mb-10 flex items-center gap-2">
          <MapPin size={20} className="text-brand-orange" />
          Carrer del Clot, 2, Sant Martí, 08018 Barcelona
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <a href="tel:+34900730760" className="flex-1 bg-brand-blue text-white px-8 py-4 rounded-xl font-bold text-center flex items-center justify-center gap-3 hover:scale-[1.02] transition-transform shadow-lg">
            <Phone size={20} /> Call Now
          </a>
          <a href="https://www.google.com/maps/dir/?api=1&destination=Carrer+del+Clot,+2,+08018+Barcelona" target="_blank" rel="noopener noreferrer" className="flex-1 bg-white text-brand-blue px-8 py-4 rounded-xl font-bold text-center flex items-center justify-center gap-3 hover:scale-[1.02] transition-transform shadow-lg">
            <Navigation size={20} /> Get Directions
          </a>
        </div>
      </motion.div>
    </div>
  </section>
);

const TrustBar = () => (
  <div className="bg-slate-50 border-y border-slate-200 py-8">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center text-center">
        <div className="flex flex-col items-center">
          <span className="text-2xl font-display font-bold text-brand-blue">4.5 ★</span>
          <span className="text-xs text-slate-500 uppercase tracking-widest mt-1">Google Rating</span>
        </div>
        <div className="flex flex-col items-center">
          <span className="text-2xl font-display font-bold text-brand-blue">24/7</span>
          <span className="text-xs text-slate-500 uppercase tracking-widest mt-1">Availability</span>
        </div>
        <div className="flex flex-col items-center">
          <span className="text-2xl font-display font-bold text-brand-blue">Clean</span>
          <span className="text-xs text-slate-500 uppercase tracking-widest mt-1">Facilities</span>
        </div>
        <div className="flex flex-col items-center">
          <span className="text-2xl font-display font-bold text-brand-blue">Smart</span>
          <span className="text-xs text-slate-500 uppercase tracking-widest mt-1">Self-Service</span>
        </div>
      </div>
    </div>
  </div>
);

const Services = () => {
  const services = [
    { icon: <Zap className="text-brand-orange" />, title: "Diesel Fuel", desc: "High-quality diesel at competitive prices." },
    { icon: <Fuel className="text-brand-blue" />, title: "Gasoline", desc: "95 and 98 octane gasoline for all vehicles." },
    { icon: <CheckCircle2 className="text-brand-green" />, title: "Self Service", desc: "Fast and easy payment at the pump." },
    { icon: <ShieldCheck className="text-slate-600" />, title: "Secure Payment", desc: "All major cards and contactless accepted." },
  ];

  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl mb-4">Our Services</h2>
          <p className="text-slate-500 max-w-2xl mx-auto">Modern infrastructure designed for a fast and efficient fueling experience in the heart of Barcelona.</p>
        </div>
        <div className="grid md:grid-cols-4 gap-8">
          {services.map((s, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -5 }}
              className="p-8 rounded-2xl border border-slate-100 bg-slate-50/50 hover:shadow-xl hover:shadow-slate-200/50 transition-all"
            >
              <div className="mb-6">{s.icon}</div>
              <h3 className="text-xl mb-3">{s.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const WhyChoose = () => (
  <section className="py-24 bg-brand-blue text-white overflow-hidden relative">
    <div className="absolute top-0 right-0 w-1/2 h-full bg-white/5 skew-x-12 translate-x-1/2"></div>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-4xl mb-8">Why Ballenoil Barcelona?</h2>
          <div className="space-y-6">
            {[
              "Competitive pricing in the city center",
              "Clean and modern infrastructure",
              "Fast service with smart pumps",
              "Easy access for all vehicle types",
              "Reliable fueling available 24/7"
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-4">
                <div className="w-6 h-6 rounded-full bg-brand-green flex items-center justify-center flex-shrink-0">
                  <CheckCircle2 size={14} className="text-white" />
                </div>
                <span className="text-lg text-slate-200">{item}</span>
              </div>
            ))}
          </div>
          <div className="mt-12">
            <a href="https://www.google.com/maps/dir/?api=1&destination=Carrer+del+Clot,+2,+08018+Barcelona" className="inline-flex items-center gap-2 bg-brand-orange text-white px-8 py-4 rounded-xl font-bold hover:bg-opacity-90 transition-all">
              Navigate Now <ArrowRight size={20} />
            </a>
          </div>
        </div>
        <div className="relative">
          <img 
            src="https://images.unsplash.com/photo-1563206767-5b18f218e8de?q=80&w=2069&auto=format&fit=crop" 
            alt="Fueling" 
            className="rounded-3xl shadow-2xl"
            referrerPolicy="no-referrer"
          />
          <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl text-brand-blue">
            <div className="text-3xl font-display font-bold">24h</div>
            <div className="text-xs uppercase tracking-widest font-bold opacity-60">Always Open</div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Location = () => (
  <section id="location" className="py-24 bg-slate-50">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid lg:grid-cols-2 gap-12">
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
          <h2 className="text-3xl mb-6">Find Us</h2>
          <div className="space-y-6 mb-8">
            <div className="flex gap-4">
              <MapPin className="text-brand-orange flex-shrink-0" />
              <div>
                <p className="font-bold">Address</p>
                <p className="text-slate-500">Carrer del Clot, 2, Sant Martí, 08018 Barcelona, Spain</p>
              </div>
            </div>
            <div className="flex gap-4">
              <Clock className="text-brand-orange flex-shrink-0" />
              <div>
                <p className="font-bold">Hours</p>
                <p className="text-slate-500">Open 24 Hours, 7 Days a Week</p>
              </div>
            </div>
            <div className="flex gap-4">
              <Phone className="text-brand-orange flex-shrink-0" />
              <div>
                <p className="font-bold">Phone</p>
                <p className="text-slate-500">+34 900 730 760</p>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-4">
            <a href="https://www.google.com/maps/dir/?api=1&destination=Carrer+del+Clot,+2,+08018+Barcelona" className="w-full bg-brand-blue text-white py-4 rounded-xl font-bold text-center flex items-center justify-center gap-2">
              <Navigation size={20} /> Get Directions
            </a>
            <a href="tel:+34900730760" className="w-full border-2 border-brand-blue text-brand-blue py-4 rounded-xl font-bold text-center flex items-center justify-center gap-2">
              <Phone size={20} /> Call Station
            </a>
          </div>
        </div>
        <div className="h-[500px] rounded-3xl overflow-hidden shadow-sm border border-slate-200">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2992.564567215431!2d2.1852443!3d41.4052822!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12a4a31828781665%3A0x9f79679f3248e3e7!2sBallenoil!5e0!3m2!1sen!2ses!4v1712150000000!5m2!1sen!2ses" 
            className="w-full h-full border-0"
            allowFullScreen={true} 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </div>
  </section>
);

const Reviews = () => {
  const reviews = [
    { name: "Marc R.", rating: 5, text: "Best prices in the area. Very clean and modern pumps. Open 24h which is a lifesaver." },
    { name: "Elena G.", rating: 4, text: "Easy access and fast service. The self-service system works perfectly every time." },
    { name: "Jordi S.", rating: 5, text: "Convenient location in Sant Martí. Highly recommended for quick fueling." },
  ];

  return (
    <section id="reviews" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl mb-4">What Our Customers Say</h2>
          <div className="flex items-center justify-center gap-2 text-brand-orange mb-2">
            <Star fill="currentColor" size={24} />
            <span className="text-2xl font-display font-bold text-slate-900">4.5</span>
          </div>
          <p className="text-slate-500">Based on 77+ Google Reviews</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((r, i) => (
            <div key={i} className="p-8 rounded-3xl bg-slate-50 border border-slate-100">
              <div className="flex gap-1 text-brand-orange mb-4">
                {[...Array(r.rating)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
              </div>
              <p className="text-slate-700 italic mb-6">"{r.text}"</p>
              <p className="font-bold text-sm">— {r.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ContactForm = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white p-10 rounded-3xl shadow-sm border border-slate-100">
          <div className="text-center mb-10">
            <h2 className="text-3xl mb-4">Get in Touch</h2>
            <p className="text-slate-500">Have a question or feedback? Send us a message.</p>
          </div>
          
          {submitted ? (
            <div className="text-center py-10">
              <div className="w-16 h-16 bg-brand-green/10 text-brand-green rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 size={32} />
              </div>
              <h3 className="text-2xl mb-2">Message Sent!</h3>
              <p className="text-slate-500">We'll get back to you as soon as possible.</p>
              <button 
                onClick={() => setSubmitted(false)}
                className="mt-8 text-brand-blue font-bold hover:underline"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold mb-2">Name</label>
                  <input type="text" required className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/10 outline-none transition-all" placeholder="Your Name" />
                </div>
                <div>
                  <label className="block text-sm font-bold mb-2">Phone</label>
                  <input type="tel" required className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/10 outline-none transition-all" placeholder="Your Phone" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold mb-2">Message</label>
                <textarea rows={4} required className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/10 outline-none transition-all" placeholder="How can we help?"></textarea>
              </div>
              <button type="submit" className="w-full bg-brand-blue text-white py-4 rounded-xl font-bold hover:bg-opacity-90 transition-all flex items-center justify-center gap-2">
                <MessageSquare size={20} /> Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="bg-slate-900 text-slate-400 py-16">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid md:grid-cols-4 gap-12 mb-12">
        <div className="col-span-2">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-8 h-8 bg-brand-blue rounded-full flex items-center justify-center">
              <Fuel className="text-white w-5 h-5" />
            </div>
            <span className="font-display font-bold text-xl text-white">Ballenoil Barcelona</span>
          </div>
          <p className="max-w-md leading-relaxed">
            Your trusted 24-hour gas station in Sant Martí, Barcelona. 
            Providing high-quality fuel and fast service at competitive prices.
          </p>
        </div>
        <div>
          <h4 className="text-white mb-6">Quick Links</h4>
          <ul className="space-y-4 text-sm">
            <li><a href="#services" className="hover:text-white transition-colors">Services</a></li>
            <li><a href="#location" className="hover:text-white transition-colors">Location</a></li>
            <li><a href="#reviews" className="hover:text-white transition-colors">Reviews</a></li>
            <li><a href="https://www.google.com/maps/dir/?api=1&destination=Carrer+del+Clot,+2,+08018+Barcelona" className="hover:text-white transition-colors">Get Directions</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white mb-6">Contact</h4>
          <ul className="space-y-4 text-sm">
            <li className="flex gap-3">
              <MapPin size={16} className="text-brand-orange flex-shrink-0" />
              <span>Carrer del Clot, 2, 08018 Barcelona</span>
            </li>
            <li className="flex gap-3">
              <Phone size={16} className="text-brand-orange flex-shrink-0" />
              <span>+34 900 730 760</span>
            </li>
            <li className="flex gap-3">
              <Clock size={16} className="text-brand-orange flex-shrink-0" />
              <span>Open 24 Hours</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
        <p>© 2024 Ballenoil Barcelona. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-white transition-colors">Legal Notice</a>
        </div>
      </div>
    </div>
    
    {/* Local SEO Schema */}
    <script type="application/ld+json">
      {JSON.stringify({
        "@context": "https://schema.org",
        "@type": "GasStation",
        "name": "Ballenoil Barcelona",
        "image": "https://images.unsplash.com/photo-1545147986-a9d6f210df77",
        "@id": "https://ballenoil-barcelona.com",
        "url": "https://ballenoil-barcelona.com",
        "telephone": "+34900730760",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Carrer del Clot, 2",
          "addressLocality": "Barcelona",
          "postalCode": "08018",
          "addressCountry": "ES"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": 41.4052822,
          "longitude": 2.1852443
        },
        "openingHoursSpecification": {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday"
          ],
          "opens": "00:00",
          "closes": "23:59"
        },
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": "4.5",
          "reviewCount": "77"
        }
      })}
    </script>
  </footer>
);

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <TrustBar />
        <Services />
        <WhyChoose />
        <Location />
        <Reviews />
        <ContactForm />
      </main>
      <Footer />
      
      {/* Sticky Mobile CTA */}
      <div className="sticky-cta">
        <a href="tel:+34900730760" className="flex-1 bg-brand-blue text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg">
          <Phone size={18} /> Call
        </a>
        <a href="https://www.google.com/maps/dir/?api=1&destination=Carrer+del+Clot,+2,+08018+Barcelona" className="flex-1 bg-brand-orange text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg">
          <Navigation size={18} /> Directions
        </a>
      </div>
    </div>
  );
}

