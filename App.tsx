import React, { useState, useEffect, useRef } from 'react';
import { 
  MessageCircle, 
  Instagram, 
  ArrowUpRight, 
  CheckCircle2, 
  MapPin, 
  Coffee, 
  Globe2, 
  Users, 
  Sparkles,
  ArrowRight,
  Menu,
  X,
  Play,
  Quote,
  Calendar,
  Clock,
  BookOpen
} from 'lucide-react';
import { Button } from './components/Button';
import { Logo } from './components/Logo';
import { Program, Level, FaqItem, Principle, Testimonial } from './types';

// --- DATA ---
const PROGRAMS: Program[] = [
  {
    id: 'p1',
    title: "Premium Birebir",
    subtitle: "Sadece senin hızın, senin kuralların.",
    features: ["%100 Kişiselleştirilmiş", "Esnek Takvim", "Koçluk Desteği"],
    icon: <Sparkles className="w-5 h-5" />,
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800",
    description: "Klasik kurs mantığını unutun. Sizin öğrenme hızınıza, ilgi alanlarınıza ve hedeflerinize (iş, akademi, seyahat) göre sıfırdan tasarlanan bir yolculuk. Eğitmeniniz sadece bir öğretmen değil, dil koçunuzdur.",
    schedule: "Tamamen Esnek",
    duration: "Kur Başına 3 Ay",
    curriculum: [
      "Kişisel Hedef Analizi ve Yol Haritası",
      "Sektörel Kelime Hazinesi (İş/Akademi)",
      "Birebir Konuşma Pratikleri",
      "7/24 WhatsApp Soru Hattı"
    ],
    priceLabel: "Kişiye Özel Planlama"
  },
  {
    id: 'p2',
    title: "Hibrit Sınıf",
    subtitle: "Hem online hem fiziksel, sınır yok.",
    features: ["Butik Gruplar (Max 6)", "Haftasonu Etkinlikleri", "Dijital Kütüphane"],
    icon: <Globe2 className="w-5 h-5" />,
    image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=800",
    description: "Online eğitimin konforunu, fiziksel buluşmaların sinerjisiyle birleştirdik. Hafta içi akşamları evinizin rahatlığında ders işleyin, hafta sonları İstanbul ofisimizde pratik yapın.",
    schedule: "Pzt-Çar (Online) + Cmt (Ofis)",
    duration: "4 Ay / 96 Saat",
    curriculum: [
      "İnteraktif Online Dilbilgisi",
      "Yüz Yüze 'Role-Play' Atölyeleri",
      "Video ve Podcast Analizleri",
      "Grup Projeleri ve Sunumlar"
    ],
    priceLabel: "Dönemlik Kayıt Avantajı"
  },
  {
    id: 'p3',
    title: "Speaking Club",
    subtitle: "İstanbul sokaklarında pratik.",
    features: ["Native Moderatör", "Cafe Buluşmaları", "Kültür Gezileri"],
    icon: <MessageCircle className="w-5 h-5" />,
    image: "https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&q=80&w=800",
    description: "Kitapları kapattık, sokağa çıktık. Tarihi yarımadada, boğaz kıyısında veya otantik kafelerde; hayatın içinde, korkmadan, hata yaparak öğreniyoruz. Sadece Arapça konuşulur!",
    schedule: "Her Pazar 11:00 - 14:00",
    duration: "Sürekli Katılım",
    curriculum: [
      "Serbest Kürsü ve Tartışma",
      "Müze ve Sergi Gezileri",
      "Türk-Arap Kültür Köprüsü",
      "Oyunlar ve Münazaralar"
    ],
    priceLabel: "Aylık Abonelik"
  },
  {
    id: 'p4',
    title: "Akademik Arapça",
    subtitle: "YDS/YÖKDİL ve İlahiyat Hazırlık.",
    features: ["Sınav Stratejileri", "Metin Analizleri", "Nokta Atışı Gramer"],
    icon: <ArrowUpRight className="w-5 h-5" />,
    image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=800",
    description: "Akademik kariyer hedefleyenler için nokta atışı program. Klasik ve modern metin okumaları, basın dili, çeviri teknikleri ve sınav soru çözüm stratejileri üzerine yoğunlaşmış özel müfredat.",
    schedule: "Salı - Perşembe 19:00",
    duration: "5 Ay / 120 Saat",
    curriculum: [
      "Modern Basın Dili Okumaları",
      "Klasik Metin Çözümlemeleri",
      "YDS/YÖKDİL Soru Tipleri Analizi",
      "İleri Seviye Gramer ve Belagat"
    ],
    priceLabel: "Sınav Garantili"
  }
];

