export default function Page() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <Services />
      <About />
      <CQC />
      <Contact />
      <Footer />
    </main>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-white/70 bg-white/90 border-b border-sky-100">
      <div className="container h-16 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-3 font-extrabold text-lg">
          <img src="/logo.png" alt="Catchers Care Ltd" className="h-8 w-auto" />
          <span className="text-brand-teal">Catchers</span>
          <span className="text-slate-800">Care Ltd</span>
        </a>
        <nav className="hidden md:flex items-center gap-6">
          <a href="#services" className="font-semibold text-slate-700 hover:text-slate-900">Services</a>
          <a href="#about" className="font-semibold text-slate-700 hover:text-slate-900">About</a>
          <a href="#cqc" className="font-semibold text-slate-700 hover:text-slate-900">CQC</a>
          <a href="#contact" className="btn btn-primary">Enquire</a>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative isolate" id="top">
      <div className="absolute inset-0 -z-10">
        <img
          src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=2400&auto=format&fit=crop"
          alt="Carer holding a hand"
          className="w-full h-[62vh] md:h-[72vh] object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-sky-900/60 via-sky-900/20 to-transparent" />
      </div>
      <div className="container py-24 md:py-32">
        <h1 className="text-4xl md:text-6xl font-extrabold text-white drop-shadow">
          Providing first class care since 1995
        </h1>
        <p className="mt-4 max-w-2xl text-sky-50 text-lg md:text-xl">
          Domiciliary and live‑in care across Sussex. Compassionate, reliable, CQC‑registered support at home.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#services" className="btn btn-secondary">Our Services</a>
          <a href="#contact" className="btn btn-primary">Get Support</a>
        </div>
      </div>
    </section>
  );
}

function Services() {
  const items = [
    { title: 'Domiciliary Care', desc: 'From 30‑minute visits to full days — personal care, meds prompts, meals, housekeeping, companionship.' },
    { title: 'Live‑In Care', desc: '24/7 support at home as an alternative to residential care. Tailored routines and continuity of carer.' },
    { title: 'Hospital Discharge', desc: 'Rapid response packages to get people home safely with reablement and follow‑up checks.' },
    { title: 'Respite & Sitting', desc: 'Short‑term support to give family carers a break — day or evening cover available.' },
  ];
  return (
    <section id="services" className="container py-16">
      <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">Our Services</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
        {items.map((it) => (
          <article key={it.title} className="card p-6 hover:shadow-md transition">
            <h3 className="text-xl font-bold">{it.title}</h3>
            <p className="mt-2 text-sm text-slate-700">{it.desc}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="bg-white py-16">
      <div className="container grid md:grid-cols-2 gap-10 items-center">
        <div className="rounded-3xl overflow-hidden shadow-sm order-last md:order-first">
          <img src="https://images.unsplash.com/photo-1584515933487-779824d29309?q=80&w=1600&auto=format&fit=crop" alt="Carer with client" className="w-full h-full object-cover" />
        </div>
        <div>
          <h2 className="text-3xl md:text-4xl font-extrabold">Why Catchers Care?</h2>
          <ul className="mt-4 space-y-2 text-slate-800">
            <li>• Family‑run ethos with 30 years of experience in Sussex.</li>
            <li>• Fully trained, DBS‑checked carers with ongoing supervision.</li>
            <li>• Digital care plans and clear communication with families.</li>
            <li>• Transparent pricing and flexible packages.</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

function CQC() {
  return (
    <section id="cqc" className="py-16 bg-sky-50">
      <div className="container">
        <div className="card p-6 sm:p-8">
          <h2 className="text-3xl md:text-4xl font-extrabold">CQC Registered Provider</h2>
          <p className="mt-2 text-slate-700 max-w-3xl">
            We are registered with the Care Quality Commission to provide personal care. Our services are audited and quality‑assured.
            CQC Provider number: <span className="font-semibold">[INSERT PROVIDER ID]</span>. Add your rating badge and link to your CQC profile.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#" className="btn btn-secondary">View CQC Profile</a>
            <a href="#contact" className="btn btn-primary">Request Statement of Purpose</a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="py-16">
      <div className="container">
        <div className="card p-6 sm:p-8">
          <h2 className="text-3xl md:text-4xl font-extrabold">Get in touch</h2>
          <p className="mt-2 text-slate-700">Tell us a little about your situation and we’ll call you back.</p>
          <form
            className="grid md:grid-cols-2 gap-4 mt-6"
            method="POST"
            action="https://formspree.io/f/your-code"  /* TODO: replace with your Formspree form code */
          >
            <input className="rounded-xl px-4 py-3 bg-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-400" name="name" placeholder="Your name" required />
            <input className="rounded-xl px-4 py-3 bg-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-400" type="email" name="email" placeholder="Email" required />
            <input className="rounded-xl px-4 py-3 bg-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-400" name="phone" placeholder="Phone" />
            <input className="rounded-xl px-4 py-3 bg-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-400" name="postcode" placeholder="Postcode" />
            <textarea className="rounded-xl px-4 py-3 bg-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-400 md:col-span-2" rows=4 name="message" placeholder="How can we help?" />
            <button className="btn btn-primary md:col-span-2">Send message</button>
          </form>
          <div className="mt-6 text-sm text-slate-600">
            Prefer a chat? Email <a className="font-semibold" href="mailto:hello@catcherscareltd.co.uk">hello@catcherscareltd.co.uk</a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-100 mt-10">
      <div className="container py-12 grid md:grid-cols-4 gap-8">
        <div>
          <div className="text-xl font-extrabold">Catchers Care Ltd</div>
          <p className="text-slate-300 mt-2">Providing first class care since 1995. CQC registered provider.</p>
        </div>
        <div>
          <div className="font-bold">Company</div>
          <ul className="mt-2 space-y-1 text-slate-300">
            <li><a href="#about" className="hover:underline">About</a></li>
            <li><a href="#services" className="hover:underline">Services</a></li>
            <li><a href="#cqc" className="hover:underline">CQC</a></li>
            <li><a href="#contact" className="hover:underline">Contact</a></li>
          </ul>
        </div>
        <div>
          <div className="font-bold">Contact</div>
          <p className="text-slate-300 mt-2">hello@catcherscareltd.co.uk<br/>Sussex, UK</p>
        </div>
      </div>
      <div className="border-t border-slate-800 text-sm text-slate-400 py-4 text-center">© 2025-08-24 Catchers Care Ltd. All rights reserved.</div>
    </footer>
  );
}
