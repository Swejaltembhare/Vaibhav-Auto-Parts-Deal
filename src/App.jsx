import { useState, useEffect, useRef } from "react";
import {
  animate,
  motion,
  AnimatePresence,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "framer-motion";
import emailjs from "@emailjs/browser";
import {
  Phone,
  MapPin,
  Clock,
  Mail,
  Wrench,
  ShieldCheck,
  Award,
  ThumbsUp,
  BadgeIndianRupee,
  Repeat,
  Menu,
  X,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Sun,
  Moon,
  Bike,
  Cog,
  Settings,
  Zap,
  Star,
  Users,
  Send,
  Info,
  Store,
  Check,
} from "lucide-react";
import { HINDI_TRANSLATIONS } from "./translations";

// Real WhatsApp SVG Icon
const WhatsAppIcon = ({ className = "w-5 h-5" }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12.031 2.012c-5.518 0-9.998 4.48-9.998 9.998 0 1.763.461 3.485 1.336 5.002L2 22l5.129-1.345a9.954 9.954 0 004.902 1.281h.004c5.517 0 9.997-4.48 9.997-9.998 0-2.671-1.04-5.182-2.929-7.071a9.927 9.927 0 00-7.072-2.855zm0 18.257h-.003a8.294 8.294 0 01-4.228-1.158l-.303-.18-3.142.824.838-3.063-.197-.314a8.291 8.291 0 01-1.273-4.368c0-4.585 3.73-8.315 8.316-8.315 2.22 0 4.308.865 5.878 2.435a8.262 8.262 0 012.434 5.881c0 4.586-3.73 8.315-8.317 8.315zm4.56-6.228c-.25-.125-1.478-.729-1.707-.813-.229-.083-.396-.125-.563.125-.167.25-.646.813-.792.98-.146.167-.292.188-.542.063-.25-.125-1.055-.389-2.01-1.24-.743-.662-1.245-1.481-1.391-1.731-.146-.25-.016-.385.109-.51.112-.112.25-.292.375-.438.125-.146.167-.25.25-.417.083-.167.042-.313-.021-.438-.063-.125-.563-1.355-.771-1.855-.203-.488-.409-.422-.563-.43-.146-.007-.313-.009-.479-.009-.167 0-.438.063-.667.313-.229.25-.875.855-.875 2.084 0 1.229.896 2.417 1.021 2.584.125.167 1.763 2.692 4.271 3.775.597.258 1.063.412 1.426.527.599.19 1.145.163 1.576.099.481-.072 1.478-.604 1.687-1.188.208-.583.208-1.084.146-1.188-.063-.104-.229-.167-.479-.292z" />
  </svg>
);

const SERVICES = [
  { icon: Cog, title: "All Bike Spare Parts", desc: "Genuine OEM & high-durability engine, brake, clutch, and body spare parts for all major two-wheelers.", tag: "Genuine Parts" },
  { icon: Zap, title: "Two-Wheeler Accessories", desc: "Helmets, LED lights, seat covers, crash guards, mirrors, and stylish riding essentials.", tag: "Top Quality" },
  { icon: Wrench, title: "Bike Repair & Maintenance", desc: "Complete servicing, oil changes, tuning, and quick diagnostics by experienced mechanics.", tag: "Expert Care" },
  { icon: Bike, title: "Second-Hand Bike Buying & Selling", desc: "Verified pre-owned motorcycles and scooters with clean documentation and fair market pricing.", tag: "Best Deals" },
  { icon: Settings, title: "Bike Parts & Accessories", desc: "All-in-one counter for daily wear-and-tear consumables, tyres, batteries, and lubricants.", tag: "Ready Stock" },
  { icon: Repeat, title: "Bike Deals & Exchange", desc: "Upgrade your ride easily! Exchange your old bike for a better model with instant valuation.", tag: "Easy Exchange" },
];

const SPECIALITIES = [
  { icon: ShieldCheck, title: "Genuine Quality Parts", desc: "100% reliable spare parts for long engine life and safety." },
  { icon: BadgeIndianRupee, title: "Affordable Prices", desc: "Fair & transparent pricing with special customer discounts." },
  { icon: Repeat, title: "Second-Hand Bike Deals", desc: "Best buy, sell, and exchange value in Amgaon since 2002." },
  { icon: ThumbsUp, title: "Customer Satisfaction", desc: "20+ years of trusted service and honest advice." },
];

const GALLERY = [
  { src: "/image1.png", caption: "Shop Front — Amgaon–Gondia Road" },
  { src: "/image2.png", caption: "Bike Display Area — Ready Stock" },
  { src: "/image3.png", caption: "Spare Parts & Accessories Counter" },
  { src: "/image4.png", caption: "Second-Hand Bikes Showcase" },
  { src: "/image5.png", caption: "Shop Interior View" },
  { src: "/image6.png", caption: "Two-Wheeler Service Area" },
  { src: "/image7.png", caption: "Genuine OEM Spare Parts" },
  { src: "/image8.png", caption: "Customer Counter & Billing" },
  { src: "/image9.png", caption: "Bike Collection in Stock" },
];

const STATS = [
  { icon: Award, value: 20, suffix: "+", label: "Years Experience" },
  { icon: Users, value: 50000, suffix: "+", label: "Happy Customers" },
  { icon: Bike, value: 600, suffix: "+", label: "Bikes in Stock" },
  { icon: Star, value: 4.8, suffix: "★", decimals: 1, label: "Google Rating" },
];

function AnimatedNumber({ value, suffix, decimals = 0 }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.6 });
  const count = useMotionValue(0);
  const displayValue = useTransform(
    count,
    (current) => `${current.toFixed(decimals)}${suffix}`,
  );
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!isInView) return undefined;
    if (shouldReduceMotion) {
      count.set(value);
      return undefined;
    }

    const controls = animate(count, value, { duration: 1.6, ease: "easeOut" });
    return () => controls.stop();
  }, [count, isInView, shouldReduceMotion, value]);

  return <motion.span ref={ref}>{displayValue}</motion.span>;
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [language, setLanguage] = useState("en");
  const [formStatus, setFormStatus] = useState("");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [galleryStep, setGalleryStep] = useState(180);
  const [compactGallery, setCompactGallery] = useState(false);
  const formRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const t = (text) => (language === "hi" ? HINDI_TRANSLATIONS[text] ?? text : text);

  useEffect(() => {
    const updateGalleryLayout = () => {
      setGalleryStep(Math.min(195, Math.max(100, window.innerWidth * 0.18)));
      setCompactGallery(window.innerWidth < 640);
    };
    updateGalleryLayout();
    window.addEventListener("resize", updateGalleryLayout);
    return () => window.removeEventListener("resize", updateGalleryLayout);
  }, []);

  useEffect(() => {
    if (darkMode) document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
  }, [darkMode]);

  useEffect(() => {
    document.documentElement.lang = language;
    document.title =
      language === "hi"
        ? HINDI_TRANSLATIONS["Vaibhav Auto Parts & Deal | Amgaon"]
        : "Vaibhav Auto Parts & Deal | Amgaon";
  }, [language]);

  useEffect(() => {
    const updateProgress = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0);
    };
    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  const whatsappMessage = t(
    "Hello Vaibhav Auto Parts & Deal, I would like to ask about bike parts or a pre-owned bike.",
  );
  const whatsappLink = `https://wa.me/918177895116?text=${encodeURIComponent(whatsappMessage)}`;
  const mapLink = "https://maps.app.goo.gl/kvsdicqDPZdyUVUR7?g_st=iw";

  const handleEmailSubmit = async (e) => {
    e.preventDefault();

    const SERVICE_ID = (import.meta.env.VITE_EMAILJS_SERVICE_ID || "service_339k2qk").trim();
    const TEMPLATE_ID = (import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "template_6g5tk7s").trim();
    const PUBLIC_KEY = (import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "_QRdAB9Xv_uHwVsUU").trim();

    if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
      console.error("EmailJS configuration missing", {
        SERVICE_ID: Boolean(SERVICE_ID),
        TEMPLATE_ID: Boolean(TEMPLATE_ID),
        PUBLIC_KEY: Boolean(PUBLIC_KEY),
      });
      setFormStatus("error");
      return;
    }

    setFormStatus("sending");

    try {
      await emailjs.sendForm(
        SERVICE_ID,
        TEMPLATE_ID,
        formRef.current,
        { publicKey: PUBLIC_KEY },
      );

      setFormStatus("success");
      formRef.current.reset();
    } catch (error) {
  console.error("EmailJS sending failed:", {
    status: error?.status,
    text: error?.text,
    serviceIdUsed: SERVICE_ID,
  });

  setFormStatus("error");
}

    setTimeout(() => setFormStatus(""), 5000);
  };

  return (
    <div className="site-shell min-h-screen bg-orange-50/40 dark:bg-[#0b0d12] text-slate-900 dark:text-slate-100 overflow-x-clip transition-colors duration-300">
      <motion.div
        className="scroll-progress"
        style={{ scaleX: scrollProgress / 100 }}
        aria-hidden="true"
      />
      {/* ===== HEADER ===== */}
      <header className="site-header fixed top-0 inset-x-0 z-50 bg-white/90 dark:bg-[#0b0d12]/90 backdrop-blur-xl border-b border-orange-100 dark:border-white/[0.08] transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-20 flex items-center justify-between">
          <a href="#home" className="flex items-center gap-3 group">
            <div className="relative w-10 h-10 md:w-12 md:h-12 shrink-0">
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-orange-500 to-amber-600 p-[2px] shadow-lg shadow-orange-500/25 group-hover:scale-105 transition-transform">
                <div className="w-full h-full rounded-full bg-slate-950 overflow-hidden flex items-center justify-center">
                  <img
                    src="/logo.png"
                    alt={t("Vaibhav Auto Parts & Deal Logo")}
                    className="w-[135%] h-[135%] object-contain scale-110"
                  />
                </div>
              </div>
            </div>
            <div>
              <span className="block text-sm sm:text-base md:text-lg font-bold tracking-tight text-slate-900 dark:text-white leading-none">
                Vaibhav Auto <span className="text-orange-500">Parts & Deal</span>
              </span>
              <span className="block text-[10px] sm:text-xs text-slate-500 dark:text-slate-400 tracking-wider uppercase mt-1">
                {t("Since 2002 • Amgaon")}
              </span>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-4 lg:gap-5 text-sm font-medium text-slate-700 dark:text-slate-300">
            <a href="#home" className="hover:text-orange-500 transition-colors">{t("Home")}</a>
            <a href="#about" className="hover:text-orange-500 transition-colors">{t("About")}</a>
            <a href="#services" className="hover:text-orange-500 transition-colors">{t("Services")}</a>
            <a href="#gallery" className="hover:text-orange-500 transition-colors">{t("Gallery")}</a>
            <a href="#why-us" className="hover:text-orange-500 transition-colors">{t("Why Us")}</a>
            <a href="#contact" className="hover:text-orange-500 transition-colors">{t("Contact")}</a>
            <select
              value={language}
              onChange={(event) => setLanguage(event.target.value)}
              aria-label={t("Select language")}
              className="language-select h-9 rounded-lg border border-orange-200 dark:border-white/10 bg-white/80 dark:bg-slate-900 px-2 text-xs font-semibold text-slate-700 dark:text-slate-200 focus:outline-none"
            >
              <option value="en">English</option>
              <option value="hi">हिन्दी</option>
            </select>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-lg bg-orange-100 dark:bg-slate-800 hover:bg-orange-200 dark:hover:bg-slate-700 text-orange-600 dark:text-slate-200 transition-colors"
              aria-label={t("Toggle Theme")}
            >
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <a
              href="tel:+918177895116"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-orange-500 hover:bg-orange-600 text-white font-semibold transition-all hover:shadow-lg hover:shadow-orange-500/25 active:scale-95"
            >
              <Phone className="w-4 h-4" /> {t("Call Now")}
            </a>
          </nav>

          <div className="md:hidden flex items-center gap-2">
            <select
              value={language}
              onChange={(event) => setLanguage(event.target.value)}
              aria-label={t("Select language")}
              className="language-select h-9 w-[58px] rounded-lg border border-orange-200 dark:border-white/10 bg-white/80 dark:bg-slate-900 px-1 text-xs font-semibold text-slate-700 dark:text-slate-200 focus:outline-none"
            >
              <option value="en">EN</option>
              <option value="hi">हि</option>
            </select>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-lg bg-orange-100 dark:bg-slate-800 text-orange-600 dark:text-slate-200"
              aria-label={t("Toggle Theme")}
            >
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="p-2 rounded-lg text-slate-700 dark:text-slate-300 hover:bg-orange-100 dark:hover:bg-slate-800 transition-colors"
              aria-label={t("Toggle Menu")}
            >
              {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0, y: -8 }}
              animate={{ opacity: 1, height: "auto", y: 0 }}
              exit={{ opacity: 0, height: 0, y: -8 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="mobile-menu md:hidden bg-white dark:bg-slate-900 border-b border-orange-100 dark:border-slate-800 px-4 py-4 space-y-2"
            >
              {["Home", "About", "Services", "Gallery", "Why Us", "Contact"].map((item, index) => (
                <motion.a
                  key={item}
                  href={`#${item.toLowerCase().replace(" ", "-")}`}
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.035 }}
                  className="block py-2.5 px-3 rounded-lg text-slate-700 dark:text-slate-200 hover:bg-orange-50 dark:hover:bg-slate-800 hover:text-orange-500 font-medium transition-colors"
                >
                  {t(item)}
                </motion.a>
              ))}
              <a
                href="tel:+918177895116"
                className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-semibold mt-3"
              >
                <Phone className="w-4 h-4" /> {t("Call Now")} · 8177895116
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* ===== HERO ===== */}
      <section id="home" className="relative min-h-[min(900px,95svh)] flex items-center pt-24 pb-16 sm:pt-28 overflow-hidden">
        <div className="hero-backdrop absolute inset-0" aria-hidden="true" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="hero-trust-badge inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500/15 border border-orange-500/30 text-orange-300 text-xs sm:text-sm font-medium mb-6 backdrop-blur-sm"
            >
              <Award className="w-4 h-4" /> {t("20+ Years of Trusted Experience • Since 2002")}
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-[2.15rem] leading-[1.12] sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white"
            >
              {t("Amgaon's Trusted Hub for")}{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-500">
                {t("Bike Parts & Deals")}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="hero-description mt-6 text-base sm:text-lg text-slate-200 max-w-xl mx-auto lg:mx-0 font-light leading-relaxed"
            >
              {t("Genuine spare parts, two-wheeler accessories, expert repairing, and best-value second-hand bike buying, selling & exchange — In front of Amgaon Court, Amgaon–Gondia Road.")}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
            >
              <a
                href={whatsappLink}
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-slate-950 font-bold text-sm sm:text-base transition-all hover:scale-105 hover:shadow-xl hover:shadow-emerald-500/25 active:scale-95"
              >
                <WhatsAppIcon className="w-5 h-5" /> {t("WhatsApp Inquiry")}
              </a>
              <a
                href={mapLink}
                target="_blank"
                rel="noreferrer"
                className="hero-secondary-cta w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/25 text-white font-semibold text-sm sm:text-base backdrop-blur-sm transition-all hover:scale-105 active:scale-95"
              >
                <MapPin className="w-5 h-5 text-orange-400" /> {t("Get Directions")} <ArrowUpRight className="w-4 h-4" />
              </a>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="lg:col-span-5"
          >
            <div className="premium-card premium-card--hero bg-slate-900/80 backdrop-blur-xl border border-white/15 rounded-3xl p-6 sm:p-8 shadow-2xl shadow-black/40">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-11 h-11 rounded-xl bg-orange-500/20 border border-orange-500/30 flex items-center justify-center text-orange-400">
                  <Store className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs uppercase tracking-widest text-orange-400 font-semibold">
                    {t("About Our Shop")}
                  </span>
                  <h3 className="text-xl font-bold text-white leading-tight">
                    Vaibhav Auto Parts & Deal
                  </h3>
                </div>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">
                <strong className="text-white">{t("Since 2002")}</strong>, {t("Vaibhav Auto Parts & Deal has been Amgaon's most trusted shop for genuine bike spare parts, two-wheeler accessories, expert maintenance, and verified second-hand bike deals.")}
              </p>
              <div className="mt-5 space-y-2.5 text-sm">
                {[
                  t("Genuine OEM spare parts & accessories"),
                  t("Expert bike repair & maintenance"),
                  t("Verified second-hand bike buy/sell/exchange"),
                  t("Fair pricing & instant valuation"),
                ].map((point) => (
                  <div key={point} className="flex items-start gap-2.5 text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-orange-400 mt-0.5 shrink-0" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
              <a
                href="#about"
                className="mt-6 w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-semibold text-sm transition-all hover:shadow-lg hover:shadow-orange-500/25"
              >
                {t("Read Full About Us")} <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ===== STATS ===== */}
      <section className="py-12 border-y border-orange-100 dark:border-slate-800 bg-white dark:bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {STATS.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="premium-stat text-center group"
              >
                <div className="premium-icon w-12 h-12 mx-auto rounded-xl bg-orange-100 dark:bg-orange-500/10 border border-orange-200 dark:border-orange-500/20 flex items-center justify-center text-orange-600 dark:text-orange-500 group-hover:scale-110 transition-transform">
                  <Icon className="w-6 h-6" />
                </div>
                <div className="mt-3 text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                  <AnimatedNumber
                    value={stat.value}
                    suffix={stat.suffix}
                    decimals={stat.decimals}
                  />
                </div>
                <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                  {t(stat.label)}
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* ===== ABOUT ===== */}
      <section id="about" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <span className="text-orange-600 dark:text-orange-500 font-semibold text-xs sm:text-sm uppercase tracking-widest">
            {t("About Us")}
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
            {t("Amgaon's Trusted Two-Wheeler Shop — Since 2002")}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative order-2 lg:order-1"
          >
            <div className="rounded-3xl overflow-hidden border border-orange-100 dark:border-slate-800 shadow-2xl">
              <img
                src="/image1.png"
                alt={t("Vaibhav Auto Parts & Deal Shop Front")}
                className="w-full h-[280px] sm:h-[380px] object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="absolute -bottom-4 right-3 sm:right-5 bg-orange-500 text-white rounded-2xl px-5 py-3 shadow-xl">
              <div className="text-2xl sm:text-3xl font-extrabold leading-none">20+</div>
              <div className="text-[11px] uppercase tracking-wider font-medium mt-1">
                {t("Years of Trust")}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="order-1 lg:order-2"
          >
            <p className="text-slate-700 dark:text-slate-400 leading-relaxed">
              <strong className="text-slate-900 dark:text-white">
                Vaibhav Auto Parts & Deal
              </strong>{" "}
              {t("was established in 2002 on Amgaon–Gondia Road, in front of Amgaon Court. For over")}{" "}
              <strong className="text-orange-600 dark:text-orange-500">{t("20 years")}</strong>
              {t(", we have served riders in Amgaon and nearby areas with genuine bike spare parts, accessories, and dependable service.")}
            </p>
            <p className="mt-3 text-slate-700 dark:text-slate-400 leading-relaxed">
              {t("Our shop stocks genuine OEM spare parts, tyres, batteries, lubricants, and everyday accessories for major two-wheeler brands, including Hero, Honda, Bajaj, TVS, Yamaha, and Suzuki. We also offer verified pre-owned bike buying, selling, and exchanges with clear documentation and fair valuations.")}
            </p>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                t("Genuine OEM Spare Parts"),
                t("Expert Mechanic Support"),
                t("Second-Hand Bike Deals"),
                t("Fair & Transparent Pricing"),
                t("Instant Bike Valuation"),
                t("All Major Brands Supported"),
              ].map((point) => (
                <div key={point} className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
                  <Check className="w-4 h-4 text-orange-600 dark:text-orange-500 shrink-0" />
                  <span>{point}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] text-slate-950 font-bold text-sm transition-all hover:scale-105"
              >
                <WhatsAppIcon className="w-4 h-4" /> {t("WhatsApp Us")}
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 dark:hover:bg-slate-700 text-white font-semibold text-sm transition-all hover:scale-105"
              >
                {t("Contact Details")} <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ===== SERVICES ===== */}
      <section id="services" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-orange-100 dark:border-slate-800">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <span className="text-orange-600 dark:text-orange-500 font-semibold text-xs sm:text-sm uppercase tracking-widest">
            {t("Our Services")}
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
            {t("Everything Your Two-Wheeler Needs")}
          </h2>
          <p className="mt-3 text-slate-600 dark:text-slate-400 text-sm sm:text-base">
            {t("Reliable spare parts, genuine accessories, and transparent second-hand bike deals under one roof.")}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
          {SERVICES.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 24, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.07 }}
                whileHover={
                  shouldReduceMotion
                    ? undefined
                    : { y: -8, scale: 1.025, transition: { type: "spring", stiffness: 280, damping: 20 } }
                }
                className="premium-card premium-card--service group relative bg-white dark:bg-slate-900/90 border border-orange-100 dark:border-slate-800 hover:border-orange-400 dark:hover:border-orange-500/60 rounded-2xl p-6 shadow-sm hover:shadow-2xl hover:shadow-orange-500/10 transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-5">
                  <div className="premium-icon w-12 h-12 rounded-xl bg-orange-100 dark:bg-orange-500/10 border border-orange-200 dark:border-orange-500/20 flex items-center justify-center text-orange-600 dark:text-orange-500 group-hover:bg-orange-500 group-hover:text-white transition-colors duration-300">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-orange-100 dark:bg-orange-500/10 text-orange-700 dark:text-orange-400 border border-orange-200 dark:border-orange-500/20">
                    {t(service.tag)}
                  </span>
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white group-hover:text-orange-600 dark:group-hover:text-orange-500 transition-colors">
                  {t(service.title)}
                </h3>
                <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {t(service.desc)}
                </p>
                <div className="mt-5 pt-4 border-t border-orange-100 dark:border-slate-800 flex items-center justify-between text-xs font-medium text-orange-600 dark:text-orange-500">
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" /> {t("Available in Store")}
                  </span>
                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 hover:underline"
                  >
                    {t("Inquire")} <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* ===== GALLERY ===== */}
      <section id="gallery" className="py-16 sm:py-24 bg-white dark:bg-slate-900/50 border-y border-orange-100 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="text-center max-w-2xl mx-auto mb-12"
          >
            <span className="text-orange-600 dark:text-orange-500 font-semibold text-xs sm:text-sm uppercase tracking-widest">
              {t("Our Gallery")}
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
              {t("Shop Photos")}
            </h2>
            <p className="mt-3 text-slate-600 dark:text-slate-400 text-sm sm:text-base">
              {t("Located in front of Amgaon Court on Amgaon–Gondia Road. Explore our store and two-wheeler collection.")}
            </p>
          </motion.div>

          <div
            className="gallery-coverflow relative mx-auto h-[24rem] max-w-5xl sm:h-[29rem]"
            role="region"
            aria-label={t("Shop photo carousel")}
            tabIndex={0}
            onKeyDown={(event) => {
              if (event.key === "ArrowRight") {
                event.preventDefault();
                setGalleryIndex((current) => (current + 1) % GALLERY.length);
              } else if (event.key === "ArrowLeft") {
                event.preventDefault();
                setGalleryIndex((current) => (current - 1 + GALLERY.length) % GALLERY.length);
              }
            }}
          >
            {GALLERY.map((item, index) => {
              const midpoint = Math.floor(GALLERY.length / 2);
              const offset = ((index - galleryIndex + GALLERY.length + midpoint) % GALLERY.length) - midpoint;
              const distance = Math.abs(offset);
              const visible = distance <= (compactGallery ? 1 : 2);

              return (
                <motion.div
                  key={item.src}
                  initial={false}
                  animate={{
                    x: offset * galleryStep,
                    rotateY: offset * -34,
                    scale: distance === 0 ? 1 : distance === 1 ? 0.84 : 0.7,
                    opacity: visible ? (distance === 0 ? 1 : distance === 1 ? 0.78 : 0.42) : 0,
                    z: distance === 0 ? 80 : distance === 1 ? 20 : -40,
                  }}
                  transition={
                    shouldReduceMotion
                      ? { duration: 0 }
                      : { type: "spring", stiffness: 180, damping: 24 }
                  }
                  style={{ transformStyle: "preserve-3d", zIndex: GALLERY.length - distance }}
                  className="gallery-slide-layer pointer-events-none absolute inset-0 flex items-center justify-center"
                  aria-hidden={!visible}
                >
                  <motion.button
                    type="button"
                    drag={visible ? "x" : false}
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.12}
                    whileDrag={{ scale: 0.96 }}
                    onDragEnd={(_, info) => {
                      if (info.offset.x < -45) {
                        setGalleryIndex((current) => (current + 1) % GALLERY.length);
                      } else if (info.offset.x > 45) {
                        setGalleryIndex((current) => (current - 1 + GALLERY.length) % GALLERY.length);
                      }
                    }}
                    onClick={() => setGalleryIndex(index)}
                    disabled={!visible}
                    tabIndex={visible ? 0 : -1}
                    aria-label={`${t("Show")} ${t(item.caption)}`}
                    className="gallery-slide group pointer-events-auto relative h-[20rem] w-[min(68vw,300px)] overflow-hidden rounded-2xl border border-white/15 bg-slate-950 text-left shadow-2xl shadow-black/30 sm:h-[24rem]"
                  >
                    <img
                      src={item.src}
                      alt={t(item.caption)}
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      loading={distance > 1 ? "lazy" : "eager"}
                      draggable="false"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/10 to-transparent" />
                    <p className="absolute inset-x-0 bottom-0 p-4 text-left text-sm font-semibold leading-snug text-white sm:text-base">
                      {t(item.caption)}
                    </p>
                  </motion.button>
                </motion.div>
              );
            })}

            <button
              type="button"
              onClick={() => setGalleryIndex((current) => (current - 1 + GALLERY.length) % GALLERY.length)}
              aria-label={t("Previous shop photo")}
              className="absolute left-0 top-1/2 z-30 -translate-y-1/2 rounded-full border border-orange-200 bg-white/90 p-2.5 text-slate-800 shadow-lg transition hover:scale-105 hover:bg-white dark:border-white/10 dark:bg-slate-900/90 dark:text-white dark:hover:bg-slate-800 sm:left-4"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => setGalleryIndex((current) => (current + 1) % GALLERY.length)}
              aria-label={t("Next shop photo")}
              className="absolute right-0 top-1/2 z-30 -translate-y-1/2 rounded-full border border-orange-200 bg-white/90 p-2.5 text-slate-800 shadow-lg transition hover:scale-105 hover:bg-white dark:border-white/10 dark:bg-slate-900/90 dark:text-white dark:hover:bg-slate-800 sm:right-4"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          <p className="mt-4 text-center text-sm text-slate-600 dark:text-slate-400" aria-live="polite">
            {t(GALLERY[galleryIndex].caption)}
          </p>
        </div>
      </section>

      {/* ===== SHOP VIDEO ===== */}
      <section id="shop-video" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 border-t border-orange-100 dark:border-slate-800">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            whileHover={
              shouldReduceMotion
                ? undefined
                : { y: -5, scale: 1.008, transition: { type: "spring", stiffness: 260, damping: 22 } }
            }
            className="premium-card rounded-3xl border border-orange-100 dark:border-slate-800 p-5 sm:p-8 lg:p-10 grid lg:grid-cols-[0.8fr_1.2fr] gap-8 lg:gap-12 items-center"
          >
            <div className="w-full max-w-[280px] mx-auto overflow-hidden rounded-2xl border border-orange-100 dark:border-slate-700 bg-slate-950 shadow-xl shadow-black/20">
              <video
                className="block w-full aspect-[9/16] object-cover"
                autoPlay
                muted
                controls
                playsInline
                preload="metadata"
                poster="/image1.png"
                aria-label={t("Video tour of Vaibhav Auto Parts & Deal")}
              >
                <source src="/shop-introduction.mp4" type="video/mp4" />
                {t("Your browser does not support embedded videos.")}
              </video>
            </div>

            <div className="text-center lg:text-left">
              <span className="text-orange-600 dark:text-orange-400 font-semibold text-xs sm:text-sm uppercase tracking-widest">
                {t("Inside Our Store")}
              </span>
              <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
                {t("Take a Look Around")}
              </h2>
              <p className="mt-4 text-slate-600 dark:text-slate-400 leading-relaxed">
                {t("Watch a short video tour of our shop and two-wheeler collection. Message us on WhatsApp with questions about parts or bikes.")}
              </p>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] text-slate-950 font-bold text-sm transition-all hover:shadow-lg hover:shadow-emerald-500/20"
              >
                <WhatsAppIcon className="w-5 h-5" /> {t("WhatsApp Inquiry")}
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ===== WHY US ===== */}
      <section id="why-us" className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="text-center max-w-2xl mx-auto mb-12"
          >
            <span className="text-orange-600 dark:text-orange-500 font-semibold text-xs sm:text-sm uppercase tracking-widest">
              {t("Our Speciality")}
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
              {t("Why Amgaon Trusts Us Since 2002")}
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {SPECIALITIES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  whileHover={
                    shouldReduceMotion
                      ? undefined
                      : { y: -7, scale: 1.02, transition: { type: "spring", stiffness: 280, damping: 20 } }
                  }
                  className="premium-card premium-card--speciality p-6 rounded-2xl bg-white dark:bg-slate-900 border border-orange-100 dark:border-slate-800 hover:border-orange-400 dark:hover:border-orange-500/50 transition-all duration-300 group shadow-sm hover:shadow-xl"
                >
                  <div className="premium-icon w-12 h-12 rounded-xl bg-orange-100 dark:bg-orange-500/10 border border-orange-200 dark:border-orange-500/20 flex items-center justify-center text-orange-600 dark:text-orange-500 group-hover:bg-orange-500 group-hover:text-white transition-colors duration-300">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-slate-900 dark:text-white">
                    {t(item.title)}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {t(item.desc)}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== CONTACT + MAP SIDE BY SIDE + EMAIL FORM BELOW ===== */}
      <section id="contact" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-orange-100 dark:border-slate-800">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <span className="text-orange-600 dark:text-orange-500 font-semibold text-xs sm:text-sm uppercase tracking-widest">
            {t("Get In Touch")}
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
            {t("Contact Us")}
          </h2>
          <p className="mt-3 text-slate-600 dark:text-slate-400 text-sm sm:text-base">
            {t("To check spare-part availability or ask about a pre-owned bike, call, WhatsApp, or email us.")}
          </p>
        </motion.div>

        {/* Row 1: Shop Info + Map side by side */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {/* Shop Information */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            whileHover={
              shouldReduceMotion
                ? undefined
                : { y: -5, scale: 1.008, transition: { type: "spring", stiffness: 260, damping: 22 } }
            }
            className="premium-card premium-card--panel bg-white dark:bg-slate-900 border border-orange-100 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm"
          >
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
              <Info className="w-5 h-5 text-orange-600 dark:text-orange-500" /> {t("Shop Information")}
            </h3>

            <div className="space-y-5">
              <div className="flex items-start gap-4 group">
                <div className="p-2.5 rounded-xl bg-orange-100 dark:bg-orange-500/10 text-orange-600 dark:text-orange-500 shrink-0 group-hover:bg-orange-500 group-hover:text-white transition-colors">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900 dark:text-white text-sm">{t("Address")}</h4>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mt-0.5">
                    {t("Amgaon–Gondia Road, in front of Amgaon Court, Amgaon, Maharashtra (99CG+9J3)")}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 group">
                <div className="p-2.5 rounded-xl bg-orange-100 dark:bg-orange-500/10 text-orange-600 dark:text-orange-500 shrink-0 group-hover:bg-orange-500 group-hover:text-white transition-colors">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900 dark:text-white text-sm">{t("Mobile Numbers")}</h4>
                  <div className="flex flex-wrap gap-x-4 gap-y-1 mt-0.5 text-sm text-slate-700 dark:text-slate-300">
                    <a href="tel:+918177895116" className="hover:text-orange-600 dark:hover:text-orange-500 transition-colors">
                      +91 81778 95116
                    </a>
                    <a href="tel:+917972268264" className="hover:text-orange-600 dark:hover:text-orange-500 transition-colors">
                      +91 79722 68264
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4 group">
                <div className="p-2.5 rounded-xl bg-orange-100 dark:bg-orange-500/10 text-orange-600 dark:text-orange-500 shrink-0 group-hover:bg-orange-500 group-hover:text-white transition-colors">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900 dark:text-white text-sm">{t("Opening Hours")}</h4>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mt-0.5">
                    {t("Monday – Saturday: 9:30 AM – 7:30 PM")}
                  </p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    {t("Sunday: Open till 3:00 PM")}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 group">
                <div className="p-2.5 rounded-xl bg-orange-100 dark:bg-orange-500/10 text-orange-600 dark:text-orange-500 shrink-0 group-hover:bg-orange-500 group-hover:text-white transition-colors">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900 dark:text-white text-sm">{t("Email")}</h4>
                  <a
                    href="mailto:Pranaypardhi094@gmail.com"
                    className="text-sm text-slate-600 dark:text-slate-400 hover:text-orange-600 dark:hover:text-orange-500 transition-colors mt-0.5 inline-block break-all"
                  >
                    Pranaypardhi094@gmail.com
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-orange-100 dark:border-slate-800 flex flex-col sm:flex-row gap-3">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] text-slate-950 font-bold text-sm transition-all hover:scale-105"
              >
                <WhatsAppIcon className="w-4 h-4" /> {t("WhatsApp")}
              </a>
              <a
                href={mapLink}
                target="_blank"
                rel="noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 dark:hover:bg-slate-700 text-white font-semibold text-sm transition-all hover:scale-105"
              >
                <MapPin className="w-4 h-4 text-orange-400" /> {t("Open in Maps")}
              </a>
            </div>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            whileHover={
              shouldReduceMotion
                ? undefined
                : { y: -5, scale: 1.008, transition: { type: "spring", stiffness: 260, damping: 22 } }
            }
            className="premium-card premium-card--map rounded-3xl overflow-hidden border border-orange-100 dark:border-slate-800 min-h-[380px] lg:min-h-full bg-slate-100 dark:bg-slate-900 shadow-sm"
          >
            <iframe
              title={t("Vaibhav Auto Parts & Deal Location")}
              src="https://maps.google.com/maps?q=21.370887,80.376545&z=17&output=embed"
              className="w-full h-full min-h-[380px]"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>

        {/* Row 2: Email Form below */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="premium-card premium-card--panel email-inquiry mt-6 lg:mt-8 bg-white dark:bg-slate-900 border border-orange-100 dark:border-slate-800 rounded-3xl p-5 sm:p-8 lg:p-10 shadow-sm"
        >
          <div className="email-inquiry-layout grid lg:grid-cols-[0.8fr_1.2fr] gap-8 lg:gap-12 items-center">
            <div className="email-inquiry-copy">
              <span className="inline-flex items-center gap-2 text-orange-600 dark:text-orange-400 text-xs font-bold uppercase tracking-[0.18em]">
                <span className="w-7 h-px bg-orange-500" /> {t("Quick Inquiry")}
              </span>
              <h3 className="mt-4 text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                {t("Send us a message")}
              </h3>
              <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                {t("Ask us about spare parts, servicing, or bike deals. Send us your details and we'll get back to you soon.")}
              </p>
              <div className="mt-7 pt-6 border-t border-orange-100 dark:border-white/10">
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                  {t("Need a quick response?")}
                </p>
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-emerald-700 dark:text-emerald-400 hover:text-emerald-600 transition-colors"
                >
                  <WhatsAppIcon className="w-5 h-5" /> {t("Message us on WhatsApp")}
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="email-form-panel rounded-2xl border border-orange-100 dark:border-white/10 p-4 sm:p-6 lg:p-7">
              <form ref={formRef} onSubmit={handleEmailSubmit} className="email-form-fields space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="min-w-0">
                    <label htmlFor="inquiry-name" className="email-field-label">
                      {t("Your Name *")}
                    </label>
                    <input
                      id="inquiry-name"
                      type="text"
                      name="user_name"
                      required
                      placeholder={t("Enter your name")}
                      className="email-field"
                    />
                  </div>
                  <div className="min-w-0">
                    <label htmlFor="inquiry-phone" className="email-field-label">
                      {t("Mobile Number *")}
                    </label>
                    <input
                      id="inquiry-phone"
                      type="tel"
                      name="user_phone"
                      required
                      placeholder={t("10 digit mobile")}
                      className="email-field"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="min-w-0">
                    <label htmlFor="inquiry-email" className="email-field-label">
                      {t("Your Email *")}
                    </label>
                    <input
                      id="inquiry-email"
                      type="email"
                      name="user_email"
                      required
                      placeholder="you@example.com"
                      className="email-field"
                    />
                  </div>
                  <div className="min-w-0">
                    <label htmlFor="inquiry-subject" className="email-field-label">
                      {t("Subject")}
                    </label>
                    <select
                      id="inquiry-subject"
                      name="subject"
                      className="email-field"
                    >
                      <option value="Bike Spare Parts Inquiry">{t("Bike Spare Parts Inquiry")}</option>
                      <option value="Second-Hand Bike Deal">{t("Second-Hand Bike Deal")}</option>
                      <option value="Bike Repair & Service">{t("Bike Repair & Service")}</option>
                      <option value="Accessories Inquiry">{t("Accessories Inquiry")}</option>
                      <option value="Other">{t("Other")}</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="inquiry-message" className="email-field-label">
                    {t("Message *")}
                  </label>
                  <textarea
                    id="inquiry-message"
                    name="message"
                    required
                    rows={4}
                    placeholder={t("Describe your inquiry or requirement...")}
                    className="email-field resize-none"
                  />
                </div>

                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={formStatus === "sending"}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-orange-500 hover:bg-orange-600 disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold text-sm transition-all hover:shadow-lg hover:shadow-orange-500/25 active:scale-[0.98]"
                  >
                    <Send className="w-4 h-4" />
                    {formStatus === "sending" ? t("Sending...") : t("Send Message")}
                  </button>
                </div>

                {formStatus === "success" && (
                  <div role="status" className="flex items-center gap-2 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-sm font-medium">
                    <CheckCircle2 className="w-4 h-4" /> {t("Your message was sent successfully! We'll contact you soon.")}
                  </div>
                )}
                {formStatus === "error" && (
                  <div role="alert" className="flex items-center gap-2 p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-600 dark:text-red-400 text-sm font-medium">
                    <X className="w-4 h-4" /> {t("Something went wrong. Please contact us by WhatsApp or phone.")}
                  </div>
                )}
              </form>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="border-t border-orange-100 dark:border-slate-800 bg-white dark:bg-slate-950 pt-12 pb-6 px-4 transition-colors duration-300">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="relative w-12 h-12 shrink-0">
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-orange-500 to-amber-600 p-[2px] shadow-lg shadow-orange-500/20">
                  <div className="w-full h-full rounded-full bg-slate-950 overflow-hidden flex items-center justify-center">
                    <img
                      src="/logo.png"
                      alt={t("Vaibhav Auto Parts & Deal Logo")}
                      className="w-[135%] h-[135%] object-contain scale-110"
                    />
                  </div>
                </div>
              </div>
              <div>
                <span className="block font-bold text-slate-900 dark:text-white leading-none">
                  Vaibhav Auto <span className="text-orange-500">Parts & Deal</span>
                </span>
                <span className="block text-[10px] text-slate-500 dark:text-slate-400 uppercase tracking-wider mt-1">
                  {t("Since 2002 • Amgaon")}
                </span>
              </div>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              {t("Amgaon's trusted destination for genuine bike spare parts, accessories, and second-hand two-wheeler deals.")}
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-slate-900 dark:text-white mb-4">{t("Quick Links")}</h4>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <a href="#home" className="hover:text-orange-600 dark:hover:text-orange-500 transition-colors">
                  {t("Home")}
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-orange-600 dark:hover:text-orange-500 transition-colors">
                  {t("About Us")}
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-orange-600 dark:hover:text-orange-500 transition-colors">
                  {t("Services")}
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-orange-600 dark:hover:text-orange-500 transition-colors">
                  {t("Gallery")}
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-orange-600 dark:hover:text-orange-500 transition-colors">
                  {t("Contact")}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-slate-900 dark:text-white mb-4">{t("Our Services")}</h4>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
              {SERVICES.map((service) => (
                <li key={service.title}>
                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-orange-600 dark:hover:text-orange-500 transition-colors inline-flex items-center gap-1 group"
                  >
                    <span>{t(service.title)}</span>
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-slate-900 dark:text-white mb-4">{t("Contact")}</h4>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-orange-600 dark:text-orange-500 mt-0.5 shrink-0" />
                {t("Amgaon–Gondia Road, in front of Amgaon Court, Amgaon")}
              </li>
              <li className="flex items-start gap-2">
                <Phone className="w-4 h-4 text-orange-600 dark:text-orange-500 mt-0.5 shrink-0" />
                <a href="tel:+918177895116" className="hover:text-orange-600 dark:hover:text-orange-500 transition-colors">
                  +91 81778 95116
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Phone className="w-4 h-4 text-orange-600 dark:text-orange-500 mt-0.5 shrink-0" />
                <a href="tel:+917972268264" className="hover:text-orange-600 dark:hover:text-orange-500 transition-colors">
                  +91 79722 68264
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="w-4 h-4 text-orange-600 dark:text-orange-500 mt-0.5 shrink-0" />
                <a
                  href="mailto:Pranaypardhi094@gmail.com"
                  className="hover:text-orange-600 dark:hover:text-orange-500 transition-colors break-all"
                >
                  Pranaypardhi094@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto mt-10 pt-6 border-t border-orange-100 dark:border-slate-800 text-center">
          <p className="text-sm text-slate-600 dark:text-slate-400">
            © {new Date().getFullYear()}{" "}
            <span className="text-slate-900 dark:text-white font-semibold">
              Vaibhav Auto Parts & Deal
            </span>
            {t(", Amgaon. All rights reserved.")}
          </p>
          <p className="text-xs text-slate-500 mt-1">
            {t("Trusted Bike Spare Parts & Second-Hand Two-Wheeler Deals Since 2002.")}
          </p>
        </div>
      </footer>

      {/* Floating WhatsApp */}
      <a
        href={whatsappLink}
        target="_blank"
        rel="noreferrer"
        aria-label={t("WhatsApp")}
        className="fixed bottom-5 right-5 z-50 w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white flex items-center justify-center shadow-2xl shadow-emerald-500/30 hover:scale-110 transition-transform active:scale-95"
      >
        <WhatsAppIcon className="w-7 h-7" />
      </a>
    </div>
  );
}