"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  ArrowRight,
  X,
  Loader2,
  CheckCircle2,
  CheckCircle,
  GraduationCap,
  Users,
  Repeat,
  ClipboardCheck,
  Target,
  MessageCircle,
  BookOpen,
  Briefcase,
  Plane,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

/* ------------------------------------------------------------------ */
/*  Static content (AR / EN)                                          */
/* ------------------------------------------------------------------ */

const content = {
  brand: { ar: "MIG", en: "MIG" },
  bookNow: { ar: "احجز الآن", en: "Book Now" },

  hero: {
    eyebrow: { ar: "🇩🇪 طريقك الحقيقي لألمانيا يبدأ مع MIG", en: "🇩🇪 Your real path to Germany starts with MIG" },
    title: {
      ar: "تعلّم الألمانية، اجتز امتحان ÖSD بثقة، وسافر",
      en: "Learn German, Pass the ÖSD Exam with Confidence, and Travel",
    },
    subtitle: {
      ar: "افتح باب السفر والدراسة والعمل في 🇩🇪 ألمانيا و🇦🇹 النمسا مع أكبر مجتمع ناجح في مصر. في MIG مش بنديك كورس ألماني وخلاص... إحنا بنجهزك للهدف اللي بدأت عشانه.",
      en: "Open the door to travel, study, and work in 🇩🇪 Germany and 🇦🇹 Austria with Egypt's largest successful community. At MIG, we don't just give you a German course — we prepare you for the goal you started for.",
    },
    cta: { ar: "احجز مكانك الآن", en: "Reserve Your Seat Now" },
  },

  stats: [
    { value: { ar: "آلاف", en: "1000s" }, label: { ar: "طلاب تخرجوا من كورساتنا", en: "of students graduated from our courses" } },
    { value: { ar: "مئات", en: "100s" }, label: { ar: "طلاب اجتازوا امتحان ÖSD بنجاح", en: "of students passed the ÖSD exam" } },
    { value: { ar: "فريق", en: "1" }, label: { ar: "متخصص يرافقك لحد يوم الامتحان", en: "dedicated team with you until exam day" } },
  ],

  about: {
    title: { ar: "من نحن؟", en: "Who We Are" },
    subtitle: { ar: "أكثر من مجرد مركز لتعليم اللغة الألمانية", en: "More than just a German language center" },
    paragraphs: {
      ar: [
        "MIG هو المكان اللي بيبدأ منه حلم آلاف الشباب في السفر إلى 🇩🇪 ألمانيا. من أول يوم هتلاقي فريق فاهم إن هدفك مش تحفظ كلمات... هدفك إنك توصل لألمانيا.",
        "علشان كده بنقدم رحلة تعليمية متكاملة تبدأ من تحديد مستواك، مرورًا بالكورسات، والتدريب العملي، لحد الاستعداد الكامل لاجتياز امتحان ÖSD.",
        "على مدار السنوات الماضية، تخرج آلاف الطلاب من كورسات اللغة الألمانية في MIG، ونجح مئات الطلاب في اجتياز امتحان ÖSD وتحقيق أول خطوة في طريق السفر. لأن نجاحك هو النجاح الحقيقي بالنسبة لنا.",
      ],
      en: [
        "MIG is where thousands of young people's dreams of traveling to 🇩🇪 Germany begin. From day one, you'll find a team that understands your goal isn't to memorize words — it's to reach Germany.",
        "That's why we offer a complete learning journey: from placement testing, through structured courses and practical training, to full readiness for the ÖSD exam.",
        "Over the past years, thousands of students have graduated from MIG's German courses, and hundreds have passed the ÖSD exam — taking their first real step toward travel. Your success is our real success.",
      ],
    },
  },

  whyOsd: {
    title: { ar: "لماذا تحتاج إلى امتحان ÖSD؟", en: "Why Do You Need the ÖSD Exam?" },
    subtitle: { ar: "لأن حلم السفر يبدأ بشهادة معترف بها", en: "Because the dream of traveling starts with a recognized certificate" },
    intro: {
      ar: "إذا كنت تخطط للسفر إلى 🇩🇪 ألمانيا أو 🇦🇹 النمسا، فإثبات مستواك في اللغة الألمانية هو أحد أهم الخطوات. وشهادة ÖSD تعتبر من الشهادات الدولية المعترف بها رسميًا في ألمانيا والنمسا، ويعتمد عليها آلاف المتقدمين لإثبات كفاءتهم اللغوية.",
      en: "If you're planning to travel to 🇩🇪 Germany or 🇦🇹 Austria, proving your German level is one of the most important steps. The ÖSD certificate is an internationally recognized qualification in Germany and Austria, relied on by thousands of applicants to prove their language competence.",
    },
    goals: [
      { icon: BookOpen, ar: "الدراسة", en: "Study" },
      { icon: Briefcase, ar: "العمل", en: "Work" },
      { icon: Users, ar: "لمّ الشمل", en: "Family Reunion" },
      { icon: Plane, ar: "الهجرة", en: "Immigration" },
    ],
    closing: { ar: "فاجتياز امتحان ÖSD يمثل خطوة أساسية على طريق تحقيق هدفك.", en: "Passing the ÖSD exam is a fundamental step toward reaching your goal." },
  },

  whyMig: {
    title: { ar: "لماذا تختار MIG لامتحان ÖSD؟", en: "Why Choose MIG for the ÖSD Exam?" },
    intro: {
      ar: "لأن النجاح في الامتحان لا يبدأ يوم الامتحان... بل يبدأ من طريقة التحضير. في MIG إحنا مش بس مكان تؤدي فيه الامتحان... إحنا المكان اللي يجهزك له بالطريقة الصحيحة.",
      en: "Because success in the exam doesn't begin on exam day — it begins with how you prepare. At MIG we're not just a place where you sit the exam, we're the place that prepares you for it the right way.",
    },
    features: [
      { ar: "تدريب مطابق لنظام الامتحان الحقيقي", en: "Training that mirrors the real exam system" },
      { ar: "Mock Exams تحاكي التجربة الفعلية", en: "Mock exams that simulate the real experience" },
      { ar: "تدريب على إدارة الوقت داخل الامتحان", en: "Practice managing your time during the exam" },
      { ar: "تصحيح احترافي مع معرفة أسباب الأخطاء", en: "Professional grading with clear feedback on mistakes" },
      { ar: "تجهيز كامل لأجزاء القراءة والاستماع والكتابة والمحادثة", en: "Full preparation for reading, listening, writing, and speaking" },
      { ar: "متابعة مستمرة حتى تكون جاهزًا بنسبة كبيرة قبل دخول الامتحان", en: "Continuous follow-up until you're fully ready for exam day" },
    ],
    closing: { ar: "لأن هدفنا ليس أن تدخل الامتحان... بل أن تخرج منه وأنت ناجح.", en: "Our goal isn't just for you to sit the exam — it's for you to walk out having passed it." },
  },

  methodology: {
    title: { ar: "منهجية الدراسة في MIG", en: "The MIG Study Method" },
    subtitle: { ar: "لا نحفظك اللغة... بل نجعلك تستخدمها", en: "We don't make you memorize the language — we make you use it" },
    intro: {
      ar: "أغلب الناس بتتعلم الألماني سنين... لكن أول ما حد يكلمهم بالألماني يقفوا. في MIG المنهج مختلف. من أول يوم هتبدأ تستخدم اللغة بشكل عملي داخل المحاضرات.",
      en: "Most people study German for years... but freeze the moment someone actually speaks to them in it. At MIG, the approach is different. From day one, you start using the language practically in every session.",
    },
    items: [
      { icon: MessageCircle, title: { ar: "التعلم بالممارسة", en: "Learning by Doing" }, desc: { ar: "تتحدث، تستمع، تكتب وتقرأ في كل محاضرة.", en: "You speak, listen, write, and read in every session." } },
      { icon: Users, title: { ar: "مجموعات صغيرة", en: "Small Groups" }, desc: { ar: "لضمان مشاركة كل طالب والحصول على متابعة حقيقية.", en: "To ensure every student participates and gets real attention." } },
      { icon: Repeat, title: { ar: "متابعة مستمرة", en: "Continuous Follow-up" }, desc: { ar: "بنقيس مستواك باستمرار ونعرف نقاط ضعفك ونشتغل عليها.", en: "We continually assess your level and work on your weak points." } },
      { icon: ClipboardCheck, title: { ar: "محاكاة للامتحانات", en: "Exam Simulation" }, desc: { ar: "هتدخل الامتحان الحقيقي وكأنك دخلته قبل كده أكثر من مرة.", en: "You'll walk into the real exam as if you've already taken it before." } },
      { icon: GraduationCap, title: { ar: "مدربين متخصصين", en: "Specialized Trainers" }, desc: { ar: "يعرفون متطلبات الامتحان ويجهزونك لها خطوة بخطوة.", en: "Who know exactly what the exam requires and prepare you step by step." } },
      { icon: Target, title: { ar: "خطة واضحة", en: "A Clear Plan" }, desc: { ar: "كل مستوى له أهداف محددة حتى تصل للمستوى المطلوب بثقة.", en: "Every level has defined goals so you reach where you need to, with confidence." } },
    ],
  },

  whyThousands: {
    title: { ar: "لماذا يختارنا آلاف الطلاب؟", en: "Why Do Thousands of Students Choose Us?" },
    intro: { ar: "لأننا لا نقدم كورسًا فقط... بل نقدم رحلة كاملة نحو 🇩🇪 ألمانيا.", en: "Because we don't just offer a course... we offer a complete journey to 🇩🇪 Germany." },
    points: [
      { ar: "منهج احترافي", en: "A professional curriculum" },
      { ar: "محاضرين متخصصين", en: "Specialized instructors" },
      { ar: "متابعة حقيقية", en: "Real, ongoing follow-up" },
      { ar: "تجهيز كامل لامتحان ÖSD", en: "Full preparation for the ÖSD exam" },
      { ar: "سجل نجاح يضم آلاف الخريجين ومئات الناجحين في الامتحان", en: "A track record of thousands of graduates and hundreds of exam passers" },
    ],
  },

  fitCheck: {
    title: { ar: "هل MIG مناسبة لك؟", en: "Is MIG Right for You?" },
    items: [
      { ar: "تبدأ الألماني من الصفر", en: "You're starting German from zero" },
      { ar: "تريد السفر إلى 🇩🇪 ألمانيا", en: "You want to travel to 🇩🇪 Germany" },
      { ar: "تريد الدراسة في الخارج", en: "You want to study abroad" },
      { ar: "تبحث عن فرصة عمل", en: "You're looking for a job opportunity" },
      { ar: "تستعد لامتحان ÖSD", en: "You're preparing for the ÖSD exam" },
      { ar: "تريد تحسين مستواك الحالي", en: "You want to improve your current level" },
    ],
    closing: { ar: "فأنت في المكان الصحيح.", en: "Then you're in the right place." },
  },

  finalCta: {
    title: { ar: "ابدأ رحلتك اليوم", en: "Start Your Journey Today" },
    subtitle: {
      ar: "ألمانيا أقرب مما تتخيل... والخطوة الأولى تبدأ الآن. لا تؤجل حلمك. ابدأ بتحديد مستواك، واختر الكورس المناسب، واستعد لاجتياز امتحان ÖSD مع فريق ساعد بالفعل آلاف الطلاب على بدء رحلتهم.",
      en: "Germany is closer than you think... and the first step starts now. Don't postpone your dream. Take a placement test, choose the right course, and prepare for the ÖSD exam with a team that has already helped thousands of students start their journey.",
    },
    button: { ar: "احجز الآن", en: "Book Now" },
    note: { ar: "وسيقوم أحد مستشارينا بالتواصل معك لاختيار أفضل خطة تناسب هدفك.", en: "One of our advisors will contact you to choose the best plan for your goal." },
  },

  form: {
    title: { ar: "سجّل اهتمامك", en: "Register Your Interest" },
    desc: { ar: "اترك بياناتك وسيتواصل معك فريقنا لتحديد أقرب موعد لبدء رحلتك.", en: "Leave your details and our team will contact you to schedule the start of your journey." },
    name: { ar: "الاسم *", en: "Name *" },
    phone: { ar: "رقم الهاتف *", en: "Phone *" },
    serviceType: { ar: "نوع الخدمة *", en: "Service Type *" },
    courseBooking: { ar: "حجز كورسات", en: "Course Booking" },
    osdExam: { ar: "امتحان OSD", en: "OSD Exam" },
    submit: { ar: "إرسال", en: "Submit" },
    fillAll: { ar: "يرجى ملء جميع الحقول", en: "Please fill all fields" },
    error: { ar: "حدث خطأ", en: "An error occurred" },
    networkError: { ar: "خطأ في الشبكة", en: "Network error." },
    received: { ar: "تم الاستلام", en: "Received" },
    receivedDesc: { ar: "سنتواصل معك قريباً", en: "We will contact you shortly" },
  },
};

