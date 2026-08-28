import { useState, useEffect } from "react";
import { motion } from "motion/react";
import {
  Package, Globe, Shield, Truck, Users, Clock, ChevronRight,
  Menu, X, MapPin, Phone, CheckCircle, ArrowRight,
  Star, Box, Headphones, Zap,
} from "lucide-react";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import logoSrc from "@/imports/ChatGPT_Image_13_jul_2026__02_56_33_p.m..png";

type Page = "inicio" | "servicios" | "quienes" | "casillero" | "contacto";

const FB_SVG = (
  <svg viewBox="0 0 24 24" className="fill-current" xmlns="http://www.w3.org/2000/svg">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
);

const IG_SVG = (
  <svg viewBox="0 0 24 24" className="fill-current" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
  </svg>
);

// ─────────────────────────────────────────────
// NAVBAR
// ─────────────────────────────────────────────
function Navbar({ page, setPage }: { page: Page; setPage: (p: Page) => void }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menu on resize to desktop
  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 768) setOpen(false); };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const links: { label: string; page: Page }[] = [
    { label: "Inicio", page: "inicio" },
    { label: "Servicios", page: "servicios" },
    { label: "Quiénes Somos", page: "quienes" },
    { label: "Contacto", page: "contacto" },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-[#060F1D]/95 backdrop-blur-md shadow-lg shadow-black/40" : "bg-transparent"}`}>
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between">
        <button onClick={() => setPage("inicio")} className="flex items-center shrink-0">
          <ImageWithFallback src={logoSrc} alt="DIBOX Courier" className="h-12 sm:h-16 w-auto object-contain" />
        </button>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-6 lg:gap-8">
          {links.map((l) => (
            <button
              key={l.page}
              onClick={() => setPage(l.page)}
              className={`text-sm font-medium tracking-wide transition-colors duration-200 whitespace-nowrap ${page === l.page ? "text-[#D91E1E]" : "text-white/60 hover:text-white"}`}
            >
              {l.label}
            </button>
          ))}
          <div className="flex items-center gap-3 pl-2 border-l border-white/10">
            <a href="https://www.facebook.com/diboxcourier" target="_blank" rel="noopener noreferrer" aria-label="Facebook"
              className="w-4 h-4 text-white/40 hover:text-[#1877F2] transition-all duration-200 hover:scale-110 inline-flex">
              {FB_SVG}
            </a>
            <a href="https://www.instagram.com/diboxcourier" target="_blank" rel="noopener noreferrer" aria-label="Instagram"
              className="w-4 h-4 text-white/40 hover:text-[#C13584] transition-all duration-200 hover:scale-110 inline-flex">
              {IG_SVG}
            </a>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <a href="https://registrodibox.sistemaml.net/" target="_blank" rel="noopener noreferrer"
            className="hidden md:inline-flex items-center gap-2 bg-[#D91E1E] hover:bg-[#B81818] text-white text-sm font-semibold px-4 lg:px-5 py-2.5 rounded-sm tracking-wide transition-colors duration-200 whitespace-nowrap"
          >
            Crea tu Casillero <ArrowRight size={13} />
          </a>
          <button className="md:hidden text-white/70 hover:text-white p-1" onClick={() => setOpen(!open)} aria-label="Menú">
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-[#060F1D] border-t border-white/5 px-4 py-5 flex flex-col gap-1">
          {links.map((l) => (
            <button
              key={l.page}
              onClick={() => { setPage(l.page); setOpen(false); }}
              className={`text-left text-sm font-medium py-3 px-2 border-b border-white/5 last:border-0 ${page === l.page ? "text-[#D91E1E]" : "text-white/60"}`}
            >
              {l.label}
            </button>
          ))}
          <div className="flex gap-3 pt-3 pb-1 px-2">
            <a href="https://www.facebook.com/diboxcourier" target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2 text-[#1877F2] text-xs font-semibold">
              <span className="w-4 h-4">{FB_SVG}</span> Facebook
            </a>
            <a href="https://www.instagram.com/diboxcourier" target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2 text-[#C13584] text-xs font-semibold">
              <span className="w-4 h-4">{IG_SVG}</span> Instagram
            </a>
          </div>
          <a href="https://registrodibox.sistemaml.net/" target="_blank" rel="noopener noreferrer"
            className="mt-3 bg-[#D91E1E] text-white text-sm font-semibold px-5 py-3.5 rounded-sm tracking-wide text-center w-full block"
          >
            Crea tu Casillero
          </a>
          <a href="https://clientedibox.sistemaml.net/" target="_blank" rel="noopener noreferrer"
            className="text-center text-white/50 text-xs py-1 hover:text-white transition-colors duration-200">
            Ya tengo casillero — Iniciar sesión
          </a>
        </div>
      )}
    </header>
  );
}

// ─────────────────────────────────────────────
// HOME PAGE
// ─────────────────────────────────────────────
function HomePage({ setPage }: { setPage: (p: Page) => void }) {
  const stats = [
    { value: "50,000+", label: "Paquetes entregados" },
    { value: "12,000+", label: "Clientes activos" },
    { value: "3–7 días", label: "Tiempo de entrega" },
    { value: "99%", label: "Satisfacción" },
  ];

  const steps = [
    { num: "01", icon: <Box size={20} className="text-[#D91E1E]" />, title: "Crea tu casillero", desc: "Regístrate gratis y obtén tu dirección personal en Miami, Florida en segundos." },
    { num: "02", icon: <Globe size={20} className="text-[#D91E1E]" />, title: "Compra en USA", desc: "Usa tu dirección DIBOX en Amazon, Nike, Apple y cualquier tienda americana." },
    { num: "03", icon: <Truck size={20} className="text-[#D91E1E]" />, title: "Recibe en Costa Rica", desc: "Nosotros recibimos y enviamos tu paquete directo a tus manos." },
  ];

  const stores = ["Amazon", "Nike", "Apple", "Walmart", "Zara", "IKEA", "Best Buy", "Shein", "Sephora", "eBay", "Target", "Costco"];

  const testimonials = [
    { name: "Marcela Rodríguez", city: "San José", stars: 5, text: "Llevo 2 años usando DIBOX y cada paquete llega perfecto. El proceso es súper fácil y el equipo siempre atiende rápido." },
    { name: "Luis Vargas", city: "Heredia", stars: 5, text: "Compré mi iPhone en Apple.com y llegó en 5 días hábiles. El precio fue mucho mejor que comprarlo aquí en Costa Rica." },
    { name: "Andrea Mora", city: "Cartago", stars: 5, text: "El servicio es excelente. Me ayudaron con todo el proceso y mis paquetes llegaron en perfectas condiciones." },
  ];

  return (
    <div>
      {/* ── HERO ── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0A1628]">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55?w=1400&h=900&fit=crop&auto=format" alt="" className="w-full h-full object-cover" style={{ opacity: 0.08 }} />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0A1628]/70 via-[#0A1628]/50 to-[#0A1628]" />
        </div>
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-20 right-0 w-[400px] sm:w-[700px] h-[400px] sm:h-[700px] border border-[#D91E1E]/8 rounded-full translate-x-1/3" />
          <div className="absolute top-10 right-0 w-[280px] sm:w-[480px] h-[280px] sm:h-[480px] border border-[#1B3460]/30 rounded-full translate-x-1/3" />
          <div className="absolute -bottom-32 -left-32 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] border border-[#1B3460]/20 rounded-full" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-24 sm:pt-28 pb-16 sm:pb-20 grid lg:grid-cols-2 gap-10 lg:gap-16 items-center w-full">
          <motion.div initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <span className="inline-flex items-center gap-2 text-[#D91E1E] text-xs font-semibold tracking-[0.15em] sm:tracking-[0.2em] uppercase mb-5 sm:mb-6 border border-[#D91E1E]/25 px-3 sm:px-4 py-2 rounded-sm bg-[#D91E1E]/5">
              <Zap size={11} /> Miami, FL → Costa Rica
            </span>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-7xl font-bold text-white leading-[1.05] mb-5 sm:mb-6">
              Tu Casillero<br />
              en <span className="text-[#D91E1E]">USA</span>,<br />
              Tus Compras<br />
              en Costa Rica
            </h1>
            <p className="text-white/55 text-sm sm:text-base lg:text-lg leading-relaxed mb-8 sm:mb-10 max-w-md">
              Obtén una dirección personal en Miami y compra en cualquier tienda de Estados Unidos. Nosotros traemos tus paquetes de forma segura y rápida.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <a href="https://registrodibox.sistemaml.net/" target="_blank" rel="noopener noreferrer"
                className="bg-[#D91E1E] hover:bg-[#B81818] text-white font-bold px-6 sm:px-8 py-3.5 sm:py-4 rounded-sm tracking-wide transition-all duration-200 hover:shadow-xl hover:shadow-[#D91E1E]/25 flex items-center justify-center gap-2 text-sm sm:text-base">
                Crear mi Casillero Gratis <ArrowRight size={15} />
              </a>
              <button onClick={() => setPage("servicios")}
                className="border border-white/15 hover:border-white/40 text-white/70 hover:text-white font-medium px-6 sm:px-8 py-3.5 sm:py-4 rounded-sm tracking-wide transition-all duration-200 flex items-center justify-center gap-2 text-sm sm:text-base">
                Ver Servicios <ChevronRight size={15} />
              </button>
            </div>
            <div className="mt-4 flex items-center gap-2">
              <span className="text-white/35 text-xs">¿Ya tienes casillero?</span>
              <a href="https://clientedibox.sistemaml.net/" target="_blank" rel="noopener noreferrer"
                className="text-white/60 hover:text-white text-xs font-semibold underline underline-offset-2 transition-colors duration-200">
                Inicia sesión aquí
              </a>
            </div>
          </motion.div>

          {/* Hero card — desktop only */}
          <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.2 }} className="hidden lg:block">
            <div className="bg-[#0F2040] border border-white/8 rounded-sm p-6 space-y-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-white/40 text-xs font-semibold tracking-[0.15em] uppercase">Tu casillero activo</span>
                <span className="bg-emerald-500/15 text-emerald-400 text-xs font-semibold px-2.5 py-1 rounded-sm border border-emerald-500/20">● Activo</span>
              </div>
              <div className="bg-[#0A1628] border border-white/5 rounded-sm p-4">
                <div className="text-white/30 text-xs mb-1">Tu dirección en USA</div>
                <div className="text-white font-display font-semibold text-sm leading-relaxed">
                  Juan Pérez — DIBOX #12345<br />8285 NW 14th St<br />Miami, FL 33126<br />United States
                </div>
              </div>
              {[
                { status: "En camino", pkg: "Amazon — Zapatillas Nike", date: "Llega en 2 días", color: "text-amber-400" },
                { status: "Entregado", pkg: "Apple — iPad Air", date: "Hace 3 días", color: "text-emerald-400" },
                { status: "En bodega", pkg: "Shein — Ropa × 3", date: "Listo para envío", color: "text-sky-400" },
              ].map((pkg) => (
                <div key={pkg.pkg} className="bg-[#0A1628] border border-white/5 rounded-sm p-4 flex items-center gap-4">
                  <Package size={15} className="text-white/25 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="text-white text-xs font-medium truncate">{pkg.pkg}</div>
                    <div className="text-white/35 text-xs mt-0.5">{pkg.date}</div>
                  </div>
                  <span className={`text-xs font-semibold ${pkg.color} shrink-0`}>{pkg.status}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── STATS BAR ── */}
      <section className="bg-[#D91E1E] py-8 sm:py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-white">{s.value}</div>
              <div className="text-white/65 text-xs sm:text-sm mt-1 tracking-wide">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="py-16 sm:py-24 bg-[#0A1628]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10 sm:mb-16">
            <span className="text-[#D91E1E] text-xs font-semibold tracking-[0.2em] uppercase">¿Cómo funciona?</span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white mt-3">Tres pasos, sin complicaciones</h2>
          </div>
          <div className="grid sm:grid-cols-3 gap-4 sm:gap-6">
            {steps.map((s, i) => (
              <motion.div key={s.num} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.14 }}
                className="relative bg-[#0F2040] border border-white/5 hover:border-[#D91E1E]/25 p-6 sm:p-8 rounded-sm transition-all duration-300">
                <div className="font-display text-7xl sm:text-8xl font-bold text-[#D91E1E]/8 absolute top-2 right-4 select-none leading-none">{s.num}</div>
                <div className="relative">
                  <div className="w-11 h-11 rounded-sm bg-[#D91E1E]/10 border border-[#D91E1E]/15 flex items-center justify-center mb-5">{s.icon}</div>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-white mb-2 sm:mb-3">{s.title}</h3>
                  <p className="text-white/50 text-sm leading-relaxed">{s.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── STORES ── */}
      <section className="py-10 sm:py-14 bg-[#0D1F3C] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <p className="text-center text-white/25 text-xs font-semibold tracking-[0.2em] uppercase mb-6 sm:mb-8">Compra en tus tiendas favoritas de USA</p>
          <div className="flex flex-wrap justify-center gap-x-5 sm:gap-x-8 gap-y-3 sm:gap-y-4">
            {stores.map((store) => (
              <span key={store} className="font-display font-bold text-sm sm:text-base md:text-lg text-white/30 hover:text-white/60 transition-colors duration-200 cursor-default tracking-wide">
                {store}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="py-16 sm:py-24 bg-[#0A1628]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10 sm:mb-16">
            <span className="text-[#D91E1E] text-xs font-semibold tracking-[0.2em] uppercase">Testimonios</span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mt-3">Lo que dicen nuestros clientes</h2>
          </div>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
            {testimonials.map((t, i) => (
              <motion.div key={t.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="bg-[#0F2040] border border-white/5 p-5 sm:p-7 rounded-sm">
                <div className="flex gap-1 mb-4 sm:mb-5">
                  {[...Array(t.stars)].map((_, j) => <Star key={j} size={12} className="fill-[#D91E1E] text-[#D91E1E]" />)}
                </div>
                <p className="text-white/55 text-sm leading-relaxed mb-5 sm:mb-6">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-sm bg-[#D91E1E]/15 flex items-center justify-center text-[#D91E1E] font-display font-bold text-sm shrink-0">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <div className="text-white font-semibold text-sm">{t.name}</div>
                    <div className="text-white/30 text-xs">{t.city}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="py-14 sm:py-20 bg-[#D91E1E] relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-20 -right-20 w-80 h-80 bg-white/10 rounded-full" />
          <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-white/10 rounded-full" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-display text-2xl sm:text-4xl md:text-5xl font-bold text-white mb-3 sm:mb-4">
            ¿Listo para comprar en USA?
          </h2>
          <p className="text-white/70 text-base sm:text-lg mb-6 sm:mb-8 max-w-xl mx-auto">
            Crea tu casillero gratis hoy y empieza a disfrutar de precios en dólares con envíos seguros a Costa Rica.
          </p>
          <a href="https://registrodibox.sistemaml.net/" target="_blank" rel="noopener noreferrer"
            className="bg-white text-[#D91E1E] font-bold px-8 sm:px-10 py-3.5 sm:py-4 rounded-sm text-sm sm:text-base tracking-wide hover:bg-white/90 transition-all inline-flex items-center gap-2">
            Comenzar Ahora <ArrowRight size={15} />
          </a>
          <div className="mt-4 flex items-center justify-center gap-2">
            <span className="text-white/60 text-xs">¿Ya tienes casillero?</span>
            <a href="https://clientedibox.sistemaml.net/" target="_blank" rel="noopener noreferrer"
              className="text-white font-semibold text-xs underline underline-offset-2 hover:text-white/80 transition-colors duration-200">
              Inicia sesión
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

// ─────────────────────────────────────────────
// SERVICIOS PAGE
// ─────────────────────────────────────────────
function ServiciosPage({ setPage }: { setPage: (p: Page) => void }) {
  const services = [
    { icon: <Box size={24} className="text-[#D91E1E]" />, title: "Casillero Personal", desc: "Dirección exclusiva en Miami, Florida completamente gratis con solo registrarte.", features: ["Dirección en Miami, FL", "Registro inmediato", "Notificaciones en tiempo real", "Historial de paquetes"] },
    { icon: <Package size={24} className="text-[#D91E1E]" />, title: "Gestión de Paquetes", desc: "Recibimos tus paquetes en Miami, los verificamos y te notificamos al instante.", features: ["Recepción inmediata", "Fotografía del contenido", "Embalaje seguro", "Notificación en tiempo real"] },
    { icon: <Shield size={24} className="text-[#D91E1E]" />, title: "Seguro de Carga", desc: "Protege tus compras con cobertura total para artículos de alto valor.", features: ["Cobertura 100% del valor", "Reclamo simple y rápido", "Sin letra pequeña", "Aprobación en 24h"] },
    { icon: <Truck size={24} className="text-[#D91E1E]" />, title: "Entrega a Domicilio", desc: "Entregamos en la puerta de tu casa de lunes a viernes de 8am a 5pm.", features: ["Lun–Vie 8am–5pm", "Se deja en la puerta", "Tracking en vivo", "Prioridad en bodega"] },
    { icon: <Globe size={24} className="text-[#D91E1E]" />, title: "Asistencia de Compras", desc: "¿Sin tarjeta internacional? Nuestro equipo compra por ti en cualquier tienda de USA.", features: ["Compramos por ti", "Sin tarjeta int'l", "Verificación de tienda", "Sin costo adicional"] },
    { icon: <Headphones size={24} className="text-[#D91E1E]" />, title: "Soporte Personalizado", desc: "Atención directa de lunes a viernes de 8am a 5pm por WhatsApp y correo electrónico.", features: ["WhatsApp directo", "Lun–Vie 8am–5pm", "Asesoría personalizada", "Seguimiento de casos"] },
  ];

  const RATE = 5.5;
  const [lbs, setLbs] = useState("");

  return (
    <div className="min-h-screen pt-24 bg-[#0A1628]">
      <section className="relative py-14 sm:py-20 text-center">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0D1F3C] to-[#0A1628]" />
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6">
          <span className="text-[#D91E1E] text-xs font-semibold tracking-[0.2em] uppercase">Nuestros Servicios</span>
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white mt-3 mb-3 sm:mb-4">
            Todo lo que necesitas para comprar en USA
          </h1>
          <p className="text-white/50 text-base sm:text-lg">Desde tu casillero personal hasta entrega exprés, tenemos cada paso cubierto.</p>
        </div>
      </section>

      <section className="pb-16 sm:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {services.map((s, i) => (
            <motion.div key={s.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }}
              className="bg-[#0F2040] border border-white/5 hover:border-[#D91E1E]/20 p-5 sm:p-7 rounded-sm transition-all duration-300">
              <div className="w-11 h-11 rounded-sm bg-[#D91E1E]/10 flex items-center justify-center mb-4 sm:mb-5">{s.icon}</div>
              <h3 className="font-display text-lg sm:text-xl font-bold text-white mb-2">{s.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed mb-4 sm:mb-5">{s.desc}</p>
              <ul className="space-y-1.5 sm:space-y-2">
                {s.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-white/55 text-xs">
                    <CheckCircle size={11} className="text-[#D91E1E] shrink-0" />{f}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="py-14 sm:py-20 bg-[#0D1F3C] border-t border-white/5">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-8 sm:mb-12">
            <span className="text-[#D91E1E] text-xs font-semibold tracking-[0.2em] uppercase">Tarifas</span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mt-3">Precio por peso</h2>
            <p className="text-white/45 text-sm sm:text-base mt-3">El costo de envío se calcula según el peso de tu paquete. Sin cuotas ni mensualidades.</p>
          </div>

          <div className="grid grid-cols-3 gap-3 sm:gap-5 mb-8 sm:mb-10">
            {[
              { label: "Tarifa por libra", value: "$5.50", sub: "por libra (lb)", highlight: true },
              { label: "Peso mínimo", value: "1 lb", sub: "mínimo por envío", highlight: false },
              { label: "Casillero", value: "$0", sub: "registro gratis", highlight: false },
            ].map((item) => (
              <div key={item.label} className={`rounded-sm p-4 sm:p-6 text-center border ${item.highlight ? "bg-[#D91E1E]/8 border-[#D91E1E]/25" : "bg-[#0F2040] border-white/5"}`}>
                <div className="text-white/50 text-[10px] sm:text-xs font-semibold tracking-[0.1em] uppercase mb-1 sm:mb-2 leading-tight">{item.label}</div>
                <div className="font-display text-2xl sm:text-4xl md:text-5xl font-bold text-white">{item.value}</div>
                <div className="text-white/40 text-[10px] sm:text-sm mt-1 leading-tight">{item.sub}</div>
              </div>
            ))}
          </div>

          <div className="bg-[#0F2040] border border-white/8 rounded-sm p-5 sm:p-8">
            <div className="flex items-center gap-3 mb-5 sm:mb-6">
              <div className="w-9 h-9 rounded-sm bg-[#D91E1E]/15 flex items-center justify-center shrink-0">
                <Zap size={16} className="text-[#D91E1E]" />
              </div>
              <h3 className="font-display text-lg sm:text-xl font-bold text-white">Calculadora de envío</h3>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 sm:gap-6 items-end">
              <div>
                <label className="text-white/45 text-xs font-semibold tracking-wide uppercase block mb-2">Peso del paquete (libras)</label>
                <div className="relative">
                  <input type="number" min="0.1" step="0.1" placeholder="Ej: 3.5" value={lbs} onChange={(e) => setLbs(e.target.value)}
                    className="w-full bg-[#0A1628] border border-white/10 rounded-sm px-4 py-3.5 text-white text-base placeholder:text-white/20 focus:outline-none focus:border-[#D91E1E]/50 transition-colors pr-10" />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 text-sm font-medium">lb</span>
                </div>
                <p className="text-white/25 text-xs mt-2">1 kg ≈ 2.205 libras</p>
              </div>

              <div className={`bg-[#0A1628] border rounded-sm p-4 sm:p-5 transition-all duration-300 ${lbs && parseFloat(lbs) > 0 ? "border-[#D91E1E]/40" : "border-white/5"}`}>
                {lbs && parseFloat(lbs) > 0 ? (
                  <>
                    <div className="text-white/40 text-xs font-semibold tracking-[0.15em] uppercase mb-1">Costo estimado</div>
                    <div className="font-display text-3xl sm:text-4xl font-bold text-white">${(parseFloat(lbs) * RATE).toFixed(2)}</div>
                    <div className="text-white/40 text-xs mt-2">{parseFloat(lbs).toFixed(1)} lb × $5.50/lb</div>
                    <div className="mt-3 pt-3 border-t border-white/5 text-white/30 text-xs leading-relaxed">* Precio aproximado. El costo final se confirma al recibir el paquete en bodega.</div>
                  </>
                ) : (
                  <div className="text-center py-2 sm:py-3">
                    <div className="text-white/20 text-sm">Ingresa el peso para ver el precio estimado</div>
                  </div>
                )}
              </div>
            </div>

            <div className="mt-5 sm:mt-6 pt-5 sm:pt-6 border-t border-white/5">
              <div className="text-white/30 text-xs font-semibold tracking-wide uppercase mb-3">Ejemplos rápidos</div>
              <div className="flex flex-wrap gap-2">
                {[{ label: "Ropa ligera", lbs: 1 }, { label: "Zapatos", lbs: 2.5 }, { label: "Tablet", lbs: 3 }, { label: "Laptop", lbs: 5 }, { label: 'TV 32"', lbs: 15 }].map((ex) => (
                  <button key={ex.label} onClick={() => setLbs(String(ex.lbs))}
                    className="text-xs border border-white/10 hover:border-[#D91E1E]/40 text-white/45 hover:text-white px-3 py-1.5 rounded-sm transition-all duration-200">
                    {ex.label} — {ex.lbs} lb
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

// ─────────────────────────────────────────────
// QUIÉNES SOMOS PAGE
// ─────────────────────────────────────────────
function QuienesSomosPage() {
  const values = [
    { icon: <Shield size={20} className="text-[#D91E1E]" />, title: "Confianza", desc: "Manejamos tus paquetes como si fueran nuestros." },
    { icon: <Zap size={20} className="text-[#D91E1E]" />, title: "Velocidad", desc: "Procesos optimizados para que esperes lo mínimo." },
    { icon: <Users size={20} className="text-[#D91E1E]" />, title: "Comunidad", desc: "Somos costarricenses ayudando a costarricenses." },
    { icon: <Star size={20} className="text-[#D91E1E]" />, title: "Excelencia", desc: "No nos conformamos con menos que el mejor servicio." },
  ];

  return (
    <div className="min-h-screen pt-24 bg-[#0A1628]">
      <section className="relative py-14 sm:py-20">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0D1F3C] to-[#0A1628]" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <span className="text-[#D91E1E] text-xs font-semibold tracking-[0.2em] uppercase">Quiénes Somos</span>
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white mt-3 mb-3 sm:mb-4">Somos DIBOX Courier</h1>
          <p className="text-white/50 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto">
            Nacidos en Costa Rica con la misión de acortar la distancia entre los mejores productos de USA y las manos de nuestros clientes.
          </p>
        </div>
      </section>

      <section className="pb-14 sm:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid md:grid-cols-2 gap-8 sm:gap-14 items-center">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mb-4 sm:mb-6">Nuestra Historia</h2>
            <p className="text-white/55 leading-relaxed mb-4 text-sm sm:text-base">
              DIBOX Courier nació de una necesidad concreta: hacer que comprar en tiendas de Estados Unidos sea tan fácil como comprar a la vuelta de la esquina.
            </p>
            <p className="text-white/55 leading-relaxed mb-4 text-sm sm:text-base">
              Empezamos con un pequeño equipo y hoy contamos con dos oficinas en Costa Rica — Barva de Heredia y Río Segundo de Alajuela — además de bodega propia en Miami. Más de 12,000 clientes satisfechos confían en nosotros cada mes.
            </p>
            <p className="text-white/55 leading-relaxed text-sm sm:text-base">
              Nuestro compromiso siempre ha sido el mismo: transparencia, rapidez y un servicio que te haga sentir que tienes a alguien de confianza en Estados Unidos.
            </p>
            <div className="grid grid-cols-3 gap-3 sm:gap-4 mt-6 sm:mt-8">
              {[{ v: "+8", l: "Años de experiencia" }, { v: "12K+", l: "Clientes felices" }, { v: "2", l: "Oficinas activas" }].map((item) => (
                <div key={item.l} className="bg-[#0F2040] border border-white/5 p-3 sm:p-4 rounded-sm text-center">
                  <div className="font-display text-xl sm:text-2xl font-bold text-[#D91E1E]">{item.v}</div>
                  <div className="text-white/40 text-xs mt-1 leading-tight">{item.l}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative mt-4 md:mt-0">
            <img src="https://images.unsplash.com/photo-1580674285054-bed31e145f59?w=620&h=520&fit=crop&auto=format" alt="Bodega DIBOX Courier en Miami"
              className="w-full h-64 sm:h-80 md:h-96 object-cover rounded-sm bg-[#0F2040]" style={{ opacity: 0.75 }} />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628]/70 to-transparent rounded-sm" />
            <div className="absolute bottom-4 sm:bottom-5 left-4 sm:left-5 right-4 sm:right-5 bg-[#D91E1E] p-3 sm:p-4 rounded-sm">
              <div className="font-display text-xl sm:text-2xl font-bold text-white">+8 años</div>
              <div className="text-white/70 text-xs mt-0.5">llevando el mundo a Costa Rica</div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-[#0D1F3C] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid sm:grid-cols-2 gap-4 sm:gap-6">
          {[
            { tag: "Misión", text: "Brindar a los costarricenses acceso directo al mercado estadounidense con un servicio de envío seguro, rápido y transparente que supere expectativas en cada paquete." },
            { tag: "Visión", text: "Ser el puente logístico número uno entre Estados Unidos y Costa Rica, expandiendo nuestros servicios a toda Centroamérica con tecnología e innovación continua." },
          ].map((item) => (
            <div key={item.tag} className="bg-[#0F2040] border border-white/5 p-6 sm:p-8 rounded-sm">
              <div className="text-[#D91E1E] text-xs font-bold tracking-[0.2em] uppercase mb-3">{item.tag}</div>
              <p className="text-white text-sm sm:text-base leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-14 sm:py-20 bg-[#0A1628]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-8 sm:mb-12">
            <span className="text-[#D91E1E] text-xs font-semibold tracking-[0.2em] uppercase">Valores</span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mt-3">Lo que nos define</h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {values.map((v, i) => (
              <motion.div key={v.title} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="bg-[#0F2040] border border-white/5 hover:border-[#D91E1E]/20 p-4 sm:p-6 rounded-sm text-center transition-all duration-300">
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-sm bg-[#D91E1E]/10 flex items-center justify-center mx-auto mb-3 sm:mb-4">{v.icon}</div>
                <h3 className="font-display text-base sm:text-lg font-bold text-white mb-1 sm:mb-2">{v.title}</h3>
                <p className="text-white/45 text-xs sm:text-sm leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

// ─────────────────────────────────────────────
// CREA TU CASILLERO PAGE
// ─────────────────────────────────────────────
function CasilleroPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const steps = [
    { num: "1", title: "Regístrate gratis", desc: "Crea tu cuenta con tu nombre y cédula. Sin tarjeta de crédito." },
    { num: "2", title: "Obtén tu dirección", desc: "Al instante recibirás tu dirección personal en Miami, Florida lista para usar." },
    { num: "3", title: "Compra en USA", desc: "Usa esa dirección al hacer checkout en Amazon, Nike, Apple y cualquier tienda." },
    { num: "4", title: "Nosotros lo traemos", desc: "Cuando el paquete llega a nuestra bodega, te avisamos y coordinamos la entrega." },
  ];

  const faqs = [
    { q: "¿Cuánto cuesta crear el casillero?", a: "El registro es completamente gratuito. Solo pagas el flete cuando tienes paquetes que enviar." },
    { q: "¿Cuánto tiempo tarda la entrega?", a: "Generalmente entre 3 a 7 días hábiles desde que el paquete llega a nuestra bodega en Miami." },
    { q: "¿Qué productos no puedo enviar?", a: "Artículos peligrosos, líquidos inflamables, baterías de litio sueltas y artículos prohibidos por Aduana de Costa Rica." },
    { q: "¿Cómo se calcula el costo de envío?", a: "El costo depende del peso y las dimensiones del paquete. Puedes usar nuestra calculadora en el sistema." },
    { q: "¿Puedo recibir varios paquetes?", a: "Sí. Puedes enviar múltiples paquetes por separado. Cada uno se cobra según su peso individual." },
  ];

  return (
    <div className="min-h-screen pt-24 bg-[#0A1628]">
      <section className="relative py-14 sm:py-20 text-center">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0D1F3C] to-[#0A1628]" />
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6">
          <span className="text-[#D91E1E] text-xs font-semibold tracking-[0.2em] uppercase">Tu Casillero</span>
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white mt-3 mb-3 sm:mb-4">
            Crea tu casillero en minutos
          </h1>
          <p className="text-white/50 text-sm sm:text-lg mb-7 sm:mb-10 leading-relaxed">
            Gratis, sin contratos, sin compromisos. Solo necesitas tu información básica y en segundos tendrás tu dirección en Miami, Florida.
          </p>
          <a href="https://registrodibox.sistemaml.net/" target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 sm:gap-3 bg-[#D91E1E] hover:bg-[#B81818] text-white font-bold px-7 sm:px-10 py-4 sm:py-5 rounded-sm text-base sm:text-lg tracking-wide transition-all duration-200 hover:shadow-2xl hover:shadow-[#D91E1E]/30">
            <Box size={18} /> Crear mi Casillero Ahora
          </a>
          <div className="mt-5 flex items-center justify-center gap-2">
            <span className="text-white/40 text-sm">¿Ya tienes casillero?</span>
            <a href="https://clientedibox.sistemaml.net/" target="_blank" rel="noopener noreferrer"
              className="text-white/70 hover:text-white text-sm font-semibold underline underline-offset-2 transition-colors duration-200">
              Inicia sesión aquí
            </a>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10 sm:mb-14">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">¿Cómo funciona?</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5">
            {steps.map((s, i) => (
              <motion.div key={s.num} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="bg-[#0F2040] border border-white/5 p-4 sm:p-6 rounded-sm">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-sm bg-[#D91E1E] flex items-center justify-center text-white font-display font-bold text-base sm:text-lg mb-3 sm:mb-4">{s.num}</div>
                <h3 className="font-display text-sm sm:text-base font-bold text-white mb-1 sm:mb-2">{s.title}</h3>
                <p className="text-white/45 text-xs sm:text-sm leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-10 sm:py-14 bg-[#0D1F3C] border-y border-white/5">
        <div className="max-w-xl mx-auto px-4 sm:px-6 text-center">
          <span className="text-[#D91E1E] text-xs font-semibold tracking-[0.2em] uppercase mb-4 block">Tu dirección en USA</span>
          <div className="bg-[#0F2040] border border-white/8 rounded-sm p-5 sm:p-6 text-left font-mono text-xs sm:text-sm">
            <div className="text-white/40 text-xs mb-2 font-sans uppercase tracking-wider">Ejemplo de casillero</div>
            <div className="text-white leading-loose">
              <span className="text-[#D91E1E]">Tu Nombre</span> — DIBOX #XXXXX<br />
              8285 NW 14th St<br />
              Miami, FL 33126<br />
              United States
            </div>
          </div>
          <p className="text-white/30 text-xs mt-4">Esta dirección la recibirás al registrarte. Úsala en cualquier tienda de USA.</p>
        </div>
      </section>

      <section className="py-14 sm:py-20 bg-[#0A1628]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-8 sm:mb-12">
            <span className="text-[#D91E1E] text-xs font-semibold tracking-[0.2em] uppercase">FAQ</span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mt-3">Preguntas frecuentes</h2>
          </div>
          <div className="space-y-2">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-[#0F2040] border border-white/5 rounded-sm overflow-hidden">
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full px-4 sm:px-6 py-4 flex items-center justify-between text-left gap-3 sm:gap-4">
                  <span className="text-white text-sm font-medium">{faq.q}</span>
                  <ChevronRight size={14} className={`text-[#D91E1E] shrink-0 transition-transform duration-200 ${openFaq === i ? "rotate-90" : ""}`} />
                </button>
                {openFaq === i && (
                  <div className="px-4 sm:px-6 pb-4 sm:pb-5 border-t border-white/5 pt-3 sm:pt-4">
                    <p className="text-white/50 text-sm leading-relaxed">{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-10 sm:py-14 text-center bg-[#0D1F3C] border-t border-white/5">
        <div className="max-w-lg mx-auto px-4 sm:px-6">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-white mb-2 sm:mb-3">¿Tienes más dudas?</h2>
          <p className="text-white/45 text-sm mb-5 sm:mb-6">Escríbenos por WhatsApp, respondemos en minutos.</p>
          <a href="https://wa.me/50672913717" target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-[#D91E1E]/35 hover:border-[#D91E1E] text-white px-6 sm:px-8 py-3 rounded-sm text-sm font-semibold transition-all duration-200">
            Chatear por WhatsApp <ArrowRight size={14} />
          </a>
        </div>
      </section>
    </div>
  );
}

// ─────────────────────────────────────────────
// CONTACTO PAGE
// ─────────────────────────────────────────────
function ContactoPage() {
  const channels = [
    {
      icon: <Phone size={22} className="text-[#D91E1E]" />,
      label: "Teléfono",
      value: "+506 7291-3717",
      action: { href: "tel:+50672913717", text: "Llamar ahora" },
    },
    {
      icon: <svg viewBox="0 0 24 24" className="w-6 h-6 fill-[#D91E1E]"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>,
      label: "WhatsApp",
      value: "+506 7291-3717",
      action: { href: "https://wa.me/50672913717", text: "Abrir WhatsApp" },
    },
  ];

  const offices = [
    { city: "Barva de Heredia", flag: "🇨🇷" },
    { city: "Río Segundo de Alajuela", flag: "🇨🇷" },
    { city: "Miami, FL 33126 (Bodega USA)", flag: "🇺🇸" },
  ];

  return (
    <div className="min-h-screen pt-24 bg-[#0A1628]">
      {/* Header */}
      <section className="relative py-12 sm:py-16 text-center">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0D1F3C] to-[#0A1628]" />
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6">
          <span className="text-[#D91E1E] text-xs font-semibold tracking-[0.2em] uppercase">Contacto</span>
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white mt-3 mb-3 sm:mb-4">
            Estamos aquí para ayudarte
          </h1>
          <p className="text-white/50 text-base sm:text-lg">Contáctanos por el canal que prefieras — respondemos rápido.</p>
        </div>
      </section>

      <section className="pb-16 sm:pb-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-5">

          {/* Contact channels */}
          <div className="grid sm:grid-cols-3 gap-4">
            {channels.map((c) => (
              <div key={c.label} className="bg-[#0F2040] border border-white/5 hover:border-[#D91E1E]/20 p-6 rounded-sm transition-all duration-300 flex flex-col gap-4">
                <div className="w-12 h-12 rounded-sm bg-[#D91E1E]/10 flex items-center justify-center">
                  {c.icon}
                </div>
                <div>
                  <div className="text-white/35 text-xs font-semibold tracking-[0.15em] uppercase mb-1">{c.label}</div>
                  <div className="text-white font-medium text-sm">{c.value}</div>
                </div>
                <a href={c.action.href} target="_blank" rel="noopener noreferrer"
                  className="mt-auto inline-flex items-center gap-2 border border-[#D91E1E]/30 hover:border-[#D91E1E] hover:bg-[#D91E1E]/5 text-white text-xs font-semibold px-4 py-2.5 rounded-sm transition-all duration-200">
                  {c.action.text} <ArrowRight size={12} />
                </a>
              </div>
            ))}
          </div>

          {/* Schedule + offices */}
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="bg-[#0F2040] border border-white/5 p-6 rounded-sm">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-sm bg-[#D91E1E]/10 flex items-center justify-center">
                  <Clock size={18} className="text-[#D91E1E]" />
                </div>
                <h3 className="font-display text-lg font-bold text-white">Horario de atención</h3>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between items-center py-2.5 border-b border-white/5">
                  <span className="text-white/60 text-sm">Atención al cliente</span>
                  <span className="text-white text-sm font-medium">Lun–Vie 8am–5pm</span>
                </div>
                <div className="flex justify-between items-center py-2.5 border-b border-white/5">
                  <span className="text-white/60 text-sm">Entregas a domicilio</span>
                  <span className="text-white text-sm font-medium">Lun–Vie 8am–5pm</span>
                </div>
                <div className="flex justify-between items-center py-2.5">
                  <span className="text-white/60 text-sm">Fines de semana</span>
                  <span className="text-white/35 text-sm">Cerrado</span>
                </div>
              </div>
            </div>

            <div className="bg-[#0F2040] border border-white/5 p-6 rounded-sm">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-sm bg-[#D91E1E]/10 flex items-center justify-center">
                  <MapPin size={18} className="text-[#D91E1E]" />
                </div>
                <h3 className="font-display text-lg font-bold text-white">Nuestras ubicaciones</h3>
              </div>
              <div className="space-y-3">
                {offices.map((o) => (
                  <div key={o.city} className="flex items-center gap-3 py-2.5 border-b border-white/5 last:border-0">
                    <span className="text-lg">{o.flag}</span>
                    <span className="text-white/70 text-sm">{o.city}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Social */}
          <div className="bg-[#0F2040] border border-white/5 p-6 rounded-sm">
            <h3 className="font-display text-lg font-bold text-white mb-5">Síguenos en redes sociales</h3>
            <div className="flex flex-wrap gap-3">
              <a href="https://www.facebook.com/diboxcourier" target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2.5 bg-[#1877F2]/10 hover:bg-[#1877F2]/20 border border-[#1877F2]/20 hover:border-[#1877F2]/50 text-[#1877F2] px-5 py-3 rounded-sm transition-all duration-200">
                <span className="w-4 h-4">{FB_SVG}</span>
                <span className="text-sm font-semibold">Facebook — @diboxcourier</span>
              </a>
              <a href="https://www.instagram.com/diboxcourier" target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2.5 bg-[#E1306C]/10 hover:bg-[#E1306C]/20 border border-[#E1306C]/20 hover:border-[#E1306C]/50 text-[#E1306C] px-5 py-3 rounded-sm transition-all duration-200">
                <span className="w-4 h-4">{IG_SVG}</span>
                <span className="text-sm font-semibold">Instagram — @diboxcourier</span>
              </a>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}

// ─────────────────────────────────────────────
// FOOTER
// ─────────────────────────────────────────────
function Footer({ setPage }: { setPage: (p: Page) => void }) {
  const navItems: { label: string; page: Page }[] = [
    { label: "Inicio", page: "inicio" },
    { label: "Servicios", page: "servicios" },
    { label: "Quiénes Somos", page: "quienes" },
    { label: "Crea tu Casillero", page: "casillero" },
    { label: "Contacto", page: "contacto" },
  ];

  return (
    <footer className="bg-[#060F1D] border-t border-white/5 pt-10 sm:pt-14 pb-7 sm:pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8 sm:gap-10 mb-10 sm:mb-12">
          <div className="sm:col-span-2">
            <ImageWithFallback src={logoSrc} alt="DIBOX Courier" className="h-12 sm:h-14 w-auto object-contain mb-4 sm:mb-5" />
            <p className="text-white/35 text-sm leading-relaxed max-w-xs">
              Tu puente de confianza entre Estados Unidos y Costa Rica. Compra sin límites, recibe sin complicaciones.
            </p>
          </div>
          <div>
            <div className="text-white/25 text-xs font-semibold tracking-[0.2em] uppercase mb-3 sm:mb-4">Navegación</div>
            <ul className="space-y-2 sm:space-y-2.5">
              {navItems.map((item) => (
                <li key={item.page}>
                  <button onClick={() => setPage(item.page)} className="text-white/45 hover:text-white text-sm transition-colors duration-200 text-left">
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className="text-white/25 text-xs font-semibold tracking-[0.2em] uppercase mb-3 sm:mb-4">Contacto</div>
            <ul className="space-y-2 sm:space-y-2.5 text-white/40 text-sm">
              <li>+506 7291-3717</li>
              <li>Barva de Heredia</li>
              <li>Río Segundo de Alajuela</li>
              <li className="pt-2 sm:pt-3">
                <div className="flex flex-wrap gap-2">
                  <a href="https://www.facebook.com/diboxcourier" target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-1.5 bg-[#1877F2]/10 hover:bg-[#1877F2]/20 border border-[#1877F2]/20 hover:border-[#1877F2]/40 text-[#1877F2] px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-sm transition-all duration-200">
                    <span className="w-3.5 h-3.5">{FB_SVG}</span>
                    <span className="text-xs font-semibold">Facebook</span>
                  </a>
                  <a href="https://www.instagram.com/diboxcourier" target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-1.5 bg-[#E1306C]/10 hover:bg-[#E1306C]/20 border border-[#E1306C]/20 hover:border-[#E1306C]/40 text-[#E1306C] px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-sm transition-all duration-200">
                    <span className="w-3.5 h-3.5">{IG_SVG}</span>
                    <span className="text-xs font-semibold">Instagram</span>
                  </a>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-5 sm:pt-6 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-white/20 text-xs">© 2026 DIBOX Courier. Todos los derechos reservados.</p>
          <div className="flex gap-4 sm:gap-6">
            <span className="text-white/20 text-xs hover:text-white/45 cursor-pointer transition-colors">Términos de Uso</span>
            <span className="text-white/20 text-xs hover:text-white/45 cursor-pointer transition-colors">Política de Privacidad</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─────────────────────────────────────────────
// APP ROOT
// ─────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState<Page>("inicio");

  const handleSetPage = (p: Page) => {
    setPage(p);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-[#0A1628]" style={{ fontFamily: "'Inter', sans-serif" }}>
      <Navbar page={page} setPage={handleSetPage} />
      <main>
        {page === "inicio" && <HomePage setPage={handleSetPage} />}
        {page === "servicios" && <ServiciosPage setPage={handleSetPage} />}
        {page === "quienes" && <QuienesSomosPage />}
        {page === "casillero" && <CasilleroPage />}
        {page === "contacto" && <ContactoPage />}
      </main>
      <Footer setPage={handleSetPage} />

      {/* Floating WhatsApp button */}
      <div className="fixed bottom-10 right-3 z-50 group">
        <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-200 translate-x-2 group-hover:translate-x-0 bg-[#0F2040] border border-white/10 text-white text-xs font-semibold px-3 py-2 rounded-sm whitespace-nowrap shadow-lg pointer-events-none hidden sm:block">
          Chatea con nosotros
        </span>
        <a href="https://wa.me/50672913717" target="_blank" rel="noopener noreferrer" aria-label="Chatear por WhatsApp"
          className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#25D366] hover:bg-[#20bc5a] shadow-[0_8px_30px_rgba(37,211,102,0.5)] hover:shadow-[0_8px_40px_rgba(37,211,102,0.7)] transition-all duration-200 hover:scale-110 flex items-center justify-center">
          <svg viewBox="0 0 24 24" className="w-7 h-7 sm:w-9 sm:h-9 fill-white" xmlns="http://www.w3.org/2000/svg">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
          </svg>
        </a>
      </div>
    </div>
  );
}