// --- COMPONENTS ---

const Marquee = ({ text, reverse = false }: { text: string, reverse?: boolean }) => (
  <div className="relative flex overflow-hidden py-6 bg-brand-900 text-sand-200 select-none border-y border-brand-800/50">
    <div className={`flex min-w-full shrink-0 gap-8 animate-scroll ${reverse ? 'flex-row-reverse' : ''}`}>
      {[1, 2, 3, 4].map((i) => (
        <React.Fragment key={i}>
          <span className="text-3xl md:text-5xl font-bold font-arabic opacity-40 whitespace-nowrap pl-8">{text}</span>
          <span className="text-3xl md:text-5xl font-light opacity-20">•</span>
        </React.Fragment>
      ))}
    </div>
    <div className={`flex min-w-full shrink-0 gap-8 animate-scroll ${reverse ? 'flex-row-reverse' : ''}`} aria-hidden="true">
      {[1, 2, 3, 4].map((i) => (
        <React.Fragment key={i}>
           <span className="text-3xl md:text-5xl font-bold font-arabic opacity-40 whitespace-nowrap pl-8">{text}</span>
           <span className="text-3xl md:text-5xl font-light opacity-20">•</span>
        </React.Fragment>
      ))}
    </div>
  </div>
);

interface RevealOnScrollProps {
  children: React.ReactNode;
  className?: string;
}

const RevealOnScroll: React.FC<RevealOnScrollProps> = ({ children, className = "" }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.1 });

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`transition-all duration-1000 transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'} ${className}`}>
      {children}
    </div>
  );
};

