import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import juLogo from "./assets/ju.png";
import abInbevLogo from "./assets/abinbev.png";
import myPhoto from "./assets/me.png";
import solarDashboardImage from "./assets/solar-dashboard.png";
import izmirLogo from "./assets/izmir.png";
import iiscLogo from "./assets/iisc.png";
import iimLogo from "./assets/iim.png";
import { Project01 } from "./project01";
import {Project03}  from "./project03";
import CertificationsCarousel from "./CertificationsCarousel";
import LeadershipCarousel from "./LeadershipCarousel";


gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);


gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const nameRef = useRef(null);
  const textRef = useRef(null);

  const [current, setCurrent] = useState(8000);
const [cooling, setCooling] = useState(0.7);

const thermalActive = current > 7000 && cooling < 0.8;
const specificEnergy = thermalActive ? 82.9 : 78.5;

  const [flow, setFlow] = useState(245);
  const [power, setPower] = useState(18);
  const [safety, setSafety] = useState(60);


  const researchTitleRef = useRef(null);
  const cardsRef = useRef([]);

  const projectSectionRef = useRef(null);
  const uValueRef = useRef(null);
  const dpRef = useRef(null);
  const costRef = useRef(null);
  const metricCardsRef = useRef([]);

  const [activeRoute, setActiveRoute] = useState("h2");

  const [year, setYear] = useState(2030);
  const pathwayStrength = {
  ccus: Math.max(0, 1 - (year - 2025) / 20),      // fades after 2040
  hybrid: Math.exp(-Math.pow((year - 2032) / 7, 2)), // peaks ~2032
  h2: Math.min(1, (year - 2030) / 15),            // dominates post-2045
};

  const timelineRef = useRef(null);
  const timelineLineRef = useRef(null);
  const timelineItemsRef = useRef([]);

  const publicationRef = useRef(null);

  const heroSectionRef = useRef(null);
  const skillsRef = useRef(null);

  const cursorRef = useRef(null);

  const project2Ref = useRef(null);
  const pipelineCardsRef = useRef([]);
  const selectedDesignRef = useRef(null);

  const certifications = [
  {
    title: "Machine Learning Specialization",
    issuer: "Stanford Online",
    date: "Mar 2025",
    image: "/certificates/ml-specialization.png",
    link: "https://coursera.org/verify/F6XLC63PI9XH",
  },
  {
    title: "Unsupervised Learning, Recommenders, RL",
    issuer: "Stanford Online",
    date: "Mar 2025",
    image: "/certificates/unsupervised-rl.png",
    link: "https://coursera.org/verify/M4G9BP49QCPC",
  },
  {
    title: "Advanced Learning Algorithms",
    issuer: "Stanford Online",
    date: "Dec 2024",
    image: "/certificates/advanced-algos.png",
    link: "https://coursera.org/verify/DTZTW27XI5RX",
  },
  {
    title: "Introduction to Graph Algorithms",
    issuer: "IISc Bangalore",
    date: "Oct 2024",
    image: "/certificates/graph-algos.png",
    link: "https://archive.nptel.ac.in/noc/Ecertificate/?q=NPTEL24CS70S33920025502651252",
  },
  {
    title: "Introduction to Machine Learning",
    issuer: "IIT Kharagpur",
    date: "Oct 2024",
    image: "/certificates/iit-ml.png",
    link: "https://archive.nptel.ac.in/noc/Ecertificate/?q=NPTEL24CS81S43920053802651252",
  },
  {
    title: "Python for Data Science",
    issuer: "IIT Madras",
    date: "Oct 2024",
    image: "/certificates/python-ds.png",
    link: "https://archive.nptel.ac.in/noc/Ecertificate/?q=NPTEL24CS68S13920012202651252",
  },
];


  const feasibleWidth = Math.max(120, power * 8);
const feasibleHeight = Math.max(80, safety * 1.2);

const feasiblePath = `
  M80 ${260 - feasibleHeight}
  Q200 ${240 - feasibleHeight} ${80 + feasibleWidth} 160
  L${80 + feasibleWidth} 260
  L80 260 Z
`;

const cx = 80 + ((flow - 180) / 140) * feasibleWidth;
const cy = 260 - feasibleHeight * 0.6;



  const scrollToSection = (id) => {
  gsap.to(window, {
    duration: 1.2,
    scrollTo: { y: `#${id}`, offsetY: 40 },
    ease: "power3.inOut",
  });
};

function Slider({ label, unit, min, max, value, onChange }) {
  return (
    <div>
      <label className="block text-sm text-white/70 mb-2">
        {label}
      </label>

      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full accent-cyan-400"
      />

      <div className="mt-1 text-xs text-white/40">
        {value} {unit}
      </div>
    </div>
  );
}



