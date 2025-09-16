import React from 'react'

export default function App(){
  return (
    <div className="text-white">
      <header className="p-4 flex justify-between items-center border-b">
        <img src="/logo-neon.png" alt="Logo" className="h-12"/>
        <nav className="flex gap-4 text-sm">
          <a href="#services">Services</a>
          <a href="#packages">Packages</a>
          <a href="#media">Media</a>
          <a href="#calendar">Calendar</a>
          <a href="#testimonials">Testimonials</a>
          <a href="#presskit">Press Kit</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      
      <section id="home" className="hero">
        <div className="hero-inner">
          <div className="hero-media">
            <div className="hero-video-wrap">
              <video className="hero-video" autoPlay muted loop playsInline src="/hero.mp4" poster="/party-watermark.png" />
              <img src="/party-watermark.png" alt="Party watermark" className="hero-watermark" />
            </div>
            <img src="/logo-neon.png" alt="DJ DAVE B neon logo large" className="hero-logo" />
          </div>

          <div className="hero-copy">
            <p style={{opacity:.8, letterSpacing:'.25em', textTransform:'uppercase'}}>Seattle • Eastside • PNW</p>
            <h1 className="hero-title">
              LET'S GET THIS <em style={{color:'#ff6666', fontStyle:'italic'}}>Party</em> STARTED
            </h1>
            <p style={{opacity:.8, maxWidth:'60ch'}}>High-energy DJ sets, pro KJ rotation, and polished MC work for weddings, bars, private events, and corporate parties.</p>
            <div className="hero-buttons">
              <a href="#contact" className="hero-btn" onClick={(e)=>{e.preventDefault(); document.getElementById('contact')?.scrollIntoView({behavior:'smooth'})}}>Check Availability</a>
              <a href="#media" className="hero-btn secondary" onClick={(e)=>{e.preventDefault(); document.getElementById('media')?.scrollIntoView({behavior:'smooth'})}}>Watch/Listen</a>
            </div>
          </div>
        </div>
      </section>


      <section id="services" className="p-10 border-b">
        <h2 className="text-3xl">Services</h2>
        <p>DJ • Karaoke Host • MC</p>
      </section>

      <section id="packages" className="p-10 border-b">
        <h2 className="text-3xl">Packages</h2>
        <p>Package details go here.</p>
      </section>

      <section id="media" className="p-10 border-b">
        <h2 className="text-3xl">Media</h2>
        <div className="mt-6 rounded-xl overflow-hidden border bg-neutral-900 aspect-video neon-border">
          <iframe
            width="100%"
            height="100%"
            src="https://www.youtube.com/embed/e-OG0EyJyV8?si=JKLcupeqBLBY_0ye"
            title="DJ Dave B - Live Mix"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
      </section>

      
      
      <section id="calendar" className="p-10 border-b">
        <h2 className="text-3xl">Availability</h2>
        <div className="mt-6 rounded-xl overflow-hidden border bg-neutral-900 neon-border">
          <div style={{position:'relative',paddingBottom:'75%',height:0,overflow:'hidden'}}>
            <iframe src="https://calendar.google.com/calendar/embed?src=fa3cbc55de9d5a87e95d168708033d4c44a6bdd99e0d6158816adf34e68288b3%40group.calendar.google.com&ctz=America%2FLos_Angeles" className="cal-embed" frameBorder="0" scrolling="no"></iframe>
          </div>
        </div>
      </section>



      <section id="testimonials" className="p-10 border-b">
        <h2 className="text-3xl">Testimonials</h2>
        <p>Client reviews will appear here.</p>
      </section>

      <section id="presskit" className="p-10 border-b">
        <h2 className="text-3xl">Press Kit</h2>
        <div className="flex gap-4 mt-4">
          <img src="/card-front.png" className="h-40"/>
          <img src="/card-back.png" className="h-40"/>
        </div>
        <a href="/logo-neon.png" download className="block mt-2">Download Logo</a>
      </section>

      <section id="contact" className="p-10">
        <h2 className="text-3xl">Contact</h2>
        <p>Phone: (206) 321-8047</p>
        <p>Email: davebthedj@gmail.com</p>
        <p>Scan to text me directly:</p>
        <img src="/qr.png" alt="QR" className="h-40 qr-neon"/>
        <form className="mt-4 space-y-2" method="post" action="/api/send-email">
          <input placeholder="Name" className="text-black p-2 w-full"/>
          <input placeholder="Email" className="text-black p-2 w-full"/>
          <textarea placeholder="Message" className="text-black p-2 w-full"/>
          <button type="submit" className="bg-cyan-500 text-black px-4 py-2">Send Inquiry</button>
        </form>
      </section>

      <footer className="border-t p-6 text-center">
        <div className="equalizer justify-center"><span></span><span></span><span></span><span></span><span></span></div>
        <p className="mt-4">&copy; {new Date().getFullYear()} DJ DAVE B</p>
      </footer>
    </div>
  )
}