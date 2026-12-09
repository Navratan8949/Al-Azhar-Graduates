"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useSelector } from "react-redux";
import {
  ArrowRight,
  Heart,
  Users,
  ShieldCheck,
  ChevronRight,
  ChevronLeft,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/context/LanguageContext";

const localizedSlidesByLang = {
  ar: [
    {
      image: "/al-azhar-cairo.jpg",
      title: "الوسطية",
      highlight: "منهجنا",
      desc: "المنظمة العالمية لخريجي الأزهر – فرع الهند مؤسسة علمية وفكرية تجمع خريجي الأزهر الشريف في الهند وتنشر رسالة الوسطية والاعتدال.",
    },
    {
      image: "/logo.png",
      title: "الوحدة",
      highlight: "قوتنا",
      desc: "بناء شبكة وطنية متماسكة لخريجي الأزهر الشريف في الهند تسهم في نشر المعرفة وتعزيز السلام والتفاهم الإنساني.",
    },
    {
      image: "/al-azhar-cairo.jpg",
      title: "العلم",
      highlight: "هويتنا",
      desc: "دعم تعليم اللغة العربية والعلوم الإسلامية وتنظيم البرامج الفكرية والدورات العلمية بمشاركة كبار علماء الأزهر.",
    },
    {
      image: "/logo.png",
      title: "خدمة الإنسانية",
      highlight: "رسالتنا",
      desc: "إبراز تعاليم الإسلام السمحة وقيمه الإنسانية للمجتمع وخدمة المجتمع من خلال العلم والحوار والعمل البناء.",
    },
  ],
  ur: [
    {
      image: "/al-azhar-cairo.jpg",
      title: "اعتدال",
      highlight: "ہمارا منہج",
      desc: "عالمی رابطہ برائے فضلاء ازہر – انڈیا، ہندوستان بھر میں جامعہ ازہر شریف کے فضلاء کو ایک پلیٹ فارم پر جمع کرنے والا ایک علمی و فکری ادارہ ہے۔",
    },
    {
      image: "/logo.png",
      title: "اتحاد",
      highlight: "ہماری قوت",
      desc: "ہندوستان بھر میں فضلاء ازہر کا ایک مضبوط اور متحد قومی نیٹ ورک قائم کرنا جو علم، امن اور انسانی ترقی کے فروغ میں مؤثر کردار ادا کرے۔",
    },
    {
      image: "/al-azhar-cairo.jpg",
      title: "علم",
      highlight: "ہماری شناخت",
      desc: "عربی زبان اور اسلامی علوم کی ترویج اور فکری و تعلیمی پروگراموں اور تربیتی ورکشاپس کا انعقاد۔",
    },
    {
      image: "/logo.png",
      title: "خدمتِ انسانیت",
      highlight: "ہمارا مشن",
      desc: "اسلام کے آفاقی اور انسانی اقدار کو عام کرنا اور تعمیری جدوجہد کے ذریعے معاشرے کی بلا تفریق خدمت کرنا۔",
    },
  ],
  hi: [
    {
      image: "/al-azhar-cairo.jpg",
      title: "संयम एवं",
      highlight: "सद्भाव",
      desc: "अल-अज़हर शरीफ़ के शैक्षिक, बौद्धिक और मानवीय संदेश को भारत में प्रसारित करने वाली प्रतिष्ठित संस्था।",
    },
    {
      image: "/logo.png",
      title: "एकता हमारी",
      highlight: "शक्ति",
      desc: "भारतीय अज़हरी विद्वानों, शिक्षाविदों और समाज के बीच शैक्षिक एवं सांस्कृतिक संबंधों को सुदृढ़ करना।",
    },
    {
      image: "/al-azhar-cairo.jpg",
      title: "ज्ञान हमारी",
      highlight: "पहचान",
      desc: "गुणवत्तापूर्ण प्रशिक्षण, अरबी भाषा कार्यशालाओं और शैक्षिक अवसरों का राष्ट्रव्यापी विस्तार।",
    },
    {
      image: "/logo.png",
      title: "मानवता की सेवा",
      highlight: "हमारा संकल्प",
      desc: "ज्ञान, संवाद और सह-अस्तित्व के माध्यम से समाज में शांति और सकारात्मक मानवीय मूल्यों को बढ़ावा देना।",
    },
  ],
  en: [
    {
      image: "/al-azhar-cairo.jpg",
      title: "Moderation is our",
      highlight: "Method.",
      desc: "The World Association for Al-Azhar Graduates promotes awareness of Al-Azhar's global scholarly and civilizational contribution.",
    },
    {
      image: "/logo.png",
      title: "Unity is our",
      highlight: "Strength.",
      desc: "Connecting Al-Azhar graduates across India through a strong national network to encourage academic cooperation and intellectual exchange.",
    },
    {
      image: "/al-azhar-cairo.jpg",
      title: "Knowledge is our",
      highlight: "Identity.",
      desc: "Supporting Arabic language, Islamic studies, and organizing educational, intellectual and training programs.",
    },
    {
      image: "/logo.png",
      title: "Service is our",
      highlight: "Mission.",
      desc: "Presenting the authentic and humane teachings of Islam to wider society and engaging youth through constructive initiatives.",
    },
  ],
};

export function Hero() {
  const { t, isRTL, language } = useLanguage();
  const [currentSlide, setCurrentSlide] = useState(0);
  const { data: siteContent } = useSelector((state) => state.siteContent);

  const defaultSlides = localizedSlidesByLang[language] || localizedSlidesByLang.en;
  let slides = defaultSlides;
  if (siteContent?.home_hero?.content) {
    try {
      const parsed = JSON.parse(siteContent.home_hero.content);
      if (Array.isArray(parsed) && parsed.length > 0) {
        slides =
          language === "en"
            ? parsed
            : parsed.map((item, idx) => ({
                ...item,
                title: defaultSlides[idx % defaultSlides.length]?.title || item.title,
                highlight:
                  defaultSlides[idx % defaultSlides.length]?.highlight ||
                  item.highlight,
                desc: defaultSlides[idx % defaultSlides.length]?.desc || item.desc,
                image:
                  item.image ||
                  defaultSlides[idx % defaultSlides.length]?.image,
              }));
      }
    } catch (e) {
      slides = defaultSlides;
    }
  }

  let stats = [
    { value: "25+", label: t("impact.arabic_courses", "Arabic Courses"), icon: Users },
    { value: "100+", label: t("impact.gatherings", "Academic Gatherings"), icon: ShieldCheck },
    { value: "10+", label: t("impact.welfare", "Welfare Support"), icon: Heart },
  ];
  if (siteContent?.impact_stats?.content && language === "en") {
    try {
      const parsedStats = JSON.parse(siteContent.impact_stats.content);
      if (Array.isArray(parsedStats) && parsedStats.length > 0) {
        stats = parsedStats.map((s) => ({
          value: s.value,
          label: s.label,
          icon:
            s.icon === "Users"
              ? Users
              : s.icon === "ShieldCheck"
                ? ShieldCheck
                : Heart,
        }));
      }
    } catch (e) {}
  }

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 7000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () =>
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));

  const activeImage = slides[currentSlide]?.image || defaultSlides[0].image;
  const isLogoSlide = activeImage === "/logo.png";

  return (
    <section className="relative flex min-h-[600px] md:min-h-0 md:aspect-[16/9] w-full items-center overflow-hidden bg-[#01140e]">
      {/* Full Bleed Background Slider matched to 16:9 aspect ratio */}
      <AnimatePresence initial={false}>
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          className="absolute inset-0 z-0"
        >
          <Image
            src={activeImage}
            alt={slides[currentSlide]?.title || "Hero slide"}
            fill
            priority={currentSlide === 0}
            fetchPriority={currentSlide === 0 ? "high" : "low"}
            className={
              isLogoSlide
                ? "object-contain p-10 md:p-16 md:object-right"
                : "object-cover object-center"
            }
            sizes="100vw"
          />
          {/* Premium Gradient Overlay: Very dark on left for text, fading to right */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#011c13] via-[#011c13]/75 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#011c13] via-transparent to-[#011c13]/40" />
        </motion.div>
      </AnimatePresence>

      {/* Decorative Islamic Pattern Overlay (very subtle) */}
      <div
        className="absolute inset-0 z-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23d4af37' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 lg:px-12 grid lg:grid-cols-12 gap-8 pt-20 pb-40">
        {/* Left Aligned Content */}
        <div className="lg:col-span-7 xl:col-span-6 flex flex-col items-start text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-accent backdrop-blur-md mb-8">
              <span className="relative flex size-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75"></span>
                <span className="relative inline-flex size-2 rounded-full bg-accent"></span>
              </span>
              {isRTL ? "تأسست ۲۰۱۰ · نيودلهي" : "Est. 2010 · New Delhi"}
            </div>
          </motion.div>

          <AnimatePresence mode="wait">
            <motion.div
              key={`text-${currentSlide}-${language}`}
              initial={{ opacity: 0, x: isRTL ? 30 : -30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: isRTL ? -30 : 30 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="flex flex-col items-start w-full"
            >
              <h1
                className="font-serif font-bold leading-[1.1] tracking-tight text-4xl sm:text-6xl lg:text-7xl xl:text-[5.25rem] text-white drop-shadow-2xl"
                style={{ fontFamily: isRTL ? "inherit" : "var(--font-cinzel), serif" }}
              >
                {slides[currentSlide]?.title} <br />
                <span className="text-accent italic font-normal tracking-normal pr-4">
                  {slides[currentSlide]?.highlight}
                </span>
              </h1>

              <p className="mt-8 text-lg sm:text-xl leading-relaxed text-white/80 max-w-lg font-medium drop-shadow-md">
                {slides[currentSlide]?.desc}
              </p>
            </motion.div>
          </AnimatePresence>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-12 flex flex-wrap gap-5"
          >
            <Button
              asChild
              size="lg"
              className="h-14 rounded-full bg-accent px-8 text-base font-bold text-[#011c13] shadow-[0_0_25px_rgba(212,175,55,0.3)] transition-all hover:-translate-y-1 hover:bg-[#ebd074] hover:shadow-[0_0_35px_rgba(212,175,55,0.5)] border-0"
            >
              <Link href="/membership">
                <Users className="mr-2 size-5 rtl-flip" />
                {t("nav.apply_member", "Become a Member")}
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-14 rounded-full border-white/20 bg-white/5 backdrop-blur-md px-8 text-base font-semibold text-white transition-all hover:-translate-y-1 hover:bg-white/10 hover:border-white/40"
            >
              <Link href="/projects">
                {t("activities.title", "Explore Programs")}
                <ArrowRight className="ml-2 size-5 rtl-flip" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Floating Glassmorphism Stats Bar at the bottom */}
      <div className="absolute bottom-0 left-0 w-full z-20 border-t border-white/10 bg-[#011c13]/60 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1440px] flex-col md:flex-row items-center justify-between gap-6 px-6 lg:px-12 py-6">
          <div className="flex flex-wrap justify-center md:justify-start gap-8 lg:gap-16">
            {stats.map((stat, idx) => (
              <div key={idx} className="flex items-center gap-4 group">
                <div className="flex size-12 items-center justify-center rounded-full bg-white/5 border border-white/10 transition-transform group-hover:scale-110 group-hover:border-accent/50 group-hover:bg-accent/10">
                  <stat.icon className="size-5 text-accent" />
                </div>
                <div className="text-left">
                  <p
                    className="font-bold text-2xl text-white font-serif tracking-wide"
                    style={{ fontFamily: "var(--font-cinzel), serif" }}
                  >
                    {stat.value}
                  </p>
                  <p className="text-[11px] text-white/60 uppercase tracking-widest font-bold">
                    {stat.label?.toLowerCase().includes("arabic")
                      ? t("impact.arabic_courses", stat.label)
                      : stat.label?.toLowerCase().includes("academic") || stat.label?.toLowerCase().includes("seminar")
                      ? t("impact.gatherings", stat.label)
                      : stat.label?.toLowerCase().includes("welfare") || stat.label?.toLowerCase().includes("support")
                      ? t("impact.welfare", stat.label)
                      : stat.label}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Slider Navigation Controls */}
          <div className="flex items-center gap-4">
            <button
              onClick={prevSlide}
              className="flex size-12 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white transition-all hover:bg-accent hover:text-[#011c13] hover:border-accent"
              aria-label="Previous slide"
            >
              <ChevronLeft className="size-5" />
            </button>
            <div className="flex gap-2">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`h-1.5 rounded-full transition-all duration-500 ${
                    currentSlide === index
                      ? "w-8 bg-accent"
                      : "w-2 bg-white/30 hover:bg-white/60"
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
            <button
              onClick={nextSlide}
              className="flex size-12 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white transition-all hover:bg-accent hover:text-[#011c13] hover:border-accent"
              aria-label="Next slide"
            >
              <ChevronRight className="size-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