function t(field: { ar: string; en: string }, lang: string) {
  return lang === "ar" ? field.ar : field.en;
}

/* ------------------------------------------------------------------ */
/*  Shared UI                                                          */
/* ------------------------------------------------------------------ */

const LanguageToggle = ({ language, onToggle }: { language: string; onToggle: () => void }) => (
  <button
    onClick={onToggle}
    className="shrink-0 px-3 md:px-4 py-1.5 md:py-2 text-[10px] md:text-xs font-bold uppercase tracking-widest border border-white/20 hover:bg-white hover:text-black transition-colors duration-300 rounded-md text-white"
  >
    {language === "ar" ? "EN" : "AR"}
  </button>
);

function RegisterInterestForm({ language, onSuccess }: { language: string; onSuccess: () => void }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [serviceType, setServiceType] = useState<"COURSE_BOOKING" | "OSD_EXAM" | "">("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !serviceType) {
      setError(t(content.form.fillAll, language));
      return;
    }
    setError("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), phone: phone.trim(), serviceType }),
      });
      if (!res.ok) {
        setError(t(content.form.error, language));
        setSubmitting(false);
        return;
      }
      setDone(true);
      onSuccess();
    } catch {
      setError(t(content.form.networkError, language));
      setSubmitting(false);
    }
  };

  if (done)
    return (
      <div className="text-center py-8">
        <CheckCircle2 className="w-11 h-11 text-white mx-auto mb-4" />
        <p className="text-white font-bold text-base">{t(content.form.received, language)}</p>
        <p className="text-gray-400 text-sm mt-2">{t(content.form.receivedDesc, language)}</p>
      </div>
    );

  return (
    <form onSubmit={handleSubmit} className="space-y-3.5">
      {error && <div className="p-3 bg-red-500/10 border border-red-500/40 text-red-400 text-sm rounded-md">{error}</div>}
      <div>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder={t(content.form.name, language)}
          className="w-full p-3 md:p-3.5 bg-transparent border border-white/20 text-white outline-none focus:border-white transition-colors duration-300 rounded-md text-sm"
        />
      </div>
      <div>
        <input
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder={t(content.form.phone, language)}
          className="w-full p-3 md:p-3.5 bg-transparent border border-white/20 text-white outline-none focus:border-white transition-colors duration-300 rounded-md text-sm"
        />
      </div>
      <div>
        <select
          value={serviceType}
          onChange={(e) => setServiceType(e.target.value as "COURSE_BOOKING" | "OSD_EXAM" | "")}
          className="w-full p-3 md:p-3.5 bg-transparent border border-white/20 text-white outline-none focus:border-white transition-colors duration-300 rounded-md text-sm"
        >
          <option value="" disabled className="bg-[#0a0a0a] text-gray-500">{t(content.form.serviceType, language)}</option>
          <option value="COURSE_BOOKING" className="bg-[#0a0a0a] text-white">{t(content.form.courseBooking, language)}</option>
          <option value="OSD_EXAM" className="bg-[#0a0a0a] text-white">{t(content.form.osdExam, language)}</option>
        </select>
      </div>
      <button
        type="submit"
        disabled={submitting}
        className="w-full font-bold uppercase tracking-widest py-3 md:py-3.5 bg-white text-black flex items-center justify-center gap-3 hover:bg-gray-200 transition-colors duration-300 disabled:opacity-50 rounded-md text-sm"
      >
        {submitting ? <Loader2 className="w-5 h-5 animate-spin" /> : <>{t(content.form.submit, language)} <ArrowRight className="w-4 h-4" /></>}
      </button>
    </form>
  );
}