// --- PROGRAM DETAIL MODAL ---
const ProgramModal = ({ program, isOpen, onClose }: { program: Program | null, isOpen: boolean, onClose: () => void }) => {
  const [mounted, setMounted] = useState(false);
  const [displayProgram, setDisplayProgram] = useState<Program | null>(null);

  // Update display data only when a valid program is provided
  useEffect(() => {
    if (program) {
      setDisplayProgram(program);
    }
  }, [program]);

  useEffect(() => {
    if (isOpen) {
      setMounted(true);
      document.body.style.overflow = 'hidden';
    } else {
      const timer = setTimeout(() => {
        setMounted(false);
      }, 300); // Wait for animation
      document.body.style.overflow = 'unset';
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  if (!mounted && !isOpen) return null;

  // Use the persisted program data for exit animation
  const p = displayProgram;
  if (!p) return null;

  return (
    <div className={`fixed inset-0 z-[10000] flex items-end md:items-center justify-center p-0 md:p-4 transition-all duration-300 ${isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
      {/* Backdrop */}
      <div className="absolute inset-0 bg-brand-950/80 backdrop-blur-sm" onClick={onClose} />
      
      {/* Modal Content */}
      <div 
        className={`
          relative bg-sand-50 w-full max-w-4xl max-h-[90vh] md:rounded-3xl overflow-y-auto overflow-x-hidden
          shadow-2xl transform transition-transform duration-500 ease-out flex flex-col md:flex-row
          ${isOpen ? 'translate-y-0 scale-100' : 'translate-y-full md:translate-y-10 md:scale-95'}
        `}
      >
        <button onClick={onClose} className="absolute top-4 right-4 z-20 p-2 bg-white/50 hover:bg-white rounded-full transition-colors backdrop-blur-md text-brand-900 cursor-pointer">
          <X size={24} />
        </button>

        {/* Image Side */}
        <div className="w-full md:w-2/5 h-64 md:h-auto relative shrink-0 bg-brand-900">
          <img src={p.image} alt={p.title} className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-brand-900/30"></div>
          <div className="absolute bottom-6 left-6 text-white z-10">
             <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md border border-white/20 text-xs font-bold mb-2">
                {p.priceLabel || "Özel Program"}
             </div>
             <h3 className="text-3xl font-bold font-serif">{p.title}</h3>
          </div>
        </div>

        {/* Content Side */}
        <div className="p-8 md:p-12 w-full">
           <div className="mb-8">
             <span className="font-arabic text-3xl text-brand-200 block mb-2 opacity-50 select-none">تفاصيل</span>
             <h2 className="text-2xl font-bold text-brand-900 mb-4">{p.subtitle}</h2>
             <p className="text-brand-600 leading-relaxed text-lg">
               {p.description}
             </p>
           </div>

           <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="p-4 rounded-2xl bg-white border border-brand-100">
                 <div className="flex items-center gap-2 text-brand-400 mb-2">
                    <Clock size={18} /> <span className="text-xs font-bold uppercase tracking-wider">Süre</span>
                 </div>
                 <p className="font-semibold text-brand-900">{p.duration}</p>
              </div>
              <div className="p-4 rounded-2xl bg-white border border-brand-100">
                 <div className="flex items-center gap-2 text-brand-400 mb-2">
                    <Calendar size={18} /> <span className="text-xs font-bold uppercase tracking-wider">Program</span>
                 </div>
                 <p className="font-semibold text-brand-900">{p.schedule}</p>
              </div>
           </div>

           <div className="mb-10">
              <h4 className="flex items-center gap-2 text-lg font-bold text-brand-900 mb-4">
                <BookOpen size={20} className="text-brand-500"/> Müfredat Başlıkları
              </h4>
              <ul className="space-y-3">
                {p.curriculum?.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-brand-700">
                    <CheckCircle2 className="w-5 h-5 text-brand-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
           </div>

           <Button 
             fullWidth 
             onClick={() => window.open('https://wa.me/905550000000', '_blank')}
             className="rounded-xl py-4 text-lg shadow-xl shadow-brand-500/20"
           >
             Hemen Başvur & Detaylı Bilgi Al
           </Button>
        </div>
      </div>
    </div>
  );
};

// --- MAIN APP ---

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [selectedProgram, setSelectedProgram] = useState<Program | null>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const openWhatsApp = () => window.open('https://wa.me/905550000000', '_blank');

  return (
    <div className="min-h-screen bg-sand-50 font-sans text-brand-900 selection:bg-brand-500 selection:text-white">
      
      {/* --- FLOATING NAV --- */}
      <nav className={`fixed top-6 left-0 right-0 z-50 flex justify-center px-4 transition-all duration-300 ${isScrolled ? 'translate-y-0' : 'translate-y-0'}`}>
        <div className={`
          flex items-center justify-between 
          w-full max-w-6xl 
          px-6 py-4 
          rounded-2xl 
          transition-all duration-300
          ${isScrolled ? 'bg-white/70 backdrop-blur-xl shadow-lg border border-white/20' : 'bg-transparent'}
        `}>
          <div onClick={() => window.scrollTo(0,0)} className="cursor-pointer">
            <Logo className="h-8 md:h-10" />
          </div>

          <div className="hidden md:flex items-center gap-8 font-medium text-sm text-brand-800">
            <a href="#programlar" className="hover:text-brand-500 transition-colors">Programlar</a>
            <a href="#metod" className="hover:text-brand-500 transition-colors">Metod</a>
            <a href="#hikayeler" className="hover:text-brand-500 transition-colors">Hikayeler</a>
          </div>

          <div className="flex items-center gap-3">
            <button className="hidden md:flex items-center gap-2 text-sm font-medium hover:text-brand-600 transition-colors">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              Giriş Yap
            </button>
            <Button onClick={openWhatsApp} size="sm" className="rounded-xl shadow-lg shadow-brand-500/20">
              Başvuru Yap
            </Button>
            <button className="md:hidden p-1" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
              {isMobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </nav>

      {/* --- IMMERSIVE HERO --- */}
      <section className="relative min-h-screen flex items-center pt-32 pb-20 overflow-hidden">
        {/* Abstract Backgrounds */}
        <div className="absolute top-0 right-0 w-[50vw] h-[50vw] bg-brand-200/40 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/4 animate-pulse-slow"></div>
        <div className="absolute bottom-0 left-0 w-[60vw] h-[60vw] bg-sand-300/30 rounded-full blur-[100px] translate-y-1/3 -translate-x-1/4 animate-pulse-slow"></div>
        
        {/* Huge Arabic Watermark */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none z-0 opacity-[0.03]">
           <span className="font-arabic text-[40vw] leading-none text-brand-900">لسان</span>
        </div>

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/50 border border-white/60 backdrop-blur-sm mb-8 animate-float">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-500"></span>
              </span>
              <span className="text-xs font-bold tracking-wider text-brand-800 uppercase">2024 Erken Kayıt Dönemi</span>
            </div>

            <h1 className="text-6xl md:text-8xl font-bold tracking-tighter mb-8 text-brand-950 leading-[0.9]">
              Dilin <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 to-brand-400 font-serif italic pr-4">Ruhuna</span> <br/>
              Dokun.
            </h1>

            <p className="text-xl md:text-2xl text-brand-700/80 mb-12 max-w-2xl mx-auto leading-relaxed">
              Ezber bozan metodlar ve yaşayan bir müfredat. Lisana ile Arapça'yı öğrenmeyin, <span className="font-semibold text-brand-900 underline decoration-sand-400 decoration-2 underline-offset-4">keşfedin.</span>
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20">
              <button onClick={openWhatsApp} className="group relative px-8 py-4 bg-brand-900 text-white rounded-2xl font-medium overflow-hidden transition-all hover:scale-105">
                <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-brand-800 to-brand-900 translate-x-full group-hover:translate-x-0 transition-transform duration-500"></div>
                <span className="relative flex items-center gap-3">
                  Tanışma Randevusu Al <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </button>
              <button className="flex items-center gap-3 px-8 py-4 bg-white border border-brand-100 rounded-2xl font-medium text-brand-900 hover:bg-brand-50 transition-colors">
                <Play className="w-4 h-4 fill-current" /> Tanıtım Filmi
              </button>
            </div>

            {/* Floating Hero Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
               {[
                 { label: "Native Eğitmenler", val: "12+" },
                 { label: "Mutlu Mezun", val: "500+" },
                 { label: "Başarı Oranı", val: "%98" },
                 { label: "Özel Materyal", val: "∞" }
               ].map((stat, i) => (
                 <div key={i} className="glass-card p-6 rounded-2xl text-left hover:-translate-y-2 transition-transform duration-500">
                    <h3 className="text-3xl font-bold text-brand-800 mb-1 font-serif">{stat.val}</h3>
                    <p className="text-xs font-bold uppercase tracking-wider text-brand-500">{stat.label}</p>
                 </div>
               ))}
            </div>
          </div>
        </div>
      </section>

      {/* --- INFINITE MARQUEE --- */}
      <Marquee text="ARAPÇA • KÜLTÜR • SANAT • EDEBİYAT • İLETİŞİM" />

      {/* --- BENTO GRID PROGRAMS --- */}
      <section id="programlar" className="py-32 bg-white relative">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16">
            <RevealOnScroll>
              <span className="font-arabic text-4xl text-brand-200 block mb-2">اكتشف</span>
              <h2 className="text-4xl md:text-5xl font-bold text-brand-950">Eğitimini Seç</h2>
            </RevealOnScroll>
            <RevealOnScroll className="delay-200">
               <p className="text-brand-600 max-w-sm mt-4 md:mt-0 text-right md:text-left">
                 Detayları incelemek için kartlara tıklayın. Sizin için en uygun programı birlikte belirleyelim.
               </p>
            </RevealOnScroll>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[400px]">
            {/* Featured Item - Large */}
            <div 
              onClick={(e) => { e.stopPropagation(); setSelectedProgram(PROGRAMS[0]); }}
              className="md:col-span-2 relative group rounded-[2rem] overflow-hidden cursor-pointer bg-brand-900 transition-all active:scale-[0.98]"
            >
              <img src={PROGRAMS[0].image} alt="" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-950/90 via-transparent to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-10 w-full">
                 <div className="flex justify-between items-end">
                   <div>
                     <div className="bg-white/20 backdrop-blur-md text-white px-3 py-1 rounded-full text-xs font-bold inline-block mb-4 border border-white/20">EN POPÜLER</div>
                     <h3 className="text-4xl font-bold text-white mb-2">{PROGRAMS[0].title}</h3>
                     <p className="text-brand-100 max-w-md">{PROGRAMS[0].subtitle}</p>
                   </div>
                   <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center group-hover:rotate-45 transition-transform duration-300">
                      <ArrowUpRight className="w-6 h-6 text-brand-900" />
                   </div>
                 </div>
              </div>
            </div>

            {/* Tall Item */}
            <div 
              onClick={(e) => { e.stopPropagation(); setSelectedProgram(PROGRAMS[2]); }}
              className="md:row-span-1 relative group rounded-[2rem] overflow-hidden bg-brand-900 cursor-pointer transition-all active:scale-[0.98]"
            >
               <img src={PROGRAMS[2].image} alt="" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 grayscale group-hover:grayscale-0" />
               <div className="absolute inset-0 bg-brand-900/40 group-hover:bg-brand-900/20 transition-colors"></div>
               <div className="absolute bottom-0 left-0 p-8">
                  <h3 className="text-2xl font-bold text-white mb-1">{PROGRAMS[2].title}</h3>
                  <p className="text-white/80 text-sm">{PROGRAMS[2].subtitle}</p>
               </div>
            </div>

            {/* Standard Item */}
            <div 
              onClick={(e) => { e.stopPropagation(); setSelectedProgram(PROGRAMS[1]); }}
              className="relative group rounded-[2rem] overflow-hidden bg-sand-200 cursor-pointer transition-all active:scale-[0.98]"
            >
               <div className="absolute top-8 right-8 text-brand-900 opacity-20 group-hover:opacity-100 transition-opacity">
                 <Globe2 className="w-16 h-16" />
               </div>
               <div className="h-full flex flex-col justify-end p-8 bg-gradient-to-br from-sand-100 to-sand-200">
                  <h3 className="text-2xl font-bold text-brand-900 mb-2">{PROGRAMS[1].title}</h3>
                  <p className="text-brand-700 text-sm mb-6">{PROGRAMS[1].subtitle}</p>
                  <ul className="space-y-2">
                    {PROGRAMS[1].features.map((f,i) => (
                      <li key={i} className="flex items-center gap-2 text-xs font-bold text-brand-800 uppercase tracking-wide">
                        <div className="w-1.5 h-1.5 bg-brand-500 rounded-full"></div> {f}
                      </li>
                    ))}
                  </ul>
               </div>
            </div>

             {/* Colored Item */}
             <div 
               onClick={(e) => { e.stopPropagation(); setSelectedProgram(PROGRAMS[3]); }}
               className="md:col-span-2 bg-brand-900 rounded-[2rem] p-10 flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden group cursor-pointer transition-all active:scale-[0.98]"
             >
               <div className="absolute top-0 right-0 w-64 h-64 bg-brand-800 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-brand-700 transition-colors"></div>
               
               <div className="relative z-10 max-w-lg">
                 <h3 className="text-3xl font-bold text-white mb-4">{PROGRAMS[3].title}</h3>
                 <p className="text-brand-200 mb-6">{PROGRAMS[3].subtitle} - Başarı garantili sınav hazırlık süreci.</p>
                 <Button onClick={(e) => { e.stopPropagation(); setSelectedProgram(PROGRAMS[3]); }} variant="secondary" className="bg-sand-400 text-brand-950 border-none hover:bg-sand-300">
                    Müfredatı İncele
                 </Button>
               </div>
               <div className="relative z-10 w-full md:w-auto h-32 md:h-full flex items-center justify-center">
                  <span className="font-arabic text-8xl text-brand-800 group-hover:text-brand-700 transition-colors select-none">اقرأ</span>
               </div>
             </div>
          </div>
        </div>
      </section>

      {/* --- METHODOLOGY (Sticky Scroll Concept) --- */}
      <section id="metod" className="py-32 bg-sand-50 overflow-hidden">
         <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-3xl mx-auto text-center mb-24">
               <h2 className="text-4xl md:text-6xl font-bold text-brand-900 mb-6">Öğrenme Sanatı</h2>
               <p className="text-xl text-brand-600">Lisana'da dersler klasik sınıf düzeninden uzaktır. Biz dili bir ders olarak değil, bir iletişim aracı olarak görürüz.</p>
            </div>

            <div className="grid md:grid-cols-2 gap-20 items-center">
               <div className="space-y-12">
                  {[
                    { title: "Sokakla Entegre", desc: "Sınıftan çıkıyoruz. Kapalıçarşı'da pazarlık yapıyor, Üsküdar'da çay içiyoruz. Hayatın içinde öğrenim.", icon: <MapPin/> },
                    { title: "Korkusuz Konuşma", desc: "Hata yapmak serbest. Gramer polisliği yok. Önemli olan derdini anlatmak, iletişim kurmak.", icon: <MessageCircle/> },
                    { title: "Kültürel Derinlik", desc: "Sadece dili değil; müziği, yemeği, tarihi ve edebiyatı da öğreniyorsunuz.", icon: <Coffee/> }
                  ].map((item, idx) => (
                    <RevealOnScroll key={idx} className={`delay-${idx * 100}`}>
                      <div className="flex gap-6 group">
                        <div className="w-16 h-16 rounded-2xl bg-white border border-brand-100 flex items-center justify-center text-brand-600 shadow-sm group-hover:bg-brand-500 group-hover:text-white transition-all duration-300 shrink-0">
                           {item.icon}
                        </div>
                        <div>
                           <h3 className="text-2xl font-bold text-brand-900 mb-2">{item.title}</h3>
                           <p className="text-brand-600 leading-relaxed">{item.desc}</p>
                        </div>
                      </div>
                    </RevealOnScroll>
                  ))}
               </div>
               
               <div className="relative">
                  <div className="absolute inset-0 bg-brand-500 rounded-[3rem] rotate-6 opacity-10 blur-2xl"></div>
                  <img src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=800" alt="Learning" className="relative rounded-[3rem] shadow-2xl z-10 rotate-2 hover:rotate-0 transition-transform duration-700" />
                  
                  {/* Floating decoration */}
                  <div className="absolute -bottom-10 -left-10 bg-white p-6 rounded-2xl shadow-xl z-20 max-w-xs animate-float-delayed">
                     <p className="font-arabic text-2xl text-center text-brand-800 mb-2">العلم نور</p>
                     <p className="text-xs text-center text-gray-400 uppercase tracking-widest">İlim Işıktır</p>
                  </div>
               </div>
            </div>
         </div>
      </section>

      {/* --- BIG CTA --- */}
      <section className="py-32 bg-brand-950 text-white relative overflow-hidden flex items-center justify-center min-h-[60vh]">
         <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10"></div>
         <div className="absolute inset-0 bg-gradient-to-t from-brand-950 via-transparent to-brand-950 z-10"></div>
         
         <div className="container mx-auto px-4 md:px-6 relative z-20 text-center">
            <RevealOnScroll>
              <h2 className="text-5xl md:text-8xl font-bold mb-8 tracking-tighter">
                Sınırlarını <br/> 
                <span className="text-sand-400 font-serif italic">Genişlet.</span>
              </h2>
            </RevealOnScroll>
            
            <RevealOnScroll className="delay-100">
              <p className="text-xl text-brand-200 max-w-2xl mx-auto mb-12">
                Yeni bir dil, yeni bir ruh demektir. Lisana ailesine katıl, dünyan değişsin.
              </p>
            </RevealOnScroll>

            <RevealOnScroll className="delay-200">
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                 <button onClick={openWhatsApp} className="px-10 py-5 bg-sand-500 hover:bg-sand-400 text-brand-950 font-bold rounded-full transition-all hover:scale-105 shadow-[0_0_40px_-10px_rgba(197,136,70,0.5)]">
                    Kayıt Oluştur
                 </button>
                 <button className="px-10 py-5 bg-transparent border border-brand-700 hover:bg-brand-900 text-white rounded-full transition-all">
                    Bizi Arayın
                 </button>
              </div>
            </RevealOnScroll>
         </div>

         {/* Abstract glow */}
         <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-1/2 bg-brand-500/20 blur-[150px] pointer-events-none"></div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="bg-brand-950 text-brand-400 py-20 border-t border-brand-900/50 text-sm">
        <div className="container mx-auto px-4 md:px-6 flex flex-col md:flex-row justify-between items-center gap-8">
           <div className="flex items-center gap-4">
              <Logo light className="h-8 opacity-50 grayscale hover:grayscale-0 transition-all duration-500" />
           </div>
           
           <div className="flex gap-8">
              <a href="#" className="hover:text-sand-400 transition-colors">Programlar</a>
              <a href="#" className="hover:text-sand-400 transition-colors">Hakkımızda</a>
              <a href="#" className="hover:text-sand-400 transition-colors">SSS</a>
              <a href="#" className="hover:text-sand-400 transition-colors">İletişim</a>
           </div>

           <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full border border-brand-800 flex items-center justify-center hover:bg-sand-500 hover:text-brand-950 hover:border-sand-500 transition-all cursor-pointer">
                 <Instagram className="w-4 h-4" />
              </div>
              <div className="w-10 h-10 rounded-full border border-brand-800 flex items-center justify-center hover:bg-sand-500 hover:text-brand-950 hover:border-sand-500 transition-all cursor-pointer">
                 <MessageCircle className="w-4 h-4" />
              </div>
           </div>
        </div>
        <div className="container mx-auto px-4 mt-12 text-center opacity-30 text-xs">
           © 2024 Lisana Akademi. İstanbul, Türkiye.
        </div>
      </footer>
      
      {/* Program Modal Instance */}
      <ProgramModal 
        isOpen={!!selectedProgram} 
        onClose={() => setSelectedProgram(null)} 
        program={selectedProgram} 
      />
    </div>
  );
}