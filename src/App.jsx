
import {useState,useEffect} from 'react'
import {Menu,X,Phone,Sun,ArrowRight,Star,MapPin,ShieldCheck,PackageCheck,HeartHandshake,Headset,MessageCircle,CheckCircle2} from 'lucide-react'
const WA=(m)=>'https://wa.me/2348149291768?text='+encodeURIComponent(m)
const TEL='tel:+2348149291768'
const services=['Solar Panel Installation','Solar Power System Solutions','Solar Equipment Supply','Solar System Maintenance','Solar Energy Consultation','Electricity Maintenance']
const products=[
 {n:'Solar Panels',img:'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?q=80&w=1200&auto=format&fit=crop',d:'Quality panels for homes and businesses.'},
 {n:'Solar Inverters',img:'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=1200&auto=format&fit=crop',d:'Reliable inverters for steady power.'},
 {n:'Solar Batteries',img:'https://images.unsplash.com/photo-1617788138017-80ad40651399?q=80&w=1200&auto=format&fit=crop',d:'Battery options for energy storage.'},
 {n:'Charge Controllers',img:'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?q=80&w=1200&auto=format&fit=crop',d:'Controllers to protect your system.'},
 {n:'Solar Accessories',img:'https://images.unsplash.com/photo-1466611653911-95081537e5b7?q=80&w=1200&auto=format&fit=crop',d:'Accessories for complete installations.'},
 {n:'Electrical Product Manufacturing',img:'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?q=80&w=1200&auto=format&fit=crop',d:'Electrical products manufactured for homes and businesses.'},
]
const reviews=[
 {n:'Iweho Ifeoma',t:'Trusted, reliable and dependable. With a good working relationship and excellent customer care services.'},
 {n:'Felxfame Enisire',t:'They are the best when it comes to solar installation and solar powered electronics devices.'},
 {n:'BEN',t:'Great company with quality products.'},
]
export default function App(){
 const [open,setOpen]=useState(false)
 const [scrolled,setScrolled]=useState(false)
 const [form,setForm]=useState({name:'',phone:'',interest:'Solar Panel Installation',message:''})
 const [errors,setErrors]=useState({})
 const [success,setSuccess]=useState(false)
 useEffect(()=>{const f=()=>setScrolled(window.scrollY>12);f();window.addEventListener('scroll',f);return()=>window.removeEventListener('scroll',f)},[])
 const submit=(e)=>{e.preventDefault();const er={};if(form.name.trim().length<2)er.name='Enter your name';if(form.phone.replace(/\D/g,'').length<7)er.phone='Enter a valid phone';if(form.message.trim().length<10)er.message='Message must be at least 10 characters';setErrors(er);if(Object.keys(er).length)return;setSuccess(true);const msg='Hello Micky & Kenji Solar! My name is '+form.name+'. Phone: '+form.phone+'. Interest: '+form.interest+'. Message: '+form.message;setTimeout(()=>window.open(WA(msg),'_blank'),600)}
 const links=[['Home','#home'],['About','#about'],['Services','#services'],['Products','#products'],['Testimonials','#testimonials'],['Contact','#contact']]
 return(<div className="min-h-screen bg-white overflow-x-hidden">
  <header className={'fixed top-0 inset-x-0 z-50 '+(scrolled?'bg-white shadow':'bg-[#0A1F3D]')}>
   <div className="bg-[#F97316] text-white text-[13px]"><div className="max-w-7xl mx-auto px-4 h-8 flex items-center justify-between"><span>Ikenegbu Layout, Owerri - Open until 5 PM</span><a href={TEL} className="font-semibold hidden sm:block">0814 929 1768</a></div></div>
   <nav className="max-w-7xl mx-auto px-4 h-[68px] flex items-center justify-between">
    <a href="#home" className="flex items-center gap-2"><span className="w-10 h-10 rounded-xl bg-[#F97316] text-white flex items-center justify-center"><Sun size={22}/></span><span className={'leading-none font-bold '+(scrolled?'text-[#0A1F3D]':'text-white')}>MICKY &amp; KENJI<span className="block text-[10px] tracking-widest opacity-70">SOLAR POWER RESOURCES LTD</span></span></a>
    <div className="hidden lg:flex gap-7">{links.map(l=><a key={l[0]} href={l[1]} className={'font-medium hover:text-[#F97316] '+(scrolled?'text-[#0A1F3D]':'text-white')}>{l[0]}</a>)}</div>
    <div className="flex items-center gap-2"><a href={WA('Hello Micky & Kenji Solar! I would like to get a quote.')} target="_blank" rel="noreferrer" className="hidden sm:inline-flex bg-[#F97316] text-white font-semibold px-4 py-2.5 rounded-full">Get a Quote</a><button aria-label="Toggle menu" aria-expanded={open} onClick={()=>setOpen(!open)} className={'lg:hidden w-10 h-10 flex items-center justify-center rounded-full '+(scrolled?'bg-slate-100 text-[#0A1F3D]':'bg-white/15 text-white')}>{open?<X/>:<Menu/>}</button></div>
   </nav>
   {open&&<div className="lg:hidden bg-white px-4 pb-5 shadow-xl">{links.map(l=><a key={l[0]} href={l[1]} onClick={()=>setOpen(false)} className="block py-3 border-b font-medium">{l[0]}</a>)}<a href={WA('Hello! I would like a quote.')} className="mt-4 block text-center bg-[#F97316] text-white font-semibold py-3 rounded-full">Get a Quote</a><a href={TEL} className="mt-2 block text-center bg-[#0A1F3D] text-white font-semibold py-3 rounded-full">Call 0814 929 1768</a></div>}
  </header>

  <section id="home" className="relative pt-[100px] bg-[#071224] scroll-mt-[110px]">
   <img src="https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=2000&auto=format&fit=crop" alt="Solar panels on rooftop in Owerri" className="absolute inset-0 w-full h-full object-cover opacity-50"/>
   <div className="relative max-w-7xl mx-auto px-4 py-16 sm:py-24">
    <span className="inline-block bg-white/15 text-white text-sm px-3 py-1.5 rounded-full">OWERRI - IMO STATE</span>
    <h1 className="mt-5 text-white font-display font-bold text-[34px] sm:text-[52px] lg:text-[60px] leading-tight max-w-[700px]">Reliable Solar Energy Solutions for a <span className="text-[#FB923C]">Brighter Future.</span></h1>
    <p className="mt-5 text-white/85 text-lg max-w-[580px]">Dependable solar installation, quality equipment and customer-focused service in Owerri.</p>
    <div className="mt-7 flex flex-col sm:flex-row gap-3"><a href={WA('Hello Micky & Kenji Solar! I would like to get a quote.')} target="_blank" rel="noreferrer" className="inline-flex justify-center items-center gap-2 bg-[#F97316] text-white font-semibold px-6 py-3.5 rounded-full">Get a Quote <ArrowRight size={18}/></a><a href={TEL} className="inline-flex justify-center items-center gap-2 bg-white text-[#0A1F3D] font-semibold px-6 py-3.5 rounded-full"><Phone size={18}/> Call 0814 929 1768</a></div>
    <p className="mt-6 text-white/75 flex gap-2 text-sm"><MapPin size={16}/> Plot 20/24 Umez Eronini Street, opposite Ikenegbu Girls Secondary School, Ikenegbu Layout, Owerri</p>
    <div className="mt-10 grid grid-cols-3 max-w-[640px] bg-white/10 backdrop-blur rounded-2xl text-center text-white divide-x divide-white/20"><div className="p-4"><b className="text-2xl">7</b><p className="text-xs opacity-80">Google Reviews</p></div><div className="p-4"><b className="text-2xl">100%</b><p className="text-xs opacity-80">Customer Focused</p></div><div className="p-4"><b className="text-2xl">5 PM</b><p className="text-xs opacity-80">Open Until</p></div></div>
   </div>
  </section>

  <section className="py-10"><div className="max-w-7xl mx-auto px-4 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">{[[ShieldCheck,'Dependable Service'],[PackageCheck,'Quality Products'],[HeartHandshake,'Customer-Focused'],[Headset,'Support When You Need It']].map(([Icon,t])=><div key={t} className="flex gap-3 bg-[#EEF3F9] rounded-2xl p-5"><span className="w-11 h-11 bg-white rounded-xl flex items-center justify-center text-[#F97316]"><Icon size={22}/></span><div><h3 className="font-semibold">{t}</h3><p className="text-sm text-slate-600 mt-1">Professional, dependable solar service in Owerri.</p></div></div>)}</div></section>

  <section id="about" className="py-14 sm:py-20 scroll-mt-[110px]"><div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-10 items-center"><img loading="lazy" src="https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?q=80&w=1600&auto=format&fit=crop" alt="Solar rooftop installation" className="rounded-3xl w-full h-[360px] object-cover"/><div><p className="text-[#F97316] font-bold tracking-widest text-sm">ABOUT US</p><h2 className="font-display font-bold text-3xl sm:text-4xl mt-2">Solar energy company based in Owerri, Imo State</h2><p className="mt-4 text-slate-600 leading-relaxed">Micky &amp; Kenji Solar Power Resources Limited provides dependable solar solutions with quality-conscious equipment and excellent customer care.</p><ul className="mt-5 space-y-2">{['Quality-conscious solutions','Professional installation approach','Excellent customer care','Local support in Ikenegbu, Owerri'].map(x=><li key={x} className="flex gap-2"><CheckCircle2 className="text-[#F97316]"/>{x}</li>)}</ul></div></div></section>

  <section id="services" className="py-14 sm:py-20 bg-[#EEF3F9] scroll-mt-[110px]"><div className="max-w-7xl mx-auto px-4"><h2 className="font-display font-bold text-3xl sm:text-4xl text-center">Our Services</h2><p className="text-center text-slate-600 mt-2">Proposed service categories - enquire for details</p><div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">{services.map(s=><div key={s} className="bg-white rounded-2xl p-6 shadow-sm"><Sun className="text-[#F97316]"/><h3 className="font-semibold text-lg mt-3">{s}</h3><p className="text-slate-600 text-sm mt-2">Talk to our team about {s.toLowerCase()} for your home or business.</p><a href={WA('Hello! I would like to enquire about '+s+'.')} target="_blank" rel="noreferrer" className="inline-flex mt-4 text-[#F97316] font-semibold">Enquire on WhatsApp</a></div>)}</div></div></section>

  <section id="products" className="py-14 sm:py-20 scroll-mt-[110px]"><div className="max-w-7xl mx-auto px-4"><h2 className="font-display font-bold text-3xl sm:text-4xl text-center">Solar Products</h2><div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">{products.map(p=><div key={p.n} className="rounded-2xl overflow-hidden border bg-white"><img loading="lazy" src={p.img} alt={p.n} className="w-full h-48 object-cover"/><div className="p-5"><h3 className="font-semibold text-lg">{p.n}</h3><p className="text-slate-600 text-sm mt-1">{p.d}</p><a href={WA('Hello! I would like to enquire about '+p.n+'.')} target="_blank" rel="noreferrer" className="mt-4 inline-flex bg-[#0A1F3D] text-white px-4 py-2.5 rounded-full text-sm font-semibold">WhatsApp Enquiry</a></div></div>)}</div></div></section>

  <section className="py-14 sm:py-20 bg-[#0A1F3D] text-white"><div className="max-w-7xl mx-auto px-4"><h2 className="font-display font-bold text-3xl sm:text-4xl">Why Choose Us</h2><div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">{['Dependable service','Quality-conscious solutions','Professional customer support','Reliable solar energy options'].map(x=><div key={x} className="bg-white/10 rounded-2xl p-5"><CheckCircle2 className="text-[#FB923C]"/><h3 className="font-semibold mt-3">{x}</h3></div>)}</div></div></section>

  <section id="testimonials" className="py-14 sm:py-20 scroll-mt-[110px]"><div className="max-w-7xl mx-auto px-4"><h2 className="font-display font-bold text-3xl sm:text-4xl text-center">What Customers Say</h2><p className="text-center text-slate-600 mt-2">From Google reviews</p><div className="mt-10 grid md:grid-cols-3 gap-5">{reviews.map(r=><figure key={r.n} className="bg-[#FFF7ED] rounded-2xl p-6"><div className="flex text-[#FACC15]">{[1,2,3,4,5].map(i=><Star key={i} size={18} className="fill-current"/>)}</div><blockquote className="mt-3 text-slate-700">"{r.t}"</blockquote><figcaption className="mt-4 font-semibold">{r.n}</figcaption></figure>)}</div></div></section>

  <section id="contact" className="py-14 sm:py-20 bg-[#EEF3F9] scroll-mt-[110px]"><div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-10">
   <div><h2 className="font-display font-bold text-3xl sm:text-4xl">Contact Us</h2>
    <div className="mt-6 space-y-3 text-slate-700 break-words"><p><b>Phone:</b> <a href={TEL} className="text-[#F97316] font-semibold">0814 929 1768</a></p><p><b>Email:</b> <a href="mailto:Micky&Kenji247@gmail.com" className="break-all">Micky&amp;Kenji247@gmail.com</a></p><p><b>Address:</b> Plot 20/24 Umez Eronini Street, opposite Ikenegbu Girls Secondary School, Ikenegbu Layout, Owerri 460281, Imo State, Nigeria</p><p><b>Landmark:</b> Trinity Plaza, Ikenegbu, Owerri</p><p><b>Hours:</b> Open until 5 PM</p></div>
    <iframe title="Map - Micky and Kenji Solar, Ikenegbu, Owerri" loading="lazy" src="https://www.google.com/maps?q=Umez%20Eronini%20Street%2C%20Ikenegbu%20Layout%2C%20Owerri%2C%20Imo%20State&output=embed" className="w-full h-[300px] sm:h-[380px] rounded-2xl border-0 mt-6"></iframe>
    <a href="https://www.google.com/maps/search/?api=1&query=Plot+20%2F24+Umez+Eronini+Street+Ikenegbu+Layout+Owerri" target="_blank" rel="noreferrer" className="inline-block mt-3 font-semibold text-[#F97316]">Open in Google Maps</a>
   </div>
   <form onSubmit={submit} className="bg-white rounded-3xl p-6 shadow-sm" noValidate>
    <h3 className="font-semibold text-xl">Request a Quote</h3><p className="text-sm text-slate-600 mt-1">This form opens WhatsApp. Nothing is stored on this website.</p>
    {success&&<div role="alert" className="mt-4 bg-green-50 border border-green-200 text-green-800 rounded-xl p-4 text-sm">Opening WhatsApp - your enquiry is ready to send.</div>}
    <label className="block mt-5 text-sm font-medium" htmlFor="name">Your Name</label><input id="name" autoComplete="name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} className="mt-1 w-full border rounded-xl px-4 py-3"/>{errors.name&&<p role="alert" className="text-red-600 text-sm mt-1">{errors.name}</p>}
    <label className="block mt-4 text-sm font-medium" htmlFor="phone">Phone Number</label><input id="phone" type="tel" autoComplete="tel" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} className="mt-1 w-full border rounded-xl px-4 py-3"/>{errors.phone&&<p role="alert" className="text-red-600 text-sm mt-1">{errors.phone}</p>}
    <label className="block mt-4 text-sm font-medium" htmlFor="interest">Service Interest</label><select id="interest" value={form.interest} onChange={e=>setForm({...form,interest:e.target.value})} className="mt-1 w-full border rounded-xl px-4 py-3">{services.concat(['Other']).map(s=><option key={s}>{s}</option>)}</select>
    <label className="block mt-4 text-sm font-medium" htmlFor="message">Message</label><textarea id="message" rows="4" value={form.message} onChange={e=>setForm({...form,message:e.target.value})} className="mt-1 w-full border rounded-xl px-4 py-3"></textarea>{errors.message&&<p role="alert" className="text-red-600 text-sm mt-1">{errors.message}</p>}
    <button type="submit" className="mt-6 w-full bg-[#F97316] text-white font-semibold py-3.5 rounded-full">Send via WhatsApp</button>
   </form>
  </div></section>

  <section className="py-14 bg-[#0A1F3D] text-white text-center"><div className="max-w-3xl mx-auto px-4"><h2 className="font-display font-bold text-3xl">Ready to power your home or business with solar?</h2><div className="mt-6 flex flex-col sm:flex-row justify-center gap-3"><a href={WA('Hello! I would like a solar quote.')} className="bg-[#F97316] px-6 py-3.5 rounded-full font-semibold">Get a Quote</a><a href={TEL} className="bg-white text-[#0A1F3D] px-6 py-3.5 rounded-full font-semibold">Call Now</a></div></div></section>

  <footer className="bg-[#071224] text-white pt-12 pb-24 sm:pb-8"><div className="max-w-7xl mx-auto px-4 grid sm:grid-cols-3 gap-8"><div><b>MICKY &amp; KENJI SOLAR</b><p className="text-white/70 text-sm mt-2">Solar Power Resources Limited, Owerri.</p></div><div>{links.map(l=><a key={l[0]} href={l[1]} className="block py-1 text-white/80">{l[0]}</a>)}</div><div className="text-white/80 text-sm break-words"><p>0814 929 1768</p><p className="break-all">Micky&amp;Kenji247@gmail.com</p><p className="mt-2">Plot 20/24 Umez Eronini Street, Ikenegbu Layout, Owerri</p></div></div><p className="text-center text-white/50 text-sm mt-10">© 2026 Micky &amp; Kenji Solar Power Resources Limited</p></footer>

  <a href={WA('Hello Micky & Kenji Solar! I would like to make an enquiry.')} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp" className="fixed bottom-5 right-5 z-50 w-14 h-14 sm:w-[60px] sm:h-[60px] rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-xl"><MessageCircle size={28}/></a>
 </div>)
}