function RegisterInterestModal({ isOpen, onClose, language }: { isOpen: boolean; onClose: () => void; language: string }) {
  if (!isOpen) return null;
  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 md:p-6"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="relative w-full max-w-md border border-white/20 p-6 md:p-9 bg-[#0a0a0a] rounded-xl shadow-2xl shadow-black/60">
        <button onClick={onClose} aria-label="Close" className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors p-2 rounded-md">
          <X className="w-5 h-5" />
        </button>
        <h3 className="text-xl md:text-2xl font-black mb-2 text-white uppercase">{t(content.form.title, language)}</h3>
        <div className="w-10 h-1 bg-white mb-6 rounded-full"></div>
        <RegisterInterestForm language={language} onSuccess={onClose} />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Sections                                                           */
/* ------------------------------------------------------------------ */
function Hero({ language, onOpenModal }: { language: string; onOpenModal: () => void }) {
  return (
    <section className="gsap-hero-section relative h-[62vh] md:h-[78vh] min-h-[420px] w-full flex items-center justify-start overflow-hidden bg-[#0a0a0a]">
      {/* Background image */}
      <Image
        src="/hero.jpeg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* signature mark: faint outline type in the background */}
      <span
        aria-hidden
        className="gsap-hero-mark pointer-events-none select-none absolute -right-10 md:right-0 top-1/2 -translate-y-1/2 text-[28vw] md:text-[22vw] font-black text-transparent leading-none z-[1]"
        style={{ WebkitTextStroke: "1px rgba(255,255,255,0.12)" }}
      >
        ÖSD
      </span>

      {/* Dark overlay for readability over the photo */}
      <div className="absolute inset-0 bg-black/60" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/70 to-[#0a0a0a]/40" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 md:px-8">
        {/* الباقي زي ما هو بالظبط */}
        <div className="border-l-4 md:border-l-[6px] border-white rounded-r-sm pl-4 md:pl-7 py-2 max-w-3xl">
          <span className="gsap-fade uppercase tracking-[0.25em] md:tracking-[0.4em] text-[10px] md:text-xs font-bold mb-4 block text-gray-300">
            {t(content.hero.eyebrow, language)}
          </span>
          <h1 className="gsap-title text-3xl sm:text-4xl md:text-6xl font-black tracking-tight uppercase text-white leading-[1.15] mb-5 md:mb-7">
            {t(content.hero.title, language)}
          </h1>
          <p className="gsap-fade text-sm md:text-lg text-gray-300 leading-relaxed max-w-2xl">{t(content.hero.subtitle, language)}</p>
          <button
            onClick={onOpenModal}
            className="gsap-fade inline-flex items-center gap-3 mt-8 md:mt-10 px-7 md:px-9 py-3 md:py-3.5 bg-white text-black font-black uppercase tracking-widest hover:bg-gray-200 transition-colors rounded-md text-xs md:text-sm"
          >
            {t(content.hero.cta, language)} <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
function StatsBar({ language }: { language: string }) {
  return (
    <section className="max-w-6xl mx-auto px-4 md:px-8 -mt-8 md:-mt-14 relative z-20 mb-10 md:mb-20">
      <div className="gsap-stagger-group grid grid-cols-1 sm:grid-cols-3 gap-px bg-white/10 border border-white/20 rounded-xl overflow-hidden">
        {content.stats.map((item, i) => (
          <div key={i} className="gsap-stagger-item p-6 md:p-8 bg-[#0a0a0a] flex flex-col justify-center items-center text-center hover:bg-white/[0.03] transition-colors">
            <div className="font-black text-white text-2xl md:text-4xl mb-2 tracking-tight">{t(item.value, language)}</div>
            <div className="text-[10px] md:text-xs text-gray-400 uppercase tracking-[0.15em]">{t(item.label, language)}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function About({ language }: { language: string }) {
  const paragraphs = language === "ar" ? content.about.paragraphs.ar : content.about.paragraphs.en;
  return (
    <section className="max-w-7xl mx-auto px-4 md:px-8 mb-10 md:mb-20">
      <div className="max-w-4xl">
        <div className="flex items-center justify-between mb-2">
          <h2 className="gsap-title text-xl md:text-3xl font-black text-white uppercase tracking-wider">{t(content.about.title, language)}</h2>
        </div>
        <p className="gsap-fade text-gray-500 text-sm md:text-base uppercase tracking-widest mb-6 md:mb-8">{t(content.about.subtitle, language)}</p>
        <div className="gsap-stagger-group space-y-4 md:space-y-5 text-gray-300 leading-relaxed text-base md:text-lg">
          {paragraphs.map((p, i) => (
            <p key={i} className="gsap-stagger-item">{p}</p>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyOsd({ language }: { language: string }) {
  return (
    <section className="max-w-7xl mx-auto px-4 md:px-8 mb-10 md:mb-20">
      <div className="flex items-center justify-between mb-2">
        <h2 className="gsap-title text-xl md:text-3xl font-black text-white uppercase tracking-wider">{t(content.whyOsd.title, language)}</h2>
        <div className="hidden md:block h-px bg-white/20 flex-1 ml-8"></div>
      </div>
      <p className="gsap-fade text-gray-500 text-sm md:text-base uppercase tracking-widest mb-6 md:mb-8">{t(content.whyOsd.subtitle, language)}</p>
      <p className="gsap-fade text-gray-400 leading-relaxed text-sm md:text-base mb-8 md:mb-10 max-w-4xl">{t(content.whyOsd.intro, language)}</p>

      <div className="gsap-stagger-group grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 border border-white/20 rounded-xl overflow-hidden mb-6 md:mb-8">
        {content.whyOsd.goals.map((g, i) => {
          const Icon = g.icon;
          return (
            <div key={i} className="gsap-stagger-item p-6 md:p-8 bg-[#0a0a0a] flex flex-col items-center justify-center gap-3 text-center hover:bg-white/[0.03] transition-colors">
              <Icon className="w-6 h-6 text-white" />
              <span className="text-xs md:text-sm font-bold text-gray-200 uppercase tracking-wide">{t({ ar: g.ar, en: g.en }, language)}</span>
            </div>
          );
        })}
      </div>
      <p className="gsap-fade text-gray-300 font-bold text-sm md:text-base">{t(content.whyOsd.closing, language)}</p>
    </section>
  );
}

function WhyMig({ language }: { language: string }) {
  return (
    <section className="max-w-7xl mx-auto px-4 md:px-8 mb-10 md:mb-20">
      <div className="flex items-center justify-between mb-5 md:mb-8">
        <h2 className="gsap-title text-xl md:text-3xl font-black text-white uppercase tracking-wider">{t(content.whyMig.title, language)}</h2>
        <div className="hidden md:block h-px bg-white/20 flex-1 ml-8"></div>
      </div>
      <p className="gsap-fade text-gray-400 leading-relaxed text-sm md:text-base mb-8 md:mb-10 max-w-4xl">{t(content.whyMig.intro, language)}</p>

      <div className="gsap-stagger-group grid grid-cols-1 md:grid-cols-2 gap-px bg-white/10 border border-white/20 rounded-xl overflow-hidden mb-6 md:mb-8">
        {content.whyMig.features.map((f, i) => (
          <div key={i} className="gsap-stagger-item flex items-center gap-4 p-5 bg-[#0a0a0a] hover:bg-white/[0.03] transition-colors">
            <CheckCircle className="w-5 h-5 text-white shrink-0" />
            <span className="text-sm md:text-base font-bold text-gray-200">{t(f, language)}</span>
          </div>
        ))}
      </div>
      <p className="gsap-fade text-gray-300 font-bold text-sm md:text-base">{t(content.whyMig.closing, language)}</p>
    </section>
  );
}

function Methodology({ language }: { language: string }) {
  return (
    <section className="max-w-7xl mx-auto px-4 md:px-8 mb-10 md:mb-20">
      <div className="flex items-center justify-between mb-2">
        <h2 className="gsap-title text-xl md:text-3xl font-black text-white uppercase tracking-wider">{t(content.methodology.title, language)}</h2>
        <div className="hidden md:block h-px bg-white/20 flex-1 ml-8"></div>
      </div>
      <p className="gsap-fade text-gray-500 text-sm md:text-base uppercase tracking-widest mb-6 md:mb-8">{t(content.methodology.subtitle, language)}</p>
      <p className="gsap-fade text-gray-400 leading-relaxed text-sm md:text-base mb-8 md:mb-10 max-w-4xl">{t(content.methodology.intro, language)}</p>

      <div className="gsap-stagger-group grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/10 border border-white/20 rounded-xl overflow-hidden">
        {content.methodology.items.map((item, i) => {
          const Icon = item.icon;
          return (
            <div key={i} className="gsap-stagger-item flex gap-4 md:gap-5 items-start p-6 md:p-8 bg-[#0a0a0a] hover:bg-white/[0.03] transition-colors">
              <Icon className="w-5 h-5 text-white mt-1 shrink-0" />
              <div>
                <h4 className="font-bold text-white text-base md:text-lg mb-2 uppercase tracking-wide">{t(item.title, language)}</h4>
                <p className="text-gray-400 text-sm md:text-base leading-relaxed">{t(item.desc, language)}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function WhyThousands({ language }: { language: string }) {
  return (
    <section className="max-w-7xl mx-auto px-4 md:px-8 mb-10 md:mb-20">
      <div className="flex items-center justify-between mb-5 md:mb-8">
        <h2 className="gsap-title text-xl md:text-3xl font-black text-white uppercase tracking-wider">{t(content.whyThousands.title, language)}</h2>
        <div className="hidden md:block h-px bg-white/20 flex-1 ml-8"></div>
      </div>
      <p className="gsap-fade text-gray-400 leading-relaxed text-sm md:text-base mb-8 md:mb-10 max-w-3xl">{t(content.whyThousands.intro, language)}</p>
      <div className="gsap-stagger-group grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5">
        {content.whyThousands.points.map((p, i) => (
          <div key={i} className="gsap-stagger-item flex items-center gap-3 border border-white/20 bg-[#111] rounded-xl p-5">
            <CheckCircle className="w-5 h-5 text-white shrink-0" />
            <span className="text-sm md:text-base text-gray-200 font-bold">{t(p, language)}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function FinalCta({ language, onOpenModal }: { language: string; onOpenModal: () => void }) {
  return (
    <section className="max-w-7xl mx-auto px-4 md:px-8 mb-10 md:mb-20">
      <div className="border border-white/20 bg-[#111] p-8 md:p-14 lg:p-20 text-center rounded-2xl">
        <h2 className="gsap-title text-2xl md:text-4xl font-black mb-4 md:mb-5 text-white uppercase tracking-tight">{t(content.finalCta.title, language)}</h2>
        <div className="w-14 h-1 bg-white mx-auto mb-6 md:mb-7 rounded-full"></div>
        <p className="gsap-fade text-gray-400 text-sm md:text-base mb-3 max-w-2xl mx-auto">{t(content.finalCta.subtitle, language)}</p>
        <p className="gsap-fade text-gray-500 text-xs md:text-sm mb-8 md:mb-10 max-w-2xl mx-auto">{t(content.finalCta.note, language)}</p>
        <button
          onClick={onOpenModal}
          className="gsap-fade inline-flex items-center gap-3 px-8 md:px-10 py-3.5 md:py-4 bg-white text-black font-black uppercase tracking-widest hover:bg-gray-200 transition-colors rounded-md text-sm"
        >
          {t(content.finalCta.button, language)} <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function MigLandingPage({ initialLanguage = "ar" }: { initialLanguage?: "ar" | "en" }) {
  const [language, setLanguage] = useState(initialLanguage);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const mainRef = useRef<HTMLElement | null>(null);
  const railLineRef = useRef<HTMLDivElement | null>(null);
  const railMarkerRef = useRef<HTMLDivElement | null>(null);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);
  const toggleLanguage = () => setLanguage((prev) => (prev === "ar" ? "en" : "ar"));

  useEffect(() => {
    const timer = setTimeout(() => setIsModalOpen(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  }, [language]);

  // GSAP scroll choreography. Everything is scoped in one place so the
  // rest of the sections stay plain markup with a few marker classes:
  //   .gsap-title          -> headline "curtain" wipe reveal
  //   .gsap-fade           -> simple rise + fade for standalone text/buttons
  //   .gsap-stagger-group  -> container whose .gsap-stagger-item children
  //                           pop in with a staggered offset
  // Plus the "journey rail": a vertical travel line + plane that moves
  // from "start" to "Germany" as the whole page is scrolled — the
  // signature moment, tying the scroll itself to the page's own pitch.
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const dir = document.documentElement.dir === "rtl" ? "rtl" : "ltr";

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // Journey rail — desktop only, tracks total scroll of <main>
      mm.add("(min-width: 1024px)", () => {
        const line = railLineRef.current;
        const marker = railMarkerRef.current;
        const main = mainRef.current;
        if (!line || !marker || !main) return;

        gsap.set(marker, { xPercent: -50, yPercent: -50, top: "0%" });

        const st = ScrollTrigger.create({
          trigger: main,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.6,
          onUpdate: (self) => {
            const p = self.progress;
            const wobble = Math.sin(p * Math.PI * 10) * 9;
            gsap.set(line, { scaleY: p });
            gsap.set(marker, {
              top: `${p * 100}%`,
              x: wobble,
              rotate: 180 + Math.sin(p * Math.PI * 10) * 22,
            });
          },
        });

        return () => st.kill();
      });

      // Headline curtain wipe — direction aware so it opens the way the
      // reader's eye naturally moves in AR (right→left) vs EN (left→right)
      gsap.utils.toArray<HTMLElement>(".gsap-title").forEach((el) => {
        const from = dir === "rtl" ? "inset(0 0% 0 100%)" : "inset(0 100% 0 0%)";
        gsap.fromTo(
          el,
          { clipPath: from, opacity: 0.5 },
          {
            clipPath: "inset(0 0% 0 0%)",
            opacity: 1,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 85%" },
          }
        );
      });

      // Simple rise + fade
      gsap.utils.toArray<HTMLElement>(".gsap-fade").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 22, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: "power2.out",
            scrollTrigger: { trigger: el, start: "top 90%" },
          }
        );
      });

      // Staggered pop-in for grids/lists
      gsap.utils.toArray<HTMLElement>(".gsap-stagger-group").forEach((group) => {
        const items = group.querySelectorAll(".gsap-stagger-item");
        if (!items.length) return;
        gsap.fromTo(
          items,
          { y: 28, opacity: 0, scale: 0.95 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.65,
            ease: "power3.out",
            stagger: 0.06,
            scrollTrigger: { trigger: group, start: "top 85%" },
          }
        );
      });

      // Hero background mark drifts and fades as the reader leaves the hero
      const heroMark = document.querySelector(".gsap-hero-mark");
      const heroSection = document.querySelector(".gsap-hero-section");
      if (heroMark && heroSection) {
        gsap.to(heroMark, {
          yPercent: 30,
          opacity: 0.35,
          ease: "none",
          scrollTrigger: { trigger: heroSection, start: "top top", end: "bottom top", scrub: true },
        });
      }
    });

    return () => {
      ctx.revert();
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, [language]);

  return (
    <div
      className="min-h-screen text-white font-sans bg-[#0a0a0a] selection:bg-white selection:text-black"
      dir={language === "ar" ? "rtl" : "ltr"}
    >
      <nav className="sticky top-0 z-50 border-b border-white/20 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 md:h-20 flex justify-between items-center gap-4">
          <span className="font-black text-sm md:text-xl tracking-[0.15em] uppercase text-white truncate">
            <Image src="/logo.jpeg" width={50} height={50} alt="MIG Logo"/>
          </span>
          <div className="flex items-center gap-3 md:gap-5">
            <LanguageToggle language={language} onToggle={toggleLanguage} />
            <button
              onClick={openModal}
              className="shrink-0 px-4 md:px-7 py-2 md:py-2.5 text-[10px] md:text-xs font-bold uppercase tracking-widest bg-white text-black hover:bg-gray-200 transition-colors rounded-md"
            >
              {t(content.bookNow, language)}
            </button>
          </div>
        </div>
      </nav>

      <RegisterInterestModal isOpen={isModalOpen} onClose={closeModal} language={language} />

      {/* Journey rail: the reader's own scroll traces the route from
          "start" to "Germany" — a plane travels the line as they read. */}
      <div className="hidden lg:flex flex-col items-center fixed top-28 bottom-14 left-6 z-30 pointer-events-none w-6">
        <span
          className="text-[13px] tracking-[0.3em] uppercase text-gray-500 mb-3"
          style={{ writingMode: "vertical-rl" }}
        >
          {language === "ar" ? "البداية" : "Start"}
        </span>
        <div className="relative flex-1 w-px bg-white/10">
          <div ref={railLineRef} className="absolute top-0 left-0 w-full h-full bg-linear-to-b from-white/60 to-white origin-top scale-y-0" />
          <div ref={railMarkerRef} className="absolute left-0 top-0 w-4 h-4 text-white">
            <Plane className="w-4 h-4" />
          </div>
        </div>
        <span
          className="text-[13px] tracking-[0.3em] uppercase text-gray-300 mt-3"
          style={{ writingMode: "vertical-rl" }}
        >
          🇩🇪 {language === "ar" ? "ألمانيا" : "Germany"}
        </span>
      </div>

      <main ref={mainRef}>
        <Hero language={language} onOpenModal={openModal} />
        <StatsBar language={language} />
        <About language={language} />
        <WhyOsd language={language} />
        <WhyMig language={language} />
        <Methodology language={language} />
        <WhyThousands language={language} />
        {/* <FitCheck language={language} onOpenModal={openModal} /> */}
        <FinalCta language={language} onOpenModal={openModal} />
      </main>
    </div>
  );
}