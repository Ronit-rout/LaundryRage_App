import React, { useState, useEffect, useRef } from 'react';
import {
  Leaf, Clock, MapPin, ArrowRight, ShieldCheck, Sparkles,
  SwitchCamera, Star, Zap, Users, ThumbsUp, Smartphone,
  Download, ChevronRight, ChevronDown, ExternalLink,
  Shirt, Wind, Gem, Footprints, Package,
  MessageSquare, X
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import LaundryAnimation from '../components/LaundryAnimation';


const PLAY_STORE_LINK = 'https://play.google.com/store/search?q=laundryrage&c=apps&hl=en_IN';
const APP_STORE_LINK = 'https://apps.apple.com/in/app/laundryrage/id6747644693';

const Home = () => {
  const [sliderVal, setSliderVal] = useState(50);
  const [activeServiceTab, setActiveServiceTab] = useState(0);
  const [openFaq, setOpenFaq] = useState(null);
  const [isQrModalOpen, setIsQrModalOpen] = useState(false);
  const [isReferModalOpen, setIsReferModalOpen] = useState(false);
  const [currentVideo, setCurrentVideo] = useState(0);
  const videoRefs = [useRef(null), useRef(null), useRef(null)];

  const backgroundVideos = [
    '/videos/home-bg-1.mp4',
    '/videos/home-bg-2.mp4',
    '/videos/home-bg-3.mp4'
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentVideo((prev) => (prev + 1) % backgroundVideos.length);
    }, 12000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    videoRefs.forEach(ref => {
      if (ref.current) {
        ref.current.playbackRate = 0.8;
      }
    });
  }, [currentVideo]);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.12 }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    show: { y: 0, opacity: 1, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }
  };

  const stats = [
    { icon: <Users className="w-5 h-5" />, value: '3K', label: 'Happy Customers' },
    { icon: <Star className="w-5 h-5" />, value: '4.7★', label: 'App Rating' },
    { icon: <Zap className="w-5 h-5" />, value: '<24h', label: 'Delivery Time' },
    { icon: <ThumbsUp className="w-5 h-5" />, value: '99%', label: 'Satisfaction' },
  ];

  const serviceTabs = [
    {
      name: 'Wash & Fold',
      icon: <Shirt className="w-5 h-5" />,
      img: '/images/wash-fold.jpg',
      features: ['Eco-friendly enzyme detergents', 'Separate wash for each order', 'Fabric softener included', 'Anti-bacterial treatment standard'],
      color: 'from-blue-500 to-cyan-400',
    },
    {
      name: 'Steam Ironing',
      icon: <Zap className="w-5 h-5" />,
      img: '/images/steam-ironing.jpg',
      features: ['Professional steam press', 'Wrinkle-free guarantee', 'Same-day service available', 'Gentle on all fabrics'],
      color: 'from-orange-500 to-amber-400',
    },
    {
      name: 'Priority Care',
      icon: <Gem className="w-5 h-5" />,
      img: '/images/priority-care.jpg',
      features: ['Same-day delivery guaranteed', 'Express processing', 'Priority handling', 'Handled first, handled carefully'],
      color: 'from-emerald-500 to-teal-400',
    },
    {
      name: 'Dry Cleaning (Coming Soon)',
      icon: <Wind className="w-5 h-5" />,
      img: '/images/dry-cleaning.jpg',
      features: ['Expert care for ethnic wear', 'Delicate fabric specialists', 'Suit & blazer professionals', 'Saree & lehenga care'],
      color: 'from-purple-500 to-indigo-400',
    },
  ];

  const reviews = [
    {
      name: 'Rahul Sharma',
      role: 'Software Engineer',
      avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=256&auto=format&fit=crop',
      text: 'LaundryRage absolutely crushed it! My suits came back looking brand new and the 24-hour turnaround is actually real.',
      rating: 5,
    },
    {
      name: 'Priya Patel',
      role: 'Marketing Manager',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=256&auto=format&fit=crop',
      text: 'The app makes it so easy — I just tap, schedule, and my clothes are back fresh. Best laundry experience ever!',
      rating: 5,
    },
    {
      name: 'Amit Das',
      role: 'College Student',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=256&auto=format&fit=crop',
      text: 'Affordable, fast, and incredibly reliable. Saved me so much time. The live tracking feature is just *chef\'s kiss*.',
      rating: 5,
    },
    {
      name: 'Sneha Mohanty',
      role: 'Business Owner',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=256&auto=format&fit=crop',
      text: 'I switched from another service and the difference is night and day. Premium quality at accessible prices.',
      rating: 5,
    },
  ];

  const faqs = [
    {
      q: 'Are my clothes washed separately?',
      a: 'Yes, absolutely! Every order is washed 100% separately with sanitized machines. We never mix orders. Your garments are handled with individual care from pickup to delivery.'
    },
    {
      q: 'What is the turnaround time?',
      a: 'Standard service is 48 hours from pickup. We also offer Express 24-hour delivery available exclusively in-app. Rush orders for events? We\'ve got you covered!'
    },
    {
      q: 'How do I pay?',
      a: 'We support all major payment methods: UPI (GPay, PhonePe, Paytm), credit/debit cards, net banking, and in-app wallet — all integrated securely in the LaundryRage app.'
    },
    {
      q: 'What areas do you service?',
      a: 'We currently serve Bhubaneswar with a focus on Jagamara and surrounding areas. We\'re expanding rapidly — download the app to check if your area is covered!'
    },
    {
      q: 'Do you handle delicate fabrics?',
      a: 'Yes! Our expert team specializes in ethnic wear, silk sarees, suits, leather, and other delicate fabrics. We use specialized cleaning processes tailored to each fabric type.'
    },
  ];

  const howItWorks = [
    {
      icon: <Download className="w-7 h-7" />,
      step: '01',
      title: 'Download App',
      desc: 'Get the LaundryRage app and claim your exclusive welcome offer instantly.',
      color: 'from-yellow-400 to-amber-500'
    },
    {
      icon: <Clock className="w-7 h-7" />,
      step: '02',
      title: 'Schedule Pickup',
      desc: 'Choose a pickup slot that fits your day. We collect right from your doorstep.',
      color: 'from-blue-400 to-cyan-500'
    },
    {
      icon: <MapPin className="w-7 h-7" />,
      step: '03',
      title: 'Track Live',
      desc: 'Watch your laundry\'s journey live in the app. Full transparency, always.',
      color: 'from-purple-400 to-indigo-500'
    },
    {
      icon: <Sparkles className="w-7 h-7" />,
      step: '04',
      title: 'Relax & Receive',
      desc: 'Fresh, crisp clothes delivered to your doorstep. Sit back and enjoy!',
      color: 'from-emerald-400 to-teal-500'
    },
  ];

  // Store buttons reusable component
  const StoreButtons = ({ variant = 'dark', size = 'normal' }) => {
    const isDark = variant === 'dark';
    const btnClass = `store-button ${isDark ? 'bg-white text-gray-900 hover:bg-gray-50' : 'bg-gray-900 text-white hover:bg-gray-800'}`;
    const subTextClass = isDark ? 'text-gray-400' : 'text-gray-400';
    const mainTextClass = isDark ? 'text-gray-900' : 'text-white';
    const py = size === 'small' ? 'py-3 px-5' : 'py-4 px-7';

    return (
      <div className="flex flex-col sm:flex-row gap-3">
        {/* Google Play */}
        <a
          href={PLAY_STORE_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className={`store-button ${isDark ? 'bg-white text-gray-900 hover:bg-gray-50' : 'bg-gray-900 text-white hover:bg-gray-800'} ${py}`}
        >
          <svg viewBox="0 0 24 24" className="w-6 h-6 shrink-0" fill="none">
            <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92z" fill="#4285F4" />
            <path d="M17.727 8.273L5.504.632A1.002 1.002 0 0 0 3.609 1.814L13.792 12l3.935-3.727z" fill="#EA4335" />
            <path d="M3.609 22.186A1.002 1.002 0 0 0 5.504 23.368l12.223-7.641-3.935-3.727L3.609 22.186z" fill="#34A853" />
            <path d="M21.188 10.634l-3.46-2.361-3.936 3.727 3.935 3.727 3.461-2.361a1.249 1.249 0 0 0 0-2.132z" fill="#FBBC04" />
          </svg>
          <div className="text-left">
            <p className={`text-[10px] font-semibold uppercase tracking-wider ${subTextClass}`}>Get it on</p>
            <p className={`text-base font-extrabold -mt-0.5 ${mainTextClass}`}>Google Play</p>
          </div>
        </a>

        {/* App Store */}
        <a
          href={APP_STORE_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className={`store-button ${isDark ? 'bg-white text-gray-900 hover:bg-gray-50' : 'bg-gray-900 text-white hover:bg-gray-800'} ${py}`}
        >
          <svg viewBox="0 0 24 24" className="w-6 h-6 shrink-0" fill="currentColor">
            <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
          </svg>
          <div className="text-left">
            <p className={`text-[10px] font-semibold uppercase tracking-wider ${subTextClass}`}>Download on the</p>
            <p className={`text-base font-extrabold -mt-0.5 ${mainTextClass}`}>App Store</p>
          </div>
        </a>
      </div>
    );
  };

  return (
    <div className="pt-20 md:pt-24 pb-0 min-h-screen bg-stone-50">
      {/* Fixed Video Background Container */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <AnimatePresence mode="wait">
          <motion.video
            key={backgroundVideos[currentVideo]}
            ref={videoRefs[currentVideo]}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover scale-105"
            style={{ filter: 'brightness(1.05) contrast(1.05)' }}
          >
            <source src={backgroundVideos[currentVideo]} type="video/mp4" />
          </motion.video>
        </AnimatePresence>
        
        {/* Overlays to ensure readability while showing video */}
        <div className="absolute inset-0 bg-white/40 backdrop-blur-[1px]" />
        <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-white/20 to-stone-50/90" />
      </div>

      <LaundryAnimation />

      {/* ── HERO SECTION ── */}
      <section id="hero-section" className="relative overflow-hidden">
        <div className="absolute top-20 right-0 w-[600px] h-[600px] bg-yellow-200/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-amber-100/30 rounded-full blur-[100px]" />

        <div className="container mx-auto px-6 md:px-12 relative z-10 py-12 md:py-20">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-28 min-h-[70vh]">
            {/* Left — Content */}
            <motion.div
              className="flex-1 text-center lg:text-left z-10"
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="section-badge"
              >
                <Sparkles size={14} /> #1 Rated Laundry App in Bhubaneswar
              </motion.div>

              {/* Headline */}
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black font-display text-gray-900 leading-[1.05] mb-6 tracking-tight">
                India's Premium{' '}
                <br className="hidden sm:block" />
                <span className="gradient-text">
                  Laundry App.
                </span>
                <br />
                <span className="text-gray-400 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold">
                  Tap, Wash, Relax.
                </span>
              </h1>

              <p className="text-base md:text-lg text-gray-500 font-medium mb-8 leading-relaxed max-w-xl mx-auto lg:mx-0">
                Premium wash, fold, and dry cleaning delivered to your doorstep.
                Download the app and get <span className="font-bold text-amber-600">50% OFF</span> your first order.
              </p>

              {/* Dual Store Buttons */}
              <div className="flex justify-center lg:justify-start mb-8">
                <div className="flex flex-col gap-6 w-full max-w-sm">
                  <StoreButtons variant="light" />

                  {/* Mock Track Order */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 }}
                    className="bg-white/10 backdrop-blur-md rounded-2xl p-1.5 border border-white/20 flex items-center shadow-lg"
                  >
                    <div className="flex-1 px-4">
                      <p className="text-[10px] font-bold text-yellow-400 uppercase tracking-widest mb-0.5">Quick Track</p>
                      <input
                        type="text"
                        placeholder="Enter Order ID (e.g. LR-9821)"
                        className="bg-transparent border-none outline-none text-white text-sm w-full placeholder:text-white/40 font-medium"
                      />
                    </div>
                    <button 
                      aria-label="Track your order"
                      className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 px-5 py-2.5 rounded-xl font-bold text-sm transition-all flex items-center gap-2"
                    >
                      Track <ArrowRight className="w-4 h-4" />
                    </button>
                  </motion.div>
                </div>
              </div>

              {/* Desktop QR Code */}
              <motion.button
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                onClick={() => setIsQrModalOpen(true)}
                className="hidden lg:flex items-center gap-4 mt-2 hover:scale-105 transition-transform"
              >
                <div className="w-24 h-24 bg-white rounded-2xl p-2 shadow-sm border border-gray-100">
                  <img src="/images/qr-refined.jpg" alt="Scan to download" className="w-full h-full object-contain" />
                </div>
                <div className="text-left">
                  <p className="text-sm font-semibold text-gray-700">On a laptop?</p>
                  <p className="text-xs text-gray-400">Scan to download the app instantly</p>
                </div>
              </motion.button>

              {/* Trust bar */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="mt-8 flex items-center gap-4 justify-center lg:justify-start flex-wrap"
              >
                <div className="flex items-center gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <span className="text-sm text-gray-400 font-medium">
                  Trusted by <span className="font-bold text-gray-700">3,000+</span> customers
                </span>
                <div className="flex -space-x-2">
                  {['photo-1599566150163-29194dcaad36', 'photo-1494790108377-be9c29b29330', 'photo-1507003211169-0a1dd7228f2d'].map((id, i) => (
                    <img
                      key={i}
                      src={`https://images.unsplash.com/${id}?q=80&w=64&auto=format&fit=crop`}
                      className="w-7 h-7 rounded-full border-2 border-white object-cover"
                      alt=""
                    />
                  ))}
                </div>
              </motion.div>
            </motion.div>

            {/* Right — Phone Mockup with 3D device */}
            <motion.div
              className="flex-1 relative z-10 w-full max-w-xl lg:max-w-none flex justify-center"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="relative">
                {/* Glow behind phone */}
                <div className="absolute inset-0 bg-gradient-to-br from-yellow-300/20 to-amber-200/20 blur-[60px] rounded-full scale-110" />

                {/* Phone mockup image */}
                <div className="relative">
                  <img
                    src="/mockup-ios-removebg.png"
                    alt="LaundryRage app on iPhone"
                    className="w-[420px] md:w-[550px] lg:w-[750px] relative z-10 drop-shadow-2xl"
                  />

                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── STATS BAR ── */}
      <section className="border-y border-gray-100 bg-white/60 backdrop-blur-sm">
        <div className="container mx-auto px-6 md:px-12 py-8 md:py-10">
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-50px' }}
          >
            {stats.map((stat, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl mb-3 mx-auto"
                  style={{ background: 'linear-gradient(135deg, rgba(250,204,21,0.1), rgba(245,158,11,0.15))' }}>
                  <div className="text-amber-600">{stat.icon}</div>
                </div>
                <p className="text-2xl md:text-3xl font-extrabold text-gray-900 font-display">{stat.value}</p>
                <p className="text-xs text-gray-400 font-medium mt-1">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── HOW IT WORKS (Timeline) ── */}
      <section id="how-it-works" className="container mx-auto px-6 md:px-12 py-20 md:py-28 relative z-10">
        <div className="text-center mb-14 md:mb-20">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="section-badge"
          >
            Simple Process
          </motion.span>
          <h2 className="text-3xl md:text-5xl font-extrabold font-display text-gray-900 mb-4 tracking-tight">
            How It <span className="gradient-text">Works</span>
          </h2>
          <p className="text-gray-400 font-medium max-w-lg mx-auto text-base md:text-lg">
            From app to doorstep in 4 simple steps.
          </p>
        </div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
        >
          {howItWorks.map((step, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              className="glass-card bg-white p-7 text-center flex flex-col items-center group relative overflow-hidden"
            >
              {/* Step number watermark */}
              <span className="absolute top-3 right-5 text-6xl font-extrabold text-gray-50 font-display select-none group-hover:text-yellow-50 transition-colors duration-500">
                {step.step}
              </span>

              {/* Icon */}
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center mb-5 text-white shadow-lg relative z-10 group-hover:scale-110 transition-transform duration-300`}>
                {step.icon}
              </div>

              <h3 className="text-lg font-bold text-gray-900 mb-2 relative z-10 font-display">{step.title}</h3>
              <p className="text-sm text-gray-400 font-medium leading-relaxed relative z-10">{step.desc}</p>

              {/* Connector arrow (not on last) */}
              {idx < howItWorks.length - 1 && (
                <div className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 z-20">
                  <ArrowRight className="w-5 h-5 text-gray-200" />
                </div>
              )}
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ── APP EXCLUSIVE PROMO BANNER ── */}
      <section className="container mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl p-8 md:p-10"
          style={{
            background: 'linear-gradient(135deg, #111827 0%, #1F2937 50%, #111827 100%)'
          }}
        >
          <div className="absolute top-0 right-0 w-60 h-60 bg-yellow-400/10 blur-[80px] rounded-full" />
          <div className="absolute bottom-0 left-0 w-40 h-40 bg-yellow-400/5 blur-[60px] rounded-full" />

          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-5">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0"
                style={{ background: 'linear-gradient(135deg, #FACC15, #F59E0B)' }}>
                <Package className="w-7 h-7 text-gray-900" />
              </div>
              <div>
                <h3 className="text-xl md:text-2xl font-extrabold text-white font-display">
                  50% OFF on First Order!
                </h3>
                <p className="text-gray-400 text-sm font-medium mt-1">
                  Download today and get flat 50% off on your first order. Fresh clothes at half price!
                </p>
              </div>
            </div>
            <a
              href={PLAY_STORE_LINK}
              target="_blank"
              rel="noopener noreferrer"
              id="wallet-promo-cta"
              className="primary-button text-sm shrink-0"
            >
              <Download className="mr-2 w-4 h-4" /> Claim Now
            </a>
          </div>
        </motion.div>
      </section>



      {/* ── SERVICE TABS (Interactive) ── */}
      <section id="service-tabs" className="container mx-auto px-6 md:px-12 py-20 md:py-28 relative z-10">
        <div className="text-center mb-14 md:mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="section-badge"
          >
            What We Offer
          </motion.span>
          <h2 className="text-3xl md:text-5xl font-extrabold font-display text-gray-900 mb-4 tracking-tight">
            Our <span className="gradient-text">Services</span>
          </h2>
          <p className="text-gray-400 font-medium max-w-lg mx-auto text-base md:text-lg">
            Premium quality care for every type of garment.
          </p>
        </div>

        {/* Tab Buttons */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {serviceTabs.map((tab, idx) => (
            <button
              key={idx}
              id={`service-tab-${idx}`}
              onClick={() => setActiveServiceTab(idx)}
              className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold transition-all duration-300 ${activeServiceTab === idx
                ? 'bg-gray-900 text-yellow-400 shadow-lg'
                : 'bg-white text-gray-500 border border-gray-100 hover:border-gray-200 hover:text-gray-700'
                }`}
            >
              {tab.icon}
              {tab.name}
              {tab.isAppExclusive && (
                <span className="text-[9px] bg-yellow-400 text-gray-900 px-2 py-0.5 rounded-full font-extrabold uppercase">
                  App Only
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Active Tab Content */}
        <motion.div
          key={activeServiceTab}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="glass-card bg-white overflow-hidden"
        >
          <div className="flex flex-col md:flex-row">
            <div className="md:w-2/5 h-56 md:h-auto relative overflow-hidden">
              <img
                src={serviceTabs[activeServiceTab].img}
                alt={serviceTabs[activeServiceTab].name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-white/10" />
              {serviceTabs[activeServiceTab].isAppExclusive && (
                <div className="absolute top-4 left-4 bg-gray-900/90 backdrop-blur-sm text-yellow-400 px-4 py-2 rounded-xl text-xs font-extrabold flex items-center gap-2">
                  <Smartphone className="w-3.5 h-3.5" /> App Exclusive
                </div>
              )}
            </div>
            <div className="md:w-3/5 p-8 md:p-10 flex flex-col justify-center">
              <h3 className={`text-2xl md:text-3xl font-extrabold font-display mb-2 bg-gradient-to-r ${serviceTabs[activeServiceTab].color} bg-clip-text text-transparent`}>
                {serviceTabs[activeServiceTab].name}
              </h3>
              <p className="text-sm text-gray-400 mb-6 font-medium">
                {serviceTabs[activeServiceTab].isAppExclusive
                  ? 'These premium services are available exclusively through the LaundryRage app.'
                  : 'Professional care with premium quality results.'}
              </p>
              <ul className="space-y-3 mb-8">
                {serviceTabs[activeServiceTab].features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <div className={`w-6 h-6 rounded-lg bg-gradient-to-br ${serviceTabs[activeServiceTab].color} flex items-center justify-center shrink-0`}>
                      <ChevronRight className="w-3.5 h-3.5 text-white" />
                    </div>
                    <span className="text-sm font-medium text-gray-600">{feature}</span>
                  </li>
                ))}
              </ul>
              <a
                href={PLAY_STORE_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="primary-button w-fit text-sm"
              >
                <Download className="mr-2 w-4 h-4" /> Book on App
              </a>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ── DOWNLOAD APP SECTION (Main Push) ── */}
      <section id="download-app-section" className="container mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl shadow-2xl"
          style={{ background: 'linear-gradient(135deg, #111827 0%, #1a2235 100%)' }}
        >
          {/* Ambient glows */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-yellow-400/8 blur-[120px] rounded-full pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-72 h-72 bg-amber-500/5 blur-[100px] rounded-full pointer-events-none" />

          <div className="relative z-10 flex flex-col lg:flex-row items-center gap-0 min-h-[420px]">

            {/* ── LEFT CONTENT ── */}
            <div className="flex-1 text-center lg:text-left p-8 md:p-12 lg:p-14 flex flex-col justify-center">

              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="inline-flex items-center gap-2 self-center lg:self-start px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest mb-6 border"
                style={{
                  background: 'rgba(250,204,21,0.08)',
                  borderColor: 'rgba(250,204,21,0.25)',
                  color: '#FACC15'
                }}
              >
                <Smartphone size={13} />
                Available on Android &amp; iOS
              </motion.div>

              {/* Headline */}
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.15 }}
                className="text-4xl md:text-5xl lg:text-6xl font-black font-display text-white leading-[1.08] mb-5 tracking-tight"
              >
                Download Our
                <br />
                <span className="text-yellow-400">App Now</span>
              </motion.h2>

              {/* Subtitle */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="text-gray-400 text-sm md:text-base font-medium mb-7 leading-relaxed max-w-md mx-auto lg:mx-0"
              >
                Order from your phone in seconds! Track your laundry in real-time,
                schedule pickups, get exclusive app-only deals, and manage
                everything from the palm of your hand.
              </motion.p>

              {/* Feature list */}
              <motion.ul
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.25 }}
                className="space-y-3 mb-8 text-left max-w-xs mx-auto lg:mx-0"
              >
                {[
                  'Real-time order tracking',
                  'Exclusive app-only discounts',
                  'Schedule pickups in one tap',
                  'Secure in-app payments'
                ].map((feat, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-300 text-sm font-medium">
                    <span
                      className="w-5 h-5 rounded-full flex items-center justify-center shrink-0"
                      style={{ background: 'linear-gradient(135deg,#FACC15,#F59E0B)' }}
                    >
                      <ChevronRight className="w-3 h-3 text-gray-900" />
                    </span>
                    {feat}
                  </li>
                ))}
              </motion.ul>

              {/* Store Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="flex justify-center lg:justify-start"
              >
                <StoreButtons variant="dark" />
              </motion.div>
            </div>

            {/* ── RIGHT — Mockup Images ── */}
            <div className="flex-shrink-0 flex items-end justify-center gap-4 px-6 pb-0 pt-8 lg:pt-0 lg:pr-10 overflow-hidden">
              {/* Phone 1 (Android) */}
              <motion.a
                href={PLAY_STORE_LINK}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="relative shrink-0 flex items-end"
                style={{ width: 220 }}
              >
                <img 
                  src="/images/mockup-android.png" 
                  alt="Android App Mockup" 
                  className="w-full h-auto drop-shadow-2xl"
                />
              </motion.a>

              {/* Phone 2 (iOS) */}
              <motion.a
                href={APP_STORE_LINK}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
                className="relative shrink-0 flex items-end"
                style={{ width: 220 }}
              >
                <img 
                  src="/images/mockup-ios.png" 
                  alt="iOS App Mockup" 
                  className="w-full h-auto drop-shadow-2xl"
                />
              </motion.a>
            </div>

          </div>
        </motion.div>
      </section>


      {/* ── REFER & EARN SECTION ── */}
      <section className="container mx-auto px-6 md:px-12 py-20 relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative bg-gray-900 rounded-[3rem] p-8 md:p-16 overflow-hidden text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-12"
        >
          {/* Abstract background shapes */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-400/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

          <div className="relative z-10 max-w-xl">
            <span className="inline-block px-4 py-1.5 bg-yellow-400/10 text-yellow-400 rounded-full text-xs font-bold uppercase tracking-widest mb-6 border border-yellow-400/20">
              LaundryRage Rewards
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-white font-display leading-tight mb-6">
              Love our service? <br /><span className="text-yellow-400">Refer & Earn ₹100</span>
            </h2>
            <p className="text-gray-400 font-medium text-base md:text-lg mb-8 leading-relaxed">
              Invite your friends to LaundryRage. When they complete their first order, both of you get ₹100 credit in your LaundryRage wallets.
            </p>
            <div className="flex flex-wrap gap-4 justify-center md:justify-start">
              <button
                onClick={() => setIsReferModalOpen(true)}
                className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 px-8 py-4 rounded-2xl font-black text-lg shadow-xl shadow-yellow-400/20 transition-all hover:scale-105 active:scale-95"
              >
                Invite Friends
              </button>
              <button
                onClick={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-gray-800 hover:bg-gray-700 text-white px-8 py-4 rounded-2xl font-black text-lg transition-all border border-gray-700"
              >
                How it works
              </button>
            </div>
          </div>

          <div className="relative z-10 shrink-0">
            <div className="w-48 h-48 md:w-64 md:h-64 bg-gradient-to-br from-yellow-400 to-amber-500 rounded-full flex items-center justify-center p-4 shadow-2xl shadow-yellow-400/30">
              <div className="w-full h-full bg-gray-900 rounded-full flex flex-col items-center justify-center text-center p-4">
                <Package className="w-10 h-10 md:w-16 md:h-16 text-yellow-400 mb-2" />
                <span className="text-2xl md:text-4xl font-black text-white font-display">₹100</span>
                <span className="text-[10px] md:text-xs font-bold text-gray-400 uppercase tracking-widest">Bonus Credit</span>
              </div>
            </div>
            {/* Floating badges */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-4 -right-4 bg-white p-3 rounded-2xl shadow-xl border border-gray-100"
            >
              <Sparkles className="w-5 h-5 text-yellow-500" />
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* ── FAQ ACCORDION ── */}
      <section id="faq-section" className="container mx-auto px-6 md:px-12 pb-20 md:pb-28 relative z-10">
        <div className="text-center mb-14 md:mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="section-badge"
          >
            Common Questions
          </motion.span>
          <h2 className="text-3xl md:text-5xl font-extrabold font-display text-gray-900 mb-4 tracking-tight">
            Frequently <span className="gradient-text">Asked</span>
          </h2>
          <p className="text-gray-400 font-medium max-w-lg mx-auto text-base md:text-lg">
            Got questions? We've got answers.
          </p>
        </div>

        <div className="max-w-2xl mx-auto space-y-3">
          {faqs.map((faq, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              className="glass-card bg-white overflow-hidden"
            >
              <button
                id={`faq-${idx}`}
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full text-left p-5 md:p-6 flex items-center justify-between gap-4 hover:bg-gray-50/50 transition-colors"
              >
                <span className="font-bold text-gray-900 text-sm md:text-base">{faq.q}</span>
                <ChevronDown
                  className={`w-5 h-5 text-gray-400 shrink-0 transition-transform duration-300 ${openFaq === idx ? 'rotate-180 text-yellow-500' : ''
                    }`}
                />
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${openFaq === idx ? 'max-h-60' : 'max-h-0'
                  }`}
              >
                <div className="px-5 md:px-6 pb-5 md:pb-6">
                  <p className="text-sm text-gray-500 leading-relaxed font-medium">{faq.a}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── BOTTOM CTA — Final Push ── */}
      <section id="bottom-cta" className="container mx-auto px-6 md:px-12 pb-20 md:pb-28 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center rounded-3xl p-10 md:p-16 relative overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, rgba(250,204,21,0.05), rgba(250,204,21,0.12))',
            border: '1px solid rgba(250,204,21,0.2)'
          }}
        >
          <div className="absolute top-0 left-0 w-40 h-40 bg-yellow-300/10 rounded-full blur-[60px]" />
          <div className="absolute bottom-0 right-0 w-40 h-40 bg-yellow-300/10 rounded-full blur-[60px]" />

          <div className="relative z-10">
            <div className="w-16 h-16 mx-auto mb-6 rounded-2xl flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, #FACC15, #F59E0B)' }}>
              <Smartphone className="w-8 h-8 text-gray-900" />
            </div>

            <h2 className="text-3xl md:text-4xl font-extrabold font-display text-gray-900 mb-3 tracking-tight">
              Ready to get started?
            </h2>
            <p className="text-gray-400 font-medium mb-8 max-w-md mx-auto text-base md:text-lg">
              Download the LaundryRage app now and experience premium
              laundry care at your fingertips.
            </p>

            <div className="flex justify-center">
              <StoreButtons variant="light" />
            </div>

            {/* QR Code for desktop */}
            <button
              onClick={() => setIsQrModalOpen(true)}
              className="hidden md:flex items-center justify-center gap-4 mt-8 hover:scale-105 transition-transform"
            >
              <div className="w-24 h-24 bg-white rounded-2xl p-2 shadow-sm border border-gray-100">
                <img src="/qr-refined.jpg" alt="Scan to download" className="w-full h-full object-contain" />
              </div>
              <p className="text-xs text-gray-400">Scan with your phone camera</p>
            </button>
          </div>
        </motion.div>
      </section>
      {/* ── QR MODAL ── */}
      <AnimatePresence>
        {isQrModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsQrModalOpen(false)}
              className="absolute inset-0 bg-gray-900/80 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-sm bg-white rounded-[2.5rem] p-8 shadow-2xl overflow-hidden"
            >
              <button
                onClick={() => setIsQrModalOpen(false)}
                className="absolute top-6 right-6 p-2 rounded-full bg-gray-100 text-gray-500 hover:text-gray-900 transition-colors"
              >
                <X size={20} />
              </button>

              <div className="text-center">
                <div className="w-20 h-20 bg-yellow-400 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-yellow-400/20">
                  <Smartphone className="w-10 h-10 text-gray-900" />
                </div>
                <h3 className="text-2xl font-black font-display text-gray-900 mb-2">Smart Download</h3>
                <p className="text-gray-500 font-medium text-sm mb-8">
                  Scan the QR code below with your phone camera to automatically open the correct store for your device.
                </p>

                <div className="bg-gray-50 rounded-3xl p-6 border border-gray-100 mb-8">
                  <img
                    src="/qr-refined.jpg"
                    alt="Download QR Code"
                    className="w-full max-w-[240px] mx-auto drop-shadow-xl"
                  />
                </div>

                <div className="flex flex-col gap-3">
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">Available for</p>
                  <div className="flex justify-center gap-6">
                    <div className="flex items-center gap-2 text-gray-900 font-bold text-sm">
                      <div className="w-2 h-2 rounded-full bg-green-500" /> Android
                    </div>
                    <div className="flex items-center gap-2 text-gray-900 font-bold text-sm">
                      <div className="w-2 h-2 rounded-full bg-blue-500" /> iOS
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      {/* ── REFERRAL ROADMAP MODAL ── */}
      <AnimatePresence>
        {isReferModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsReferModalOpen(false)}
              className="absolute inset-0 bg-gray-900/80 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-lg bg-white rounded-[2.5rem] p-8 md:p-10 shadow-2xl overflow-hidden"
            >
              <button
                onClick={() => setIsReferModalOpen(false)}
                className="absolute top-6 right-6 p-2 rounded-full bg-gray-100 text-gray-500 hover:text-gray-900 transition-colors"
              >
                <X size={20} />
              </button>

              <div className="mb-8">
                <div className="w-16 h-16 bg-yellow-400 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-yellow-400/20">
                  <Package className="w-8 h-8 text-gray-900" />
                </div>
                <h3 className="text-2xl md:text-3xl font-black font-display text-gray-900 mb-2">Refer & Earn ₹100</h3>
                <p className="text-gray-500 font-medium text-sm">
                  Follow these simple steps to start earning credits with your friends.
                </p>
              </div>

              {/* Roadmap Steps */}
              <div className="space-y-8 relative">
                {/* Vertical Line */}
                <div className="absolute left-[1.125rem] top-2 bottom-2 w-0.5 bg-gray-100" />

                {[
                  { title: 'Download & Register', desc: 'Get the app and create your account in seconds.', icon: <Download className="w-4 h-4" /> },
                  { title: 'Find Your Code', desc: 'Go to Profile > Refer a Friend to find your unique code.', icon: <Smartphone className="w-4 h-4" /> },
                  { title: 'Share with Friends', desc: 'Send your code via WhatsApp, SMS, or Social Media.', icon: <ArrowRight className="w-4 h-4" /> },
                  { title: 'Friend Orders', desc: 'When they complete their first order, the magic happens!', icon: <Sparkles className="w-4 h-4" /> },
                  { title: 'Get Reward 🎉', desc: 'Both you and your friend get ₹100 in your wallets instantly.', icon: <Package className="w-4 h-4" /> },
                ].map((step, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="flex gap-6 relative z-10"
                  >
                    <div className="w-9 h-9 rounded-full bg-white border-2 border-gray-100 flex items-center justify-center shrink-0 shadow-sm">
                      <div className="text-yellow-500">{step.icon}</div>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 text-sm md:text-base mb-1">{step.title}</h4>
                      <p className="text-gray-400 text-xs md:text-sm font-medium leading-relaxed">{step.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="mt-10 pt-8 border-t border-gray-50 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-center sm:text-left">
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Available on</p>
                  <div className="flex gap-3">
                    <div className="w-6 h-6 rounded bg-gray-900 flex items-center justify-center p-1">
                      <svg viewBox="0 0 24 24" className="w-full h-full" fill="none">
                        <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92z" fill="#4285F4" />
                        <path d="M17.727 8.273L5.504.632A1.002 1.002 0 0 0 3.609 1.814L13.792 12l3.935-3.727z" fill="#EA4335" />
                        <path d="M3.609 22.186A1.002 1.002 0 0 0 5.504 23.368l12.223-7.641-3.935-3.727L3.609 22.186z" fill="#34A853" />
                        <path d="M21.188 10.634l-3.46-2.361-3.936 3.727 3.935 3.727 3.461-2.361a1.249 1.249 0 0 0 0-2.132z" fill="#FBBC04" />
                      </svg>
                    </div>
                    <div className="w-6 h-6 rounded bg-gray-900 flex items-center justify-center p-1">
                      <svg viewBox="0 0 24 24" className="w-full h-full text-white" fill="currentColor">
                        <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                      </svg>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => window.open(PLAY_STORE_LINK, '_blank')}
                  className="w-full sm:w-auto bg-gray-900 text-white px-8 py-3.5 rounded-2xl font-bold text-sm hover:bg-gray-800 transition-all"
                >
                  Download App to Start
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Home;
