import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

const navItems = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'quienes', label: 'Quiénes Somos' },
  { id: 'servicios', label: 'Servicios' },
  { id: 'productos', label: 'Productos' },
  { id: 'blog', label: 'Blog' },
  { id: 'contacto', label: 'Contacto' },
]

const horarios = [
  { d: 'Mar–Vie', h: '08:30–17:30' },
  { d: 'Sáb', h: '08:30–14:30 (previa cita)' },
]

const servicios = [
  {
    title: 'Limpieza Facial True Skin',
    desc: 'Higiene profunda, extracción cuidadosa, glow inmediato.',
    img: 'https://images.unsplash.com/photo-1600959907703-125ba1374a12?q=80&w=1600&auto=format&fit=crop',
    tag: 'Facial',
  },
  {
    title: 'Control de Acné',
    desc: 'Protocolos dermocosmiátricos y aparatología para pieles acneicas.',
    img: 'https://images.unsplash.com/photo-1562004760-aceed9f39b86?q=80&w=1600&auto=format&fit=crop',
    tag: 'Tratamiento',
  },
  {
    title: 'Antimanchas (Melasma)',
    desc: 'Enfoque progresivo con activos despigmentantes y láser selectivo.',
    img: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=1600&auto=format&fit=crop',
    tag: 'Piel',
  },
  {
    title: 'Antiedad & Rejuvenecimiento',
    desc: 'HIFU, radiofrecuencia, dermapen y bioestimuladores para firmeza.',
    img: 'https://images.unsplash.com/photo-1535914254981-b5012eebbd15?q=80&w=1600&auto=format&fit=crop',
    tag: 'Antiage',
  },
  {
    title: 'Láser CO₂ (Cicatrices/Texture)',
    desc: 'Resurfacing fraccionado para renovar y suavizar la piel.',
    img: 'https://images.unsplash.com/photo-1556228453-efd1a5f49f9e?q=80&w=1600&auto=format&fit=crop',
    tag: 'Láser',
  },
  {
    title: 'Tricología Estética (Cabello)',
    desc: 'Alopecia, brillo y salud capilar con protocolos avanzados.',
    img: 'https://images.unsplash.com/photo-1522335789203-9d8aa9a5121d?q=80&w=1600&auto=format&fit=crop',
    tag: 'Cabello',
  },
]

const productos = [
  {
    name: 'Limpiador Suave pH Balance',
    price: '$24',
    img: 'https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?q=80&w=1600&auto=format&fit=crop',
  },
  {
    name: 'Sérum Antioxidante Vit-C+E+Ferúlico',
    price: '$48',
    img: 'https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=1600&auto=format&fit=crop',
  },
  {
    name: 'Protector Solar 50+ Invisible',
    price: '$29',
    img: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?q=80&w=1600&auto=format&fit=crop',
  },
  {
    name: 'Tónico Calmante Niacinamida',
    price: '$22',
    img: 'https://images.unsplash.com/photo-1600180758890-6b94519a8ba6?q=80&w=1600&auto=format&fit=crop',
  },
]

function useScrollSpy(ids, offset = 100) {
  const [active, setActive] = useState(ids[0])
  useEffect(() => {
    const handler = () => {
      let current = ids[0]
      ids.forEach((id) => {
        const el = document.getElementById(id)
        if (el) {
          const top = el.getBoundingClientRect().top
          if (top - offset <= 0) current = id
        }
      })
      setActive(current)
    }
    window.addEventListener('scroll', handler)
    handler()
    return () => window.removeEventListener('scroll', handler)
  }, [ids, offset])
  return active
}

function Navbar() {
  const active = useScrollSpy(navItems.map((n) => n.id))
  const [open, setOpen] = useState(false)
  return (
    <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur bg-white/70 shadow-sm">
      <div className="container-max">
        <div className="flex items-center justify-between h-16">
          <a href="#inicio" className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-2xl bg-black text-white grid place-items-center font-bold">V</div>
            <span className="font-semibold tracking-tight">Veka Skin</span>
          </a>
          <nav className="hidden md:flex items-center gap-2">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`px-3 py-2 rounded-full text-sm transition ${
                  active === item.id ? 'bg-black text-white' : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="hidden md:flex items-center gap-2">
            <a
              href="https://wa.me/593995262891"
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 rounded-full bg-black text-white text-sm hover:opacity-90"
            >
              Agenda por WhatsApp
            </a>
          </div>
          <button
            className="md:hidden p-2 rounded-xl border border-gray-200"
            onClick={() => setOpen((o) => !o)}
            aria-label="Abrir menú"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6"><path d="M3.75 6.75h16.5v1.5H3.75v-1.5zm0 4.5h16.5v1.5H3.75v-1.5zm0 4.5h16.5v1.5H3.75v-1.5z"/></svg>
          </button>
        </div>
      </div>
      {open && (
        <div className="md:hidden border-t border-gray-200 bg-white">
          <div className="px-4 py-3 flex flex-col gap-2">
            {navItems.map((item) => (
              <a key={item.id} href={`#${item.id}`} className="py-2" onClick={() => setOpen(false)}>
                {item.label}
              </a>
            ))}
            <a
              href="https://wa.me/593998536111"
              target="_blank"
              rel="noreferrer"
              className="mt-2 px-4 py-2 rounded-xl bg-black text-white text-sm text-center"
              onClick={() => setOpen(false)}
            >
              Agenda ahora
            </a>
          </div>
        </div>
      )}
    </header>
  )
}