const experiences = [
  {
    org: "Indian Institute of Management, Ranchi",
    role: "Remote Research Intern",
    period: "Dec 2024 – Feb 2025",
    position: "up",
    points: [
      "LSTM and GNN-based models for cybersecurity risk forecasting",
      "Feature extraction, anomaly scoring, attention pipelines",
    ],
  },
  {
    org: "Izmir Institute of Technology, Türkiye",
    role: "Research Assistant",
    period: "Mar 2025 – Present",
    position: "down",
    points: [
      "Physics-informed neural networks for kinetics and PBEs",
      "ODE constraints, conservation laws, equilibrium enforcement",
    ],
  },
  {
    org: "Indian Institute of Science, Bangalore",
    role: "Summer Research Intern",
    period: "June – July 2025",
    position: "up",
    points: [
      "Top 1% nationwide (fully funded NPTEL internship)",
      "Graph-based optimization (MST) for engineering systems",
    ],
  },
];


useEffect(() => {
  // ===============================
  // GLOBAL GSAP CONFIG
  // ===============================
  gsap.defaults({
    ease: "power3.out",
    duration: 0.8,
  });

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (prefersReducedMotion) return;

  // ===============================
  // HERO — ENTRY
  // ===============================
  gsap.from(nameRef.current, {
    y: 120,
    opacity: 0,
    duration: 1.2,
  });

  // Subtle parallax drift on scroll
  gsap.to(nameRef.current, {
    yPercent: -4,
    ease: "none",
    scrollTrigger: {
      trigger: heroSectionRef.current,
      start: "top top",
      end: "bottom top",
      scrub: true,
    },
  });

  // ===============================
  // HERO — SCROLL OUT
  // ===============================
  gsap.fromTo(
    [nameRef.current, textRef.current],
    { opacity: 1, y: 0 },
    {
      opacity: 0,
      y: -40,
      scrollTrigger: {
        trigger: heroSectionRef.current,
        start: "bottom top",
        end: "bottom+=200 top",
        scrub: true,
      },
    }
  );

  // ===============================
  // RESEARCH TITLE
  // ===============================
  gsap.from(researchTitleRef.current, {
    opacity: 0,
    y: 30,
    scrollTrigger: {
      trigger: researchTitleRef.current,
      start: "top 85%",
    },
  });

  // ===============================
  // RESEARCH CARDS
  // ===============================
  gsap.from(cardsRef.current, {
    opacity: 0,
    y: 40,
    stagger: 0.2,
    scrollTrigger: {
      trigger: cardsRef.current[0],
      start: "top 80%",
    },
  });

  // ===============================
  // FLAGSHIP METRICS — COUNT UP
  // ===============================
  if (uValueRef.current && dpRef.current && costRef.current) {
    gsap.fromTo(
      [uValueRef.current, dpRef.current, costRef.current],
      { innerText: 0 },
      {
        innerText: (i) => [720, 30, 8500][i],
        duration: 1.6,
        snap: { innerText: 1 },
        stagger: 0.25,
        scrollTrigger: {
          trigger: projectSectionRef.current,
          start: "top 70%",
        },
      }
    );
  }

  // ===============================
  // METRIC CARD HOVER (PHYSICAL)
  // ===============================
  metricCardsRef.current.forEach((card) => {
    const number = card.querySelector(".metric-number");
    if (!number) return;

    const enter = () => {
      gsap.to(card, {
        y: -6,
        boxShadow: "0 20px 40px rgba(0,0,0,0.12)",
        duration: 0.25,
      });
      gsap.to(number, { scale: 1.08, duration: 0.25 });
    };

    const leave = () => {
      gsap.to(card, { y: 0, boxShadow: "none", duration: 0.25 });
      gsap.to(number, { scale: 1, duration: 0.25 });
    };

    card.addEventListener("mouseenter", enter);
    card.addEventListener("mouseleave", leave);

    return () => {
      card.removeEventListener("mouseenter", enter);
      card.removeEventListener("mouseleave", leave);
    };
  });

  // ===============================
  // EXPERIENCE TIMELINE — LINE
  // ===============================
  gsap.fromTo(
    timelineLineRef.current,
    { scaleY: 0 },
    {
      scaleY: 1,
      transformOrigin: "top",
      scrollTrigger: {
        trigger: timelineRef.current,
        start: "top 70%",
      },
    }
  );

  // ===============================
  // EXPERIENCE ITEMS (DIRECTIONAL)
  // ===============================
  gsap.from(timelineItemsRef.current, {
    opacity: 0,
    y: (i) => (i % 2 === 0 ? 30 : -30),
    stagger: 0.2,
    scrollTrigger: {
      trigger: timelineRef.current,
      start: "top 65%",
    },
  });

  // ===============================
  // PUBLICATION PANEL
  // ===============================
  gsap.from(publicationRef.current, {
    opacity: 0,
    y: 24,
    scrollTrigger: {
      trigger: publicationRef.current,
      start: "top 80%",
    },
  });

  // ===============================
  // SKILLS — STRUCTURED REVEAL
  // ===============================
  if (skillsRef.current) {
    gsap.from(skillsRef.current.children, {
      opacity: 0,
      y: 20,
      stagger: 0.15,
      scrollTrigger: {
        trigger: skillsRef.current,
        start: "top 80%",
      },
    });
  }

  

  // ===============================
  // CUSTOM CURSOR (UNCHANGED, SAFE)
  // ===============================
  const cursor = cursorRef.current;
  if (!cursor) return;

  let mouseX = 0;
  let mouseY = 0;

  const moveCursor = (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  };

  window.addEventListener("mousemove", moveCursor);

  const tick = () => {
    gsap.to(cursor, {
      x: mouseX - 8,
      y: mouseY - 8,
      duration: 0.15,
      ease: "power3.out",
    });
  };

  gsap.ticker.add(tick);

  // ===============================
  // CLEANUP
  // ===============================
  return () => {
    window.removeEventListener("mousemove", moveCursor);
    gsap.ticker.remove(tick);
    ScrollTrigger.getAll().forEach((t) => t.kill());
  };
}, []);




  

   return (
    <div className="bg-[#f6f7f9]">

    {/* Custom cursor */}
<div
  ref={cursorRef}
  className="
    fixed
    top-0 left-0
    w-4 h-4
    rounded-full
    bg-white
    pointer-events-none
    z-[9999]
    mix-blend-difference
  "
/>

      {/* ================= HERO ================= */}
<section
  ref={heroSectionRef}
  className="h-screen relative overflow-hidden bg-[#0b0b0c] text-white"
>
  

  {/* ================= TOP RIGHT NAV ================= */}
<nav className="absolute top-10 right-10 flex gap-12 text-xl md:text-2xl font-medium text-gray-300">

  {/* Internal sections */}
  {[
    { label: "Experience", id: "experience" },
    { label: "Projects", id: "projects" },
    { label: "Publications", id: "publications" },
  ].map((item) => (
    <button
      key={item.label}
      onClick={() => scrollToSection(item.id)}
      className="group flex items-center gap-2 tracking-wide
                 hover:text-white transition
                 bg-transparent border-none cursor-pointer"
    >
      {item.label}
      <span className="inline-block text-[1.1em] transform group-hover:translate-x-1 transition">
        ↗
      </span>
    </button>
  ))}

  {/* CV — external */}
  <a
    href="https://drive.google.com/file/d/1fbpHl7BmBZwMsXZTrt-OsS7mq2xjgQA1/view?usp=sharing"
    target="_blank"
    rel="noopener noreferrer"
    className="group flex items-center gap-2 tracking-wide
               hover:text-white transition"
  >
    CV
    <span className="inline-block text-[1.1em] transform group-hover:translate-x-1 transition">
      ↗
    </span>
  </a>

</nav>


  {/* ================= MASSIVE NAME ================= */}
  <div className="absolute bottom-[6vh] left-0 w-full px-10">
    <h1
      ref={nameRef}
      className="
        font-bold
        tracking-tight
        leading-[0.92]
        text-[18vw]
        w-full
        select-none
        text-white
      "
    >
      Bitan
      <br />
      Mukherjee
    </h1>
  </div>

  
</section>


<section className="py-20.2 bg-[#f6f7f9]">
  <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-12 gap-16 items-stretch">

    {/* LEFT — TEXT + CARDS (VERTICALLY CENTERED) */}
    <div className="lg:col-span-8 flex items-center">
      <div className="w-full">

        <h2 className="text-4xl font-bold text-gray-900 mb-6">
          About Me
        </h2>

        <p className="text-xl text-gray-700 leading-relaxed mb-12 max-w-3xl">
          Hi! I am a third-year Chemical Engineering undergraduate.
I like working with processes, models, and systems that make sense in the real world.
Most of my time goes into projects, simulations, and research that sit somewhere between theory and practice.
I am still learning and trying to create social impact.
        </p>

        {/* CARDS — ONE ROW */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* AGE */}
          <div className="flip-card h-[260px]">
            <div className="flip-card-inner">

              {/* FRONT */}
              <div className="flip-card-face bg-white p-10 flex flex-col justify-between text-center shadow-sm">
                <div className="text-sm tracking-widest text-gray-400">
                  AGE
                </div>

                <div className="flex-grow flex items-center justify-center">
                  <div className="text-7xl font-bold text-gray-900">
                    21
                  </div>
                </div>

                <div className="h-6" />
              </div>

              {/* BACK */}
              <div className="flip-card-face flip-card-back bg-gray-900 p-10 flex items-center justify-center text-center text-white">
                <p className="text-sm leading-relaxed text-white/80">
                  Born and brought up in Kolkata, India.
                </p>
              </div>

            </div>
          </div>

          {/* CURRENT INSTITUTION */}
          <div className="flip-card h-[260px]">
            <div className="flip-card-inner">

              {/* FRONT */}
              <div className="flip-card-face bg-white p-10 flex flex-col justify-between text-center shadow-sm">
                <div className="text-sm tracking-widest text-gray-400">
                  CURRENT 
                </div>

                <div className="flex-grow flex flex-col items-center justify-center">
                  <img
                    src={juLogo}
                    alt="Jadavpur University"
                    className="w-16 h-20 object-contain mb-4"
                  />
                  <div className="text-xl font-semibold text-gray-900">
                    Chemical Engineering
                  </div>
                </div>

                <div className="h-6" />
              </div>

              {/* BACK */}
              <div className="flip-card-face flip-card-back bg-gray-900 p-8 flex items-center justify-center text-center text-white">
                <p className="text-sm text-white/80 leading-relaxed">
                  Courses taken: Fluid Mechanics, Heat Transfer, Transport Phenomena, Reaction Engineering, Chemical Engineering Thermodynamics               </p>
              </div>

            </div>
          </div>

          {/* UPCOMING */}
          <div className="flip-card h-[260px]">
            <div className="flip-card-inner">

              {/* FRONT */}
              <div className="flip-card-face bg-white p-10 flex flex-col justify-between text-center shadow-sm">
                <div className="text-sm tracking-widest text-gray-400">
                  UPCOMING
                </div>

                <div className="flex-grow flex flex-col items-center justify-center">
                  <img
                    src={abInbevLogo}
                    alt="AB InBev"
                    className="w-32 h-16 object-contain mb-4"
                  />
                  <div className="text-xl font-semibold text-gray-900 leading-snug">
                    Summer Internship,
                    <br />
                    AB InBev India
                  </div>
                </div>

                <div className="h-6" />
              </div>

              {/* BACK */}
              <div className="flip-card-face flip-card-back bg-gray-900 p-8 flex items-center justify-center text-center text-white">
                <p className="text-sm text-white/80 leading-relaxed">
                  Will be working as a Supply Chain Excellence Trainee at ABInBEV India in Summer 2026 as a part of their Internship Programme.
                </p>
              </div>

            </div>
          </div>

        </div>

      </div>
    </div>

    {/* RIGHT — PHOTO (UNCHANGED) */}
    <div className="lg:col-span-4 flex justify-end">
      <div className="w-[500px] h-[600px] rounded-[2rem] bg-gray-200 overflow-hidden">
        <img
          src={myPhoto}
          alt="Bitan Mukherjee"
          className="w-full h-full object-cover"
        />
      </div>
    </div>

  </div>
</section>



{/* ================= EXPERIENCE ================= */}
<section
  id="experience"
  className="relative isolate bg-black text-white"
>
  <div className="max-w-7xl mx-auto px-8 pt-20 pb-24">

    {/* SECTION TITLE */}
    <h2 className="text-6xl md:text-7xl font-bold tracking-tight mb-12">
      Experience
    </h2>

    {/* EXPERIENCE LIST */}
    <div className="flex flex-col space-y-16">

      {/* ================= IZTECH ================= */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">

        {/* DATE */}
        <div className="md:col-span-3">
          <div className="text-5xl font-bold leading-none">2025-26</div>
          <div className="mt-2 text-lg text-white/60 uppercase tracking-widest">
            March - Present
          </div>
        </div>

        {/* CONTENT */}
        <div className="md:col-span-9">

          <div className="flex items-center gap-6 mb-6">
            <div className="w-24 h-24 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0">
              <img
                src={izmirLogo}
                alt="Izmir Institute of Technology logo"
                className="w-20 h-20 object-contain"
              />
            </div>

            <div>
              <h3 className="text-4xl font-semibold leading-tight">
                 Research Assistant
              </h3>
              <p className="text-lg text-white/70 mt-1">
                Izmir Institute of Technology, Türkiye
              </p>
            </div>
          </div>

          <p className="text-sm text-white/60 mb-6">
            Supervisor: Prof. Abhishek Dutta ·{" "}
            <a
  href="https://drive.google.com/file/d/1Sxrx6Ayejsuv0TSRfixfyZazqnUuyvA0/view?usp=sharing"
  target="_blank"
  rel="noopener noreferrer"
  className="underline underline-offset-4 decoration-white/30 hover:decoration-white transition"
>
  Letter of Recommendation ↗
</a>

          </p>

          <ul className="space-y-4 text-lg text-white/80 leading-relaxed">
            <li>
              <span className="text-white font-medium">
              Designed and trained models for chemical kinetics and population
              balance systems, enforcing ODE constraints, conservation laws, and
              equilibrium conditions.               </span>
          
            </li>
            <li>
              <span className="text-white font-medium">
              Applied MATLAB-based heat transfer and fluid-flow simulations to
              enable surrogate modeling and process optimization.
              </span>{" "}
              
            </li>
          </ul>
        </div>
      </div>

      {/* ================= IISc ================= */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">

        <div className="md:col-span-3">
          <div className="text-5xl font-bold leading-none">2025</div>
          <div className="mt-2 text-lg text-white/60 uppercase tracking-widest">
            Jun — Jul
          </div>
        </div>

        <div className="md:col-span-9">

          <div className="flex items-center gap-6 mb-6">
            <div className="w-24 h-24 rounded-full bg-white flex items-center justify-center flex-shrink-0 shadow-[0_0_40px_rgba(255,255,255,0.15)]">
              <img
                src={iiscLogo}
                alt="Indian Institute of Science logo"
                className="w-20 h-20 object-contain"
              />
            </div>

            <div>
              <h3 className="text-4xl font-semibold leading-tight">
                Summer Research Intern (NPTEL)
              </h3>
              <p className="text-lg text-white/70 mt-1">
                Indian Institute of Science, Bengaluru
              </p>
            </div>
          </div>

          <p className="text-sm text-white/60 mb-6">
            Supervisor: Prof. C. Pandu Rangan ·{" "}
            <a
  href="https://drive.google.com/file/d/1jKLCkEDBttQU3uVbAkSx3qRydgdhLjOm/view?usp=sharing"
  target="_blank"
  rel="noopener noreferrer"
  className="underline underline-offset-4 decoration-white/30 hover:decoration-white transition"
>
  Letter of Recommendation ↗
</a>

          </p>

          <ul className="space-y-4 text-lg text-white/80 leading-relaxed">
            <li>
              <span className="text-white font-medium">
               Selected for the prestigious NPTEL Summer Internship 2025, I conducted research at IISc Bengaluru on “Minimum Spanning Tree Algorithms”.Implemented Minimum Spanning Tree (MST) algorithms for scalable
              engineering system optimization and network analysis. 
              </span>{" "}
            </li>
            <li>
              <span className="text-white font-medium">
                This experience deepened my understanding of graph algorithms and strengthened my ability to integrate theoretical insight with practical problem-solving.
              </span>{" "}
              
            </li>
          </ul>
        </div>
      </div>

      {/* ================= IIM RANCHI ================= */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">

        <div className="md:col-span-3">
          <div className="text-5xl font-bold leading-none">2024</div>
          <div className="mt-2 text-lg text-white/60 uppercase tracking-widest">
            Dec — Feb 2025
          </div>
        </div>

        <div className="md:col-span-9">

          <div className="flex items-center gap-6 mb-6">
            <div className="w-24 h-24 rounded-full bg-white flex items-center justify-center flex-shrink-0 shadow-[0_0_40px_rgba(255,255,255,0.15)]">
              <img
                src={iimLogo}
                alt="Indian Institute of Management Ranchi logo"
                className="w-20 h-20 object-contain"
              />
            </div>

            <div>
              <h3 className="text-4xl font-semibold leading-tight">
                Associate Researcher (Remote)
              </h3>
              <p className="text-lg text-white/70 mt-1">
                Indian Institute of Management, Ranchi
              </p>
            </div>
          </div>

          <p className="text-sm text-white/60 mb-6">
            Supervisor: Prof. Sobhan Sarkar ·{" "}
            <a
  href="https://drive.google.com/file/d/107bVc-lJF9rjRSGXB6CvfbegI76zWUhb/view?usp=sharing"
  target="_blank"
  rel="noopener noreferrer"
  className="underline underline-offset-4 decoration-white/30 hover:decoration-white transition"
>
  Project Completion Certificate ↗
</a>

          </p>

          <ul className="space-y-4 text-lg text-white/80 leading-relaxed">
            <li>
              <span className="text-white font-medium">
              Built LSTM and GNN-based models for cybersecurity risk forecasting
              using large historical datasets.
              </span>{" "}
              
            </li>
            <li>
              <span className="text-white font-medium">
               Engineered anomaly scoring, feature extraction, and attention-based
              pipelines to improve interpretability and predictive accuracy.
              </span>{" "}
              
            </li>
          </ul>
        </div>
      </div>

    </div>
  </div>
</section>




{/* ================= PROJECTS ================= */}
<section id="projects" className="bg-neutral-950 text-white">


  {/* ================= PROJECT 01 — REIMAGINED: HYDROGEN SYSTEM ================= */}
  <Project01 />

{/* ================= PROJECT 02 — ITERATIVE THERMO-MECHANICAL DESIGN ================= */}
<section
  ref={project2Ref}
  className="py-24 bg-[#0b0b0c] text-white overflow-hidden"
>
  <div className="max-w-7xl mx-auto px-8">

  {/* ================= HEADER ================= */}
<div className="mb-10 border-b border-white/10 pb-8">

  {/* TITLE + BUTTON ROW */}
  <div className="flex justify-between items-end mb-6">
    <div>
      <p className="font-mono text-xs text-green-400 mb-2">
        PROJECT 02 
      </p>

      <h2 className="text-4xl md:text-5xl font-bold">
        Smart Heat Exchanger Designer
      </h2>
    </div>

    <a
      href="https://github.com/Glitched404/Heat_Exchanger_Designer"
      className="px-6 py-3 border border-white/20 rounded-full
                 hover:bg-white hover:text-black transition-colors
                 text-sm font-medium shrink-0"
      target="_blank"
      rel="noopener noreferrer"
    >
      View Source Code ↗
    </a>
  </div>

  {/* FULL-WIDTH DESCRIPTION */}
  <div className="w-full text-white/60 leading-relaxed space-y-4">
    <p>
      An end-to-end MATLAB framework for the design and optimization of
      shell-and-tube heat exchangers under realistic thermal, hydraulic,
      and economic constraints.
    </p>

    <p>
      The workflow combines energy balance and LMTD-based sizing with
      mechanical design using TEMA standards, pressure-drop estimation,
      and heat transfer correlations to iteratively refine the overall
      heat transfer coefficient until convergence.
    </p>

    <p>
      Multiple geometric configurations are evaluated in parallel, with
      the final design selected based on feasibility, convergence behavior,
      pressure-drop limits, and capital cost.
    </p>
  </div>
</div>


    {/* ================= PIPELINE ================= */}
    <div className="relative grid grid-cols-1 md:grid-cols-4 gap-6">

      {/* Connecting Line */}
      <div className="hidden md:block absolute top-1/2 left-0 w-full h-[2px] bg-white/10 -z-10" />

      {[
  {
    step: "01",
    title: "Initialize",
    desc: "Define process conditions, fouling factors, fluid properties, and design constraints."
  },
  {
    step: "02",
    title: "Thermal Foundation",
    desc: "Establish heat duty and LMTD for a 1–2 pass exchanger, applying the Ft correction and a starting U value."
  },
  {
    step: "03",
    title: "Hydraulics & Heat Transfer",
    desc: "Evaluate tube- and shell-side heat transfer and pressure drops using Sieder–Tate and Kern correlations."
  },
  {
    step: "04",
    title: "Iterative Optimization",
    desc: "Update geometry and U iteratively until convergence is reached, then select the lowest-cost feasible design."
  }
]

      .map((item, i) => (
        <div
  key={i}
  ref={(el) => (pipelineCardsRef.current[i] = el)}
  className="group relative bg-[#161618] p-6 rounded-xl text-center
             border border-white/10 hover:border-green-500/50
             transition-colors duration-300"
>

          <div
  className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#0b0b0c] px-2
             text-xs font-mono text-white/40
             group-hover:text-green-400 transition-colors"
>

            STEP {item.step}
          </div>

          <h3 className="text-xl font-semibold mb-3 mt-2 group-hover:text-green-400 transition-colors">
            {item.title}
          </h3>

          <p className="text-sm text-white/60 leading-relaxed">
            {item.desc}
          </p>
        </div>
      ))}
    </div>

    {/* ================= TERMINAL OUTPUT ================= */}
    <div className="mt-14 bg-black rounded-lg border border-white/10
                    p-6 font-mono text-sm shadow-2xl">

      <div className="flex gap-2 mb-4 border-b border-white/10 pb-2">
        <div className="w-3 h-3 rounded-full bg-red-500" />
        <div className="w-3 h-3 rounded-full bg-yellow-500" />
        <div className="w-3 h-3 rounded-full bg-green-500" />
        <span className="ml-auto text-xs text-white/30">
          bash — sample output (example case)
        </span>
      </div>

      <div className="space-y-1 text-white/70">
        <p>Initializing design parameters...</p>
        <p>
          Iteration 1: U_calc = 460 W/m²K{" "}
          <span className="text-red-400">(ΔU &gt; 5%)</span>
        </p>
        <p>
          Iteration 2: U_calc = 690 W/m²K{" "}
          <span className="text-yellow-400">(converging)</span>
        </p>
        <p>Iteration 3: |ΔU| = 0.8% &lt; tolerance</p>
        <p className="text-green-400">
          Convergence achieved. Optimal configuration selected.
        </p>

        <div className="mt-4 grid grid-cols-3 gap-4 border-t border-white/10 pt-4">
          <div>
            <span className="block text-xs text-white/40">OVERALL U</span>
            <span className="text-lg text-white">~720 W/m²K</span>
          </div>
          <div>
            <span className="block text-xs text-white/40">PRESSURE DROP</span>
            <span className="text-lg text-white">&lt; 35 kPa</span>
          </div>
          <div>
            <span className="block text-xs text-white/40">CAPITAL COST</span>
            <span className="text-lg text-white">Within constraint</span>
          </div>
        </div>
      </div>
    </div>

  </div>
</section>


<Project03 />

{/* ================= PROJECT 04 — SYSTEMS PHASE MAP ================= */}
<section className="py-24 bg-[#0b1220] text-white relative overflow-hidden">
  <div className="max-w-7xl mx-auto px-8">

    {/* ================= HEADER ================= */}
    <div className="mb-12">
      <p className="font-mono text-xs tracking-widest text-slate-400 mb-3">
        PROJECT 04 
      </p>

      <h2 className="text-4xl md:text-5xl font-bold mb-4">
        Decarbonizing the Steel Industry
      </h2>

      {/* FULL-WIDTH DESCRIPTION */}
      <p className="text-slate-400 leading-relaxed text-base">
        A system-level comparison of hydrogen-based reduction, electrified
        furnaces, carbon capture, and process optimization under real-world
        energy availability, infrastructure readiness, and retrofit constraints.
      </p>
    </div>

    {/* ================= TOP CARDS ================= */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
      {[
        {
          title: "Global impact",
          text:
            "Steel production contributes ~11% of global CO₂ emissions, dominated by blast furnace–basic oxygen furnace (BF–BOF) routes."
        },
        {
          title: "Core challenge",
          text:
            "Deep decarbonization is constrained by green hydrogen availability, grid carbon intensity, and retrofit feasibility of existing assets."
        },
        {
          title: "Design question",
          text:
            "Which production routes minimize total system resistance under current energy, infrastructure, and capital constraints?"
        }
      ].map((card, i) => (
        <div
          key={i}
          className="p-6 rounded-xl bg-[#0f172a] border border-white/10"
        >
          <h4 className="text-sm text-white/50 mb-2 uppercase tracking-wide">
            {card.title}
          </h4>
          <p className="text-sm text-white/80 leading-relaxed">
            {card.text}
          </p>
        </div>
      ))}
    </div>

    {/* ================= MAIN CONTENT ================= */}
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">

      {/* ================= PHASE MAP ================= */}
      <div className="lg:col-span-7">
        <div className="relative aspect-[4/3] rounded-2xl bg-[#0f172a] border border-white/10 p-6">

          {/* Axis labels (FIXED POSITIONING) */}
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 text-xs text-white/40">
            Infrastructure & Energy Availability →
          </div>
          <div className="absolute top-4 left-4 text-xs text-white/40">
            ↑ Process CO₂ Intensity Reduction
          </div>

          {/* SVG MAP */}
          <svg
            viewBox="0 0 500 360"
            className="w-full h-full"
          >
            {/* BF–BOF + CCUS */}
            <path
              d="M20 260 Q180 250 280 270 L280 360 L20 360 Z"
              fill="rgba(239,68,68,0.18)"
            />
            <text x="30" y="305" fontSize="12" fill="rgba(255,255,255,0.55)">
              BF–BOF + CCUS (Retrofit)
            </text>

            {/* Gas-DRI / Scrap-EAF */}
            <path
              d="M20 210 Q250 130 440 210 L440 290 Q250 260 20 245 Z"
              fill="rgba(245,158,11,0.32)"
            />
            <text x="145" y="215" fontSize="13" fill="rgba(255,255,255,0.9)">
              Gas-DRI / Scrap-EAF Hybrids
            </text>

            {/* H₂-DRI + EAF */}
            <path
              d="M260 80 Q420 70 480 150 L480 220 Q350 185 260 195 Z"
              fill="rgba(34,197,94,0.35)"
            />
            <text x="295" y="140" fontSize="12" fill="rgba(255,255,255,0.85)">
              H₂-DRI + EAF (Green Hydrogen)
            </text>
          </svg>

          {/* Legend */}
          <div className="absolute top-4 right-4 text-[10px] text-white/40 text-right max-w-[150px]">
            Dominance ≠ adoption<br />
            Lowest system-level resistance
          </div>
        </div>
      </div>

      {/* ================= INTERPRETATION ================= */}
      <div className="lg:col-span-5 space-y-8">

        <div className="p-8 rounded-2xl bg-[#0f172a] border border-white/10">
          <h3 className="text-2xl font-semibold mb-4">
            System Interpretation — Present Conditions
          </h3>

          <p className="text-white/70 leading-relaxed mb-6">
            Under current grid carbon intensity, limited green hydrogen supply,
            and capital-heavy legacy steel infrastructure, hybrid Gas-DRI and
            Scrap-EAF routes offer the lowest resistance pathway to near-term
            emissions reduction.
          </p>

          <div className="grid grid-cols-2 gap-6 text-sm">
            <div>
              <span className="block text-white/40">Dominant pathway</span>
              <span className="text-white font-medium">
                Gas-DRI / Scrap-EAF
              </span>
            </div>
            <div>
              <span className="block text-white/40">CO₂ intensity</span>
              <span className="text-white font-medium">
                ~0.7–1.1 tCO₂ / t steel
              </span>
            </div>
            <div>
              <span className="block text-white/40">Primary constraint</span>
              <span className="text-white font-medium">
                Green hydrogen availability
              </span>
            </div>
            <div>
              <span className="block text-white/40">Role of CCUS</span>
              <span className="text-white font-medium">
                Transitional retrofit option
              </span>
            </div>
          </div>
        </div>

        <div className="text-xs text-white/40 leading-relaxed">
          Assumptions:<br />
          Carbon price &gt; $80 / tCO₂ · Grid intensity &lt; 450 gCO₂ / kWh ·
          Limited green hydrogen availability
        </div>
      </div>
    </div>
  </div>
</section>
</section>


{/* ================= PUBLICATIONS ================= */}
<section className="py-24 bg-[#f9fafb] text-black">
  <div className="max-w-7xl mx-auto px-8">

    {/* ================= HEADER ================= */}
    <div className="mb-20">
      <p className="font-mono text-xs tracking-widest text-slate-500 mb-3">
        ACADEMIC OUTPUT
      </p>
      <h2 className="text-4xl md:text-5xl font-bold">
        Publications
      </h2>
    </div>

    {/* ================= PUBLICATION PANEL ================= */}
    <div className="relative rounded-3xl bg-white shadow-[0_20px_60px_-30px_rgba(0,0,0,0.15)] overflow-hidden">

      {/* LEFT ACCENT */}
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-600 to-indigo-600" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 p-12">

        {/* ================= META ================= */}
        <div className="lg:col-span-3 space-y-6 text-sm">

          <div>
            <span className="block text-slate-400 text-xs mb-1">Type</span>
            <span className="font-medium">Journal Article</span>
          </div>

          <div>
            <span className="block text-slate-400 text-xs mb-1">Journal</span>
            <span className="font-medium">Entropy</span>
          </div>

          <div>
            <span className="block text-slate-400 text-xs mb-1">Year</span>
            <span className="font-medium">2026</span>
          </div>

          <div>
            <span className="block text-slate-400 text-xs mb-1">Access</span>
            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-50 text-blue-700">
              Open Access
            </span>
          </div>

          <div className="pt-6 border-t border-slate-200 space-y-2">
            <a
              href="#"
              className="inline-flex items-center gap-2 text-sm font-medium
                         text-blue-600 hover:text-blue-800 transition"
            >
              View journal article →
            </a>
            <p className="text-xs text-slate-400">
              DOI available
            </p>
          </div>
        </div>

        {/* ================= CONTENT ================= */}
        <div className="lg:col-span-9">

          <h3 className="text-2xl md:text-3xl font-semibold leading-tight mb-6">
            A Physics-Informed Neural Network (PINN) Approach to Over-Equilibrium
            Dynamics in Conservatively Perturbed Linear Equilibrium Systems
          </h3>

          <p className="text-sm text-slate-500 mb-6">
            Dutta, A.; Mukherjee, B.; Hosen, S. A.; Turan, M.; Constales, D.;
            Yablonsky, G.
          </p>

          <div className="max-w-3xl space-y-4 text-slate-700 leading-relaxed">
            <p>
              This work introduces a physics-informed neural network framework
              for modeling over-equilibrium dynamics in conservatively perturbed
              linear equilibrium systems.
            </p>

            <p>
              By embedding governing differential equations and conservation
              laws directly into the training process, the approach preserves
              physical consistency while accurately capturing transient
              deviations from equilibrium.
            </p>
          </div>

          {/* ================= TAGS ================= */}
          <div className="mt-8 flex flex-wrap gap-3">
            {[
              "Physics-Informed ML",
              "Dynamical Systems",
              "Non-equilibrium Dynamics",
              "PINNs",
              "Conservation Laws"
            ].map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 text-xs rounded-full bg-slate-100 text-slate-600"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>

  </div>
</section>


{/* ================= CERTIFICATIONS ================= */}
<CertificationsCarousel certifications={certifications} />


{/* ================= POSITIONS OF RESPONSIBILITY ================= */}
<section className="py-20 bg-white text- overflow-hidden">
  <div className="max-w-7xl mx-auto px-8">

    <p className="font-mono text-xs text-slate-400 mb-2">
      LEADERSHIP
    </p>

    <h2 className="text-3xl font-bold mb-8">
      Positions of Responsibility
    </h2>

    <LeadershipCarousel />

  </div>
</section>



{/* ================= SKILLS ================= */}
<section className="py-32 bg-black text-white">
  <div
    ref={skillsRef}
    className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12"
  >
    <div>
      <h3 className="font-semibold text-white">
        Modeling & Simulation
      </h3>
      <p className="mt-3 text-white">
        Fluid flow, heat transfer, reaction kinetics, transport phenomena,
        physics-based system modeling.
      </p>
    </div>

    <div>
      <h3 className="font-semibold text-white">
        Machine Learning
      </h3>
      <p className="mt-3 text-white">
        PINNs, constrained learning, LSTM forecasting,
        optimization under physical constraints.
      </p>
    </div>

    <div>
      <h3 className="font-semibold text-white">
        Tools & Languages
      </h3>
      <p className="mt-3 text-white">
        Python, MATLAB, OpenFOAM, C/C++, Git, Linux.
      </p>
    </div>
  </div>
</section>

{/* ================= FOOTER ================= */}
<footer className="py-16 text-center text-sm text-gray-500 bg-white">
  <p>© {new Date().getFullYear()} Bitan Mukherjee</p>

  <div className="mt-4 space-x-6">
    <a
      href="https://www.linkedin.com/in/bitanmukherjee/"
      target="_blank"
      rel="noopener noreferrer"
      className="hover:text-gray-800"
    >
      LinkedIn
    </a>
    <a
      href="mailto:bitanm.chem.ug@jadavpuruniversity.in"
      className="hover:text-gray-800"
    >
      Email
    </a>
  </div>
</footer>




    </div>
  );
}