function Hero() {
  return (
    <section id="inicio" className="pt-24 bg-gradient-to-b from-white to-gray-50">
      <div className="container-max grid md:grid-cols-2 gap-8 items-center">
        <motion.div
          initial={{opacity:0, y:30}}
          whileInView={{opacity:1, y:0}}
          viewport={{once:true}}
          transition={{duration:0.6}}
          className="space-y-6"
        >
          <h1 className="text-4xl sm:text-5xl font-bold leading-tight tracking-tight">
            Dermocosmiatría Avanzada & Tricología Estética en Quito
          </h1>
          <p className="text-gray-600 text-lg">
            Piel sana, radiante y feliz ✨ Resultados reales, tecnología segura y un equipo que te acompaña con calidez.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href="https://wa.me/593995262891" target="_blank" rel="noreferrer" className="px-6 py-3 rounded-full bg-black text-white">
              Agenda por WhatsApp
            </a>
            <a href="#servicios" className="px-6 py-3 rounded-full border border-gray-300 hover:border-black">
              Ver servicios
            </a>
          </div>
          <div className="flex flex-wrap gap-6 text-sm text-gray-600">
            <div className="flex items-center gap-2"><span className="font-semibold">8+ años</span> de experiencia</div>
            <div className="flex items-center gap-2">Tecnología HIFU • Láser CO₂ • E-light</div>
            <div className="flex items-center gap-2">Atención cálida y profesional</div>
          </div>
        </motion.div>
        <motion.div
          initial={{opacity:0, scale:0.98}}
          whileInView={{opacity:1, scale:1}}
          viewport={{once:true}}
          transition={{duration:0.6}}
          className="relative"
        >
          <img
            src="https://images.unsplash.com/photo-1582034986517-2f59f4d27bd7?q=80&w=1800&auto=format&fit=crop"
            alt="Paciente con piel luminosa en centro estético"
            className="w-full aspect-[4/3] object-cover rounded-3xl shadow-2xl"
          />
          <div className="absolute -bottom-5 -left-5 bg-white/90 backdrop-blur rounded-2xl shadow p-4">
            <p className="text-sm font-semibold">Edificio Ofimedic – Piso 6, Consultorio 6B</p>
            <p className="text-xs text-gray-600">Norte de Quito • Fácil acceso y parqueadero</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function QuienesSomos() {
  return (
    <section id="quienes" className="py-20 bg-white">
      <div className="container-max">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <motion.div
            initial={{opacity:0, y:30}}
            whileInView={{opacity:1, y:0}}
            viewport={{once:true}}
            transition={{duration:0.6}}
            className="space-y-6"
          >
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Quiénes Somos</h2>
            <p className="text-gray-700 leading-relaxed">
              Somos <span className="font-semibold">Veka Skin</span>, un centro de <span className="font-semibold">Estética Integral</span> especializado en
              <span className="font-semibold"> dermocosmiatría avanzada</span> y <span className="font-semibold">tricología estética</span>. Fundado por las hermanas Vero y Kata, nuestra misión es acompañarte a lograr una piel sana y radiante con protocolos personalizados, principios activos de alta calidad y aparatología de última generación.
            </p>
            <ul className="grid sm:grid-cols-2 gap-3 text-sm">
              <li className="p-3 rounded-xl bg-gray-50 border">Resultados reales y seguros</li>
              <li className="p-3 rounded-xl bg-gray-50 border">Atención cercana y empática</li>
              <li className="p-3 rounded-xl bg-gray-50 border">Productos de alta gama</li>
              <li className="p-3 rounded-xl bg-gray-50 border">Protocolos para acné, manchas y antiage</li>
            </ul>
            <div className="flex gap-3 text-sm">
              <a href="tel:+593995262891" className="px-4 py-2 rounded-xl border">Llamar</a>
              <a href="https://instagram.com/veka.ec" target="_blank" rel="noreferrer" className="px-4 py-2 rounded-xl border">Instagram @veka.ec</a>
            </div>
          </motion.div>
          <motion.div
            initial={{opacity:0, scale:0.98}}
            whileInView={{opacity:1, scale:1}}
            viewport={{once:true}}
            transition={{duration:0.6}}
            className="relative"
          >
            <img
              src="https://images.unsplash.com/photo-1606313564200-e75d5e30476e?q=80&w=1600&auto=format&fit=crop"
              alt="Equipo Veka Skin en cabina"
              className="w-full aspect-[4/3] object-cover rounded-3xl shadow-xl"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function Servicios() {
  return (
    <section id="servicios" className="py-20 bg-gray-50">
      <div className="container-max">
        <div className="flex items-end justify-between mb-8">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Servicios</h2>
          <a href="https://wa.me/593995262891" target="_blank" rel="noreferrer" className="hidden sm:inline px-4 py-2 rounded-full bg-black text-white text-sm">Agenda tu evaluación</a>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {servicios.map((s, i) => (
            <motion.article
              key={i}
              initial={{opacity:0, y:20}}
              whileInView={{opacity:1, y:0}}
              viewport={{once:true}}
              transition={{duration:0.4, delay: i * 0.05}}
              className="group rounded-3xl overflow-hidden bg-white border hover:shadow-xl transition"
            >
              <div className="overflow-hidden">
                <img src={s.img} alt={s.title} className="w-full h-56 object-cover group-hover:scale-105 transition" />
              </div>
              <div className="p-5 space-y-2">
                <span className="inline-block text-xs uppercase tracking-wider bg-gray-100 px-2 py-1 rounded-full">{s.tag}</span>
                <h3 className="text-xl font-semibold">{s.title}</h3>
                <p className="text-gray-600 text-sm">{s.desc}</p>
                <div className="pt-3 flex gap-2">
                  <a href="https://wa.me/593998536111" target="_blank" rel="noreferrer" className="px-3 py-2 rounded-xl border text-sm">Consultar</a>
                  <a href="#contacto" className="px-3 py-2 rounded-xl bg-black text-white text-sm">Agendar</a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Productos() {
  return (
    <section id="productos" className="py-20 bg-white">
      <div className="container-max">
        <div className="flex items-end justify-between mb-8">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Productos</h2>
          <p className="text-sm text-gray-600">Dermocosmética seleccionada para casa</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {productos.map((p, i) => (
            <motion.div
              key={i}
              initial={{opacity:0, y:20}}
              whileInView={{opacity:1, y:0}}
              viewport={{once:true}}
              transition={{duration:0.4, delay: i * 0.05}}
              className="rounded-3xl border bg-gray-50 overflow-hidden hover:shadow-xl transition"
            >
              <img src={p.img} alt={p.name} className="w-full h-56 object-cover" />
              <div className="p-5">
                <h3 className="font-semibold">{p.name}</h3>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-gray-700 font-medium">{p.price}</span>
                  <a href="https://wa.me/593995262891" target="_blank" rel="noreferrer" className="text-sm underline">Comprar</a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-8">
          <a href="#contacto" className="px-5 py-3 rounded-full border">Solicitar catálogo completo</a>
        </div>
      </div>
    </section>
  )
}

function Blog() {
  const posts = [
    {
      title: 'Skincare básico: 5 pasos que sí funcionan',
      lead: 'Rutina simple para mantener tu piel equilibrada y luminosa.',
      date: '8 Oct 2025',
    },
    {
      title: 'Guía post láser CO₂: cuidados esenciales',
      lead: 'Qué hacer la primera semana para optimizar resultados.',
      date: '1 Oct 2025',
    },
    {
      title: 'Exosomas: bioestimulación para todas las edades',
      lead: 'Qué son, beneficios y a quiénes recomendamos.',
      date: '24 Sep 2025',
    },
  ]
  return (
    <section id="blog" className="py-20 bg-gray-50">
      <div className="container-max">
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-8">Blog</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {posts.map((post, i) => (
            <article key={i} className="rounded-3xl border bg-white p-6 hover:shadow-xl transition">
              <p className="text-xs text-gray-500">{post.date}</p>
              <h3 className="text-lg font-semibold mt-2">{post.title}</h3>
              <p className="text-gray-600 text-sm mt-2">{post.lead}</p>
              <a href="#contacto" className="inline-block mt-4 text-sm underline">Quiero leer más</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Contacto() {
  return (
    <section id="contacto" className="py-20 bg-white">
      <div className="container-max">
        <div className="grid lg:grid-cols-2 gap-10 items-start">
          <div className="space-y-6">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Contacto</h2>
            <p className="text-gray-700">Estamos en el <span className="font-semibold">Edificio Ofimedic, Piso 6, Consultorio 6B</span>, al norte de Quito.</p>
            <div className="grid sm:grid-cols-2 gap-4 text-sm">
              <div className="rounded-2xl border p-4 bg-gray-50">
                <p className="font-semibold">Horarios</p>
                <ul className="mt-2 space-y-1">
                  {horarios.map((h, i) => (
                    <li key={i} className="flex justify-between">
                      <span>{h.d}</span>
                      <span>{h.h}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border p-4 bg-gray-50">
                <p className="font-semibold">Contacto directo</p>
                <ul className="mt-2 space-y-1">
                  <li>Tel: <a className="underline" href="tel:+593995262891">0995 262 891</a></li>
                  <li>Tel: <a className="underline" href="tel:+593998536111">0998 536 111</a></li>
                  <li>IG: <a className="underline" href="https://instagram.com/veka.ec" target="_blank" rel="noreferrer">@veka.ec</a></li>
                </ul>
              </div>
            </div>
            <div className="rounded-2xl border overflow-hidden">
              <iframe
                title="Mapa Veka Skin"
                className="w-full h-64"
                loading="lazy"
                src="https://www.google.com/maps?q=Ofimedic%20Quito&output=embed"
              ></iframe>
            </div>
          </div>
          <form
            name="contacto"
            method="POST"
            data-netlify="true"
            className="rounded-3xl border p-6 bg-gray-50"
          >
            <input type="hidden" name="form-name" value="contacto" />
            <h3 className="text-xl font-semibold mb-4">Agenda tu evaluación</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-sm">Nombre</label>
                <input name="nombre" required placeholder="Tu nombre" className="px-4 py-2 rounded-xl border bg-white" />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-sm">Teléfono / WhatsApp</label>
                <input name="telefono" required placeholder="099..." className="px-4 py-2 rounded-xl border bg-white" />
              </div>
              <div className="flex flex-col gap-1 sm:col-span-2">
                <label className="text-sm">Servicio de interés</label>
                <select name="servicio" className="px-4 py-2 rounded-xl border bg-white">
                  <option>Limpieza Facial True Skin</option>
                  <option>Control de Acné</option>
                  <option>Antimanchas</option>
                  <option>Antiedad & Rejuvenecimiento</option>
                  <option>Láser CO₂</option>
                  <option>Tricología Estética</option>
                </select>
              </div>
              <div className="flex flex-col gap-1 sm:col-span-2">
                <label className="text-sm">Mensaje</label>
                <textarea name="mensaje" rows={4} placeholder="Cuéntanos brevemente tu objetivo estético" className="px-4 py-2 rounded-xl border bg-white" />
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-3">
              <button type="submit" className="px-5 py-3 rounded-full bg-black text-white">Enviar</button>
              <a href="https://wa.me/593995262891" target="_blank" rel="noreferrer" className="px-5 py-3 rounded-full border">WhatsApp</a>
            </div>
            <p className="text-xs text-gray-500 mt-3">Al enviar, aceptas ser contactad@ por Veka Skin para coordinar tu cita.</p>
          </form>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="py-10 bg-gray-50 border-t">
      <div className="container-max">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-600">© {new Date().getFullYear()} Veka Skin · Estética Integral & Dermocosmiatría Avanzada</p>
          <div className="flex gap-4 text-sm">
            <a href="#quienes" className="underline">Quiénes Somos</a>
            <a href="#servicios" className="underline">Servicios</a>
            <a href="#productos" className="underline">Productos</a>
            <a href="#blog" className="underline">Blog</a>
            <a href="#contacto" className="underline">Contacto</a>
          </div>
        </div>
        <p className="text-xs text-gray-400 mt-2">@veka.ec · Tu lugar para verte y sentirte bien</p>
      </div>
      <div className="fixed md:hidden bottom-4 inset-x-4 flex gap-3 justify-center">
        <a href="https://wa.me/593995262891" target="_blank" rel="noreferrer" className="flex-1 text-center px-4 py-3 rounded-full bg-black text-white shadow-lg">WhatsApp</a>
        <a href="#contacto" className="flex-1 text-center px-4 py-3 rounded-full bg-white border shadow-lg">Agendar</a>
      </div>
    </footer>
  )
}

export default function App() {
  useEffect(() => { window.scrollTo(0,0) }, [])
  return (
    <div className="font-sans text-gray-900">
      <Navbar />
      <main>
        <Hero />
        <QuienesSomos />
        <Servicios />
        <Productos />
        <Blog />
        <Contacto />
      </main>
      <Footer />
    </div>
  )
}
