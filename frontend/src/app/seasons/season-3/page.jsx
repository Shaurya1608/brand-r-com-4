"use client";
import React, { useState, useEffect, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ArrowRight, User, Calendar, MapPin, Star, Mic, Users, Award, Handshake, Phone, Mail, Globe, X, ChevronLeft, ChevronRight, Image as ImageIcon, FileText, Download, Play } from "lucide-react";
import ArchiveNavbar from "@/components/ArchiveNavbar";

const SEASON_3_NAV_LINKS = [
  { name: "Theme", href: "#theme", id: "theme" },
  { name: "Sessions", href: "#agenda", id: "agenda" },
  { name: "Speakers", href: "#speakers", id: "speakers" },
  { name: "Awards", href: "#awards", id: "awards" },
  { name: "Partners", href: "#partners", id: "partners" },
  { name: "Glimpses", href: "#glimpses", id: "glimpses" },
];

const speakers = [
  { name: "Prof. RB Singh", role: "Former Chancellor, CAU Imphal", imgFile: "Sumit Gupta.jpg" },
  { name: "Gijs Manneveld", role: "MD, EpiLogic GmbH", imgFile: "Mr. Gijs Manneveld.jpg" },
  { name: "Sushil Kumar Bahuguna", role: "Momentive Performance Materials", imgFile: "Mr. Sushil Kumar Bahuguna.jpg" },
  { name: "Sahil Malik", role: "Secretary General, NBIF" },
  { name: "Dr. Rajeev Dwivedi", role: "Business Manager, Novonesis", imgFile: "Dr. Rajeev Dwiwedi.jpg" },
  { name: "Dr. Shailendra Singh", role: "COO, Zydex Group", imgFile: "Dr. Shailendra Singh.jpg" },
  { name: "Muraari Agarwal", role: "Director, Atharva Agro Chemicals" },
  { name: "Mrinmoy Choudhury", role: "Director Marketing, Savannah Seeds" },
  { name: "Rajiv Choudhary", role: "Vice President, NBIF" },
  { name: "Debabrata Sarkar", role: "CMD, MicroAlgae Solutions", imgFile: "Mr. Debabrata Sarkar.jpg" },
  { name: "Dr. J.C. Majumdar", role: "Chief Scientific Advisor, CCFI" },
  { name: "Dr. Abhijit A. Pujari", role: "Director, SWAFE Bioworks", imgFile: "Dr. Abhijit A. Pujari.jpg" },
  { name: "Tanmaye Seth", role: "CEO, Aquagri Processing" },
  { name: "Amit Kumar Singh", role: "Sr. VP, Bharat Certis Agriscience" },
  { name: "Dinesh Singh", role: "Business Head Fertilisers, Reliance" },
  { name: "Manoj Varshney", role: "MD & CEO, IFFCO-MC Crop Science", imgFile: "Mr. Manoj Varshney.jpg" },
  { name: "Dushyant K. Tyagi", role: "CEO, Farmgate Technologies" },
  { name: "Navdeep Mehta", role: "Business Head, Gencrest" },
  { name: "Manas Tewari", role: "Biologicals Lead, Yara Fertilisers" },
  { name: "Dr. Bakul Joshi", role: "President & COO, T Stanes & Co." },
  { name: "Dr. Prafull Gadge", role: "CEO, Biome Technologies", imgFile: "Dr. Prafull Gadge.jpg" },
  { name: "Dr. A John Peter", role: "CMD, Varsha Bioscience", imgFile: "Dr. A John Peter.jpg" },
  { name: "Ravish Singh", role: "Head Marketing, SML Limited" },
  { name: "Shantwana Dixit", role: "Policy Advocacy, UPL Limited" },
  { name: "Rajvir Singh Rathi", role: "Director, Bayer CropScience" },
  { name: "Rajesh Aggarwal", role: "MD, Insecticides India Limited" },
  { name: "Dr. Rahul Mirchandani", role: "CMD, Aries Agro Limited" },
  { name: "Sudheer Godara", role: "CEO, Scimplify" },
  { name: "Ankur Aggarwal", role: "Executive Chairman, Crystal Crop" },
  { name: "Anant Kulkarni", role: "President & CEO, ICL India" },
  { name: "Toru Tamura", role: "MD, Bharat Certis Agriscience" },
  { name: "Virendra Goswami", role: "Country Head, Tessenderlo Kerley" }
];

const stats = [
  { value: "5", label: "STAGE SESSIONS", icon: Mic },
  { value: "40+", label: "INDUSTRY SPEAKERS", icon: Users },
  { value: "20", label: "AWARDS CONFERRED", icon: Award },
  { value: "18+", label: "SPONSORS & PARTNERS", icon: Handshake }
];

const sessions = [
  {
    title: "Soil to Market — National & Global Outlook",
    desc: "Trust-driven communication framed as essential to unlocking India's agri-export potential.",
    label: "INAUGURAL",
    img: "/IMG_5570.jpg"
  },
  {
    title: "Soil & Seed — Foundation of Growth",
    desc: "Soil data, seed law reform and affordable access named as the real bottlenecks.",
    label: "SESSION 01",
    img: "1st-technical.jpg",
    videoUrl: "https://youtu.be/4T3D2nFmIiM?si=b6vgI9w9IDz3I738"
  },
  {
    title: "Agri-Input — Productivity with Responsibility",
    desc: "Chemicals and bio-solutions positioned as partners, not rivals, in crop protection.",
    label: "SESSION 02",
    img: "2nd-technical.jpg",
    videoUrl: "https://youtu.be/Nepgb0CAHTk?si=Nuu6__UYgQa5tHRZ"
  },
  {
    title: "Fertiser — Reimagining Nutrition",
    desc: "Nano-nutrients, net-zero targets and fortified produce for a healthier nation.",
    label: "SESSION 03",
    img: "3rd-tecchnical.jpg",
    videoUrl: "https://youtu.be/voJz4NErnSE?si=DIOyBH3OpeuIigSd"
  },
  {
    title: "Agri-Biologicals — Driving the Bio-Revolution",
    desc: "From inputs to intelligence, with regulation named as the biggest lever for scale.",
    label: "SESSION 04",
    img: "4th-session.jpg",
    videoUrl: "https://youtu.be/BSDtQViLyks?si=WUP3JCjK04v7UToZ"
  },
  {
    title: "The Future of Agri & Rural Communication",
    desc: "A shared 2030 blueprint built on trust, IP protection and public-private synergy.",
    label: "CEO PANEL",
    img: "ceo-pannel (2).jpg",
    videoUrl: "https://youtu.be/TF6RYWNZkdM?si=QY_ZxztaVfOmsuwa"
  }
];

const awards = [
  { category: "CORPORATE EXCELLENCE", title: "Company of the Year", winner: "Aries Agro Limited", desc: "Leadership in specialty plant nutrition with measurable, precision-driven farmer impact.", img: "Company of the year 2025 - Aries agro limited.JPG" },
  { category: "CORPORATE EXCELLENCE", title: "Emerging Company of the Year", winner: "Bharat Certis Agriscience Ltd.", desc: "Rapid build-out of a science-led organisation with strong R&D and export momentum.", img: "IMG_6948.JPG" },
  { category: "CAMPAIGN", title: "Best Outdoor Campaign", winner: "Varsha Bioscience & Technology", desc: "Made biological solutions visible and credible at the field level through local-language outreach.", img: "IMG_6890.JPG" },
  { category: "CAMPAIGN", title: "Best Rural Engagement", winner: "Gencrest Bio Products", desc: "'Khet Khilenge, Sapne Sajenge' blended mobility, retail activation and digital reach.", img: "image.png" },
  { category: "CAMPAIGN", title: "Best PR Campaign", winner: "Insecticides India Limited", desc: "Turned a technical weed-management story into a nationwide conversation.", img: "IMG_6902.JPG" },
  { category: "CAMPAIGN", title: "Best Digital Marketing Award", winner: "JU Agri Sciences", desc: "Vernacular, data-led digital ecosystem setting new benchmarks for farmer connect.", img: "IMG_6906.JPG" },
  { category: "CAMPAIGN", title: "Best Brand Campaign (TVC)", winner: "UPL SAS Limited", desc: "Insight-led film that drove full farmer migration to a superior formulation.", img: "IMG_6917.JPG" },
  { category: "CAMPAIGN", title: "Best Integrated Communication", winner: "ICL India", desc: "'AgriReach 360' moved audiences from awareness to adoption across every channel.", img: "IMG_6921.JPG" },
  { category: "PEOPLE", title: "Best Communicator (Male)", winner: "R.K. Goyal — Verdesian USA", desc: "Simplified complex agri-science into clear, actionable insight across APAC.", img: "IMG_6926.JPG" },
  { category: "PEOPLE", title: "Best Communicator (Female)", winner: "Sarita Bahl", desc: "Connected business, policy and reputation with clarity across global organisations.", img: "IMG_6936.JPG" },
  { category: "INNOVATION", title: "AI Leadership Excellence", winner: "Coromandel International Limited", desc: "Pioneering immersive VR-based farmer education in crop protection.", img: "IMG_6940.JPG" }
];

const juryAwards = [
  { category: "INNOVATION", title: "NextGen Seed Award", winner: "Savannah Seeds Pvt. Ltd.", desc: "High-yielding, climate-resilient rice breeding shaping the sector's next decade.", img: "IMG_7084.JPG" },
  { category: "SUSTAINABILITY", title: "Sustainability Champion Award", winner: "Zydex Industries", desc: "Regenerative technologies restoring soil health and cutting chemical dependency.", img: "IMG_7020.JPG" },
  { category: "LEADERSHIP", title: "Growth Catalyst Award", winner: "Dinesh Singh — Reliance Industries", desc: "Scaling organic and circular-economy models across the fertiliser value chain.", img: "IMG_7032.JPG" },
  { category: "LEADERSHIP", title: "Visionary Entrepreneur Award", winner: "Dr. Manoj Kumar Rupa — Capsber Agriscience", desc: "Microbial and recombinant innovation aimed squarely at soil degradation.", img: "IMG_7045.JPG" },
  { category: "LEADERSHIP", title: "Shakti Award", winner: "Komal Shah Bhukhanwala — Sumil Industries", desc: "Scientific leadership advancing sustainable, low-residue agrochemical solutions.", img: "IMG_7037.JPG" },
  { category: "INNOVATION", title: "Pioneer Award", winner: "Debabrata Sarkar — MicroAlgae Solutions India", desc: "Positioned microalgae-based biologicals at the centre of climate-smart agriculture.", img: "IMG_7053.JPG" },
  { category: "LEADERSHIP", title: "Changemaker Award", winner: "Manoj Varshney — IFFCO-MC Crop Sciences", desc: "Steered a strategic shift toward integrated, farmer-centric crop solutions.", img: "IMG_7061.JPG" },
  { category: "POLICY", title: "Policy Driver Award", winner: "Rajvir Singh Rathi — Bayer CropScience", desc: "Sustained contribution to regulatory alignment and public-private collaboration.", img: "IMG_7069.JPG" },
  { category: "LEADERSHIP", title: "Voice of the Year", winner: "Ankur Aggarwal — Crystal Crop Protection", desc: "An influential industry voice shaping national conversations on responsible crop care.", img: "IMG_7078.JPG" }
];

const sessionGroupImages = [
  "/IMG_5570.jpg",
  "/on-the-end/1st-technical.jpg",
  "/on-the-end/2nd-technical.jpg",
  "/on-the-end/3rd-tecchnical.jpg",
  "/on-the-end/4th-session.jpg",
  "/on-the-end/ceo-pannel (2).jpg",
  "/IMG_5791.jpg"
];

const glimpseFolderImages = [
  "1.JPG", "2.JPG", "3.JPG", "4.JPG", "5.JPG", "6.JPG", "7.JPG", "8.JPG",
  "IMG_3991.JPG", "IMG_4078.JPG", "IMG_4083.JPG", "IMG_4105.JPG", "IMG_4188.JPG", "IMG_4202.JPG",
  "IMG_5510.JPG", "IMG_5521.JPG", "IMG_5525.JPG", "IMG_5536.JPG", "IMG_5557.JPG", "IMG_5559.JPG",
  "IMG_5560.JPG", "IMG_5562.JPG", "IMG_5563.JPG", "IMG_5569.JPG", "IMG_5684.JPG", "IMG_5723.JPG",
  "IMG_5738.JPG", "IMG_5745.JPG", "IMG_5775.JPG", "IMG_5809.JPG", "IMG_6181.JPG", "IMG_6261.JPG",
  "IMG_6274.JPG", "IMG_6595.JPG", "IMG_6598.JPG", "IMG_6623.JPG", "IMG_6625.JPG", "IMG_7163.JPG",
  "IMG_7166.JPG", "IMG_7177.JPG", "IMG_7188.JPG", "IMG_7191.JPG", "IMG_7193.JPG", "IMG_7198.JPG"
].map(file => `/seasons/season-3/glimpse/${file}`);

const randomClicksImages = [
  "IMG_5466.JPG", "IMG_5467.JPG", "IMG_5468.JPG", "IMG_5486.JPG", "IMG_5496.JPG", "IMG_5497.JPG",
  "IMG_5499.JPG", "IMG_5510.JPG", "IMG_5511.JPG", "IMG_5512.JPG", "IMG_5532.JPG", "IMG_5558.JPG",
  "IMG_5562.JPG", "IMG_5664.JPG", "IMG_5665.JPG", "IMG_5826.JPG", "IMG_5827.JPG", "IMG_5877.JPG",
  "IMG_6007.JPG", "IMG_6032.JPG", "IMG_6208.JPG", "IMG_6212.JPG", "IMG_6216.JPG", "IMG_6217.JPG",
  "IMG_6218.JPG", "IMG_6219.JPG", "IMG_6220.JPG", "IMG_6226.JPG", "IMG_6227.JPG", "IMG_6600.JPG",
  "IMG_6601.JPG", "IMG_6609.JPG", "IMG_6623.JPG", "IMG_6625.JPG", "IMG_7163.JPG", "IMG_7164.JPG"
].map(file => `/Random Clicks/${file}`);

const allGalleryImages = [
  ...sessionGroupImages,
  ...glimpseFolderImages,
  ...randomClicksImages
];

const season3Sponsors = {
  poweredBy: [
    { name: "Epilogic", src: "/all_brands_logos/All Brands logo-01.png" }
  ],
  supportedBy: [
    { name: "Novonesis", src: "/all_brands_logos/All Brands logo-21.png" }
  ],
  sponsoredBy: [
    { name: "Momentive", src: "/all_brands_logos/momentive.png" },
    { name: "AquAgri", src: "/all_brands_logos/All Brands logo-80.png" },
    { name: "Thakar Chemicals Limited", src: "/all_brands_logos/All Brands logo-75.png", className: "max-h-24 sm:max-h-36 md:max-h-40 max-w-[280px] sm:max-w-[420px] object-contain hover:scale-105 transition-transform duration-300 scale-125 sm:scale-140" }
  ],
  kitSponsor: [
    { name: "CCFI", src: "/all_brands_logos/cccfi.png" }
  ],
  mementoSponsor: [
    { name: "ACFI", src: "/all_brands_logos/acfi.png" }
  ],
  researchPartner: [
    { name: "Market Insight Consultants", src: "/all_brands_logos/market-insight.png" }
  ],
  podcastPartner: [
    { name: "The Snail Show", src: "/all_brands_logos/SnailShowPodcastLogo-01.webp" }
  ],
  industryAssociations: [
    { name: "NBIF", src: "/all_brands_logos/nbif.png" },
    { name: "CropLife India", src: "/all_brands_logos/crop-life.png" },
    { name: "BASAI", src: "/all_brands_logos/basai.png" },
    { name: "BIPA", src: "/all_brands_logos/bipa.png" }
  ],
  strategicPartners: [
    { name: "Ray Consulting", src: "/all_brands_logos/ray-consult.png" },
    { name: "ANCC", src: "/all_brands_logos/ancc.png" }
  ],
  globalPartner: [
    { name: "BioAgTech World Congress", src: "/all_brands_logos/bio-agri-con.png" },
    { name: "Global BioAg Alliance", src: "/all_brands_logos/global-bioag-alliance.png", className: "max-h-12 sm:max-h-16 md:max-h-20 max-w-[150px] sm:max-w-[200px] object-contain hover:scale-105 transition-transform duration-300" }
  ],
  mediaPartners: [
    { name: "Pestology", src: "/all_brands_logos/pestology.png" },
    { name: "Fasal Kranti", src: "/all_brands_logos/fasalkranti.png" }
  ]
};

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-100px" }
};

const SpeakerImage = ({ speaker }) => {
  const [errorCount, setErrorCount] = useState(0);

  const getSrc = () => {
    if (errorCount === 0) {
      return `/seasons/season-3/speakers/${speaker.name}.jpg`;
    }
    if (errorCount === 1) {
      return speaker.imgFile ? `/speakers/${speaker.imgFile}` : `/speakers/${speaker.name}.jpg`;
    }
    return null;
  };

  const src = getSrc();

  if (!src || errorCount >= 2) {
    return <User className="text-brand-primary/40 w-10 h-10" />;
  }

  return (
    <img 
      src={src} 
      alt={speaker.name} 
      className="w-full h-full object-cover" 
      onError={() => setErrorCount((prev) => prev + 1)} 
    />
  );
};

const AnimatedCounter = ({ value }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  
  const hasComma = value.includes(',');
  const numericValue = parseInt(value.replace(/[^0-9]/g, ''));
  const suffix = value.replace(/[0-9,]/g, '');

  useEffect(() => {
    if (isInView) {
      const duration = 2000;
      const startTime = performance.now();
      
      const updateCounter = (currentTime) => {
        const elapsedTime = currentTime - startTime;
        if (elapsedTime < duration) {
          setCount(Math.floor((elapsedTime / duration) * numericValue));
          requestAnimationFrame(updateCounter);
        } else {
          setCount(numericValue);
        }
      };
      
      requestAnimationFrame(updateCounter);
    }
  }, [isInView, numericValue]);

  const formattedCount = hasComma ? count.toLocaleString() : count;

  return <span ref={ref}>{formattedCount}{suffix}</span>;
};

export default function Season3Page() {
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);
  const [selectedImageIndex, setSelectedImageIndex] = useState(null);

  useEffect(() => {
    if (isGalleryOpen || selectedImageIndex !== null) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isGalleryOpen, selectedImageIndex]);

  return (
    <main className="min-h-screen bg-brand-surface text-brand-dark font-sans selection:bg-brand-primary selection:text-white overflow-x-hidden">
      
      {/* Navigation */}
      <ArchiveNavbar
        navLinks={SEASON_3_NAV_LINKS}
        reportUrl="/After_Event_Report_Final.pdf"
        reportLabel="Season 3 Report"
      />

      {/* Hero Section */}
      <section 
        className="relative pt-24 pb-12 sm:pt-28 sm:pb-16 md:pt-28 md:pb-20 text-white overflow-hidden bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url('/IMG_5630.jpg')` }}
      >
        {/* Rich Dark Overlay to darken background image */}
        <div className="absolute inset-0 bg-black/65 pointer-events-none" />
        
        <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center flex flex-col items-center"
          >
            <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3.5 py-1.5 rounded-full bg-black/50 border border-white/25 text-[#a3d95b] font-mono text-xs font-bold uppercase tracking-widest mb-3 shadow-lg backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-[#a3d95b] animate-pulse" />
              THIRD EDITION • POST EVENT RECAP
            </div>
            
            <div className="mb-3 flex justify-center">
              <img src="/seasons/season-3/logos/brand-r-comm-3-logo-02.png" onError={(e) => { e.target.src = '/logo/brand-r-comm-logo-2.png'; }} alt="Brand R.Comm" className="h-20 sm:h-26 md:h-32 lg:h-38 object-contain drop-shadow-2xl" />
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold leading-[1.2] mb-4 text-white drop-shadow-lg max-w-4xl">
              Closing the knowledge gap, <br className="hidden md:block"/> <span className="text-[#a3d95b] italic font-normal">from soil to market.</span>
            </h1>
            <p className="text-sm sm:text-base md:text-lg text-white/95 max-w-3xl mx-auto leading-relaxed mb-8 drop-shadow px-2">
              BRAND R.Comm 2025 brought policymakers, scientists and India's top agri-input companies onto one stage to build a single idea — that farmer prosperity starts with communication that is clear, timely and trustworthy.
            </p>

            {/* Event Metadata Cards Grid — Responsive 4 Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 md:gap-4 w-full max-w-6xl mt-2 sm:mt-4 items-stretch">
              {/* Card 1: Event */}
              <div className="bg-black/40 backdrop-blur-md rounded-2xl p-3.5 sm:p-4 border border-white/15 shadow-lg hover:bg-black/55 hover:border-[#a3d95b]/50 transition-all duration-300 flex items-center gap-3.5 text-left h-full">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center shrink-0 text-[#a3d95b] shadow-inner">
                  <Star className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-[#a3d95b] font-mono text-[10px] font-bold uppercase tracking-widest mb-0.5">Event</div>
                  <div className="font-semibold text-xs sm:text-xs text-white leading-snug">BRAND R.Comm Summit & Awards</div>
                </div>
              </div>
              
              {/* Card 2: Venue */}
              <div className="bg-black/40 backdrop-blur-md rounded-2xl p-3.5 sm:p-4 border border-white/15 shadow-lg hover:bg-black/55 hover:border-[#a3d95b]/50 transition-all duration-300 flex items-center gap-3.5 text-left h-full">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center shrink-0 text-[#a3d95b] shadow-inner">
                  <MapPin className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-[#a3d95b] font-mono text-[10px] font-bold uppercase tracking-widest mb-0.5">Venue</div>
                  <div className="font-semibold text-xs sm:text-xs text-white leading-snug">Holiday Inn, Aerocity, New Delhi</div>
                </div>
              </div>

              {/* Card 3: Date */}
              <div className="bg-black/40 backdrop-blur-md rounded-2xl p-3.5 sm:p-4 border border-white/15 shadow-lg hover:bg-black/55 hover:border-[#a3d95b]/50 transition-all duration-300 flex items-center gap-3.5 text-left h-full">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center shrink-0 text-[#a3d95b] shadow-inner">
                  <Calendar className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-[#a3d95b] font-mono text-[10px] font-bold uppercase tracking-widest mb-0.5">Date</div>
                  <div className="font-semibold text-xs sm:text-xs text-white leading-snug">5 December 2025</div>
                </div>
              </div>

              {/* Card 4: After Event Report Button (Seamless Premium Glass CTA) */}
              <a 
                href="/After_Event_Report_Final.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-[#a3d95b]/25 via-black/40 to-black/50 backdrop-blur-md rounded-2xl p-3.5 sm:p-4 border border-[#a3d95b]/60 hover:border-[#a3d95b] shadow-xl hover:shadow-[0_0_25px_rgba(163,217,91,0.3)] hover:from-[#a3d95b]/35 transition-all duration-300 flex items-center justify-between gap-2.5 text-left group cursor-pointer h-full"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#a3d95b] text-brand-dark flex items-center justify-center shrink-0 shadow-md group-hover:scale-105 transition-transform">
                    <FileText className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[#a3d95b] font-mono text-[10px] font-bold uppercase tracking-widest mb-0.5">Report</div>
                    <div className="font-bold text-xs sm:text-xs text-white leading-snug">After Event Report</div>
                  </div>
                </div>
                <div className="w-8 h-8 rounded-lg bg-[#a3d95b]/20 border border-[#a3d95b]/30 flex items-center justify-center shrink-0 text-[#a3d95b] group-hover:bg-[#a3d95b] group-hover:text-brand-dark transition-all">
                  <Download className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
                </div>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Theme Section */}
      <section id="theme" className="py-24 bg-brand-surface">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <motion.div {...fadeInUp} transition={{ duration: 0.6 }}>
              <div className="text-brand-primary font-mono text-sm font-bold uppercase tracking-widest mb-4">The Theme</div>
              <h2 className="text-3xl md:text-4xl font-serif font-bold leading-tight mb-6">
                Integrating Communication from Soil to Market
              </h2>
              <div className="text-base text-brand-dark/80 leading-relaxed space-y-5">
                <p>
                  The inaugural session set the tone for the day, opened with a ceremonial lamp lighting and Saraswati Vandana, and framed the summit's national and global outlook on agri-communication.
                </p>
                <p>
                  Policymakers, scientists and industry leaders agreed on one thing: India's agriculture doesn't lack innovation, it lacks last-mile communication. Across every session, the same thread returned — soil data, seed science and new chemistry only create impact once it reaches a farmer in language and timing they can trust.
                </p>
                <p>
                  The day moved through five focused conversations — soil and seed, crop protection, fertiliser innovation, biologicals, and a closing CEO outlook — before culminating in a Gala Awards Night recognising the people and companies driving that change.
                </p>
              </div>
            </motion.div>

            <motion.div {...fadeInUp} transition={{ duration: 0.6, delay: 0.2 }} className="flex flex-col gap-6">
              <div className="bg-white p-8 md:p-10 rounded-2xl shadow-sm border border-brand-primary/10 relative">
                <div className="text-5xl text-brand-primary/20 font-serif absolute top-4 left-6">"</div>
                <p className="text-xl font-serif italic leading-relaxed text-brand-dark relative z-10 pt-2 mb-6">
                  In this digital era, communication must reach the right person at the right time — the transfer of knowledge from lab to land is essential for our progress.
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-brand-surface flex items-center justify-center overflow-hidden border border-brand-primary/20">
                    <img src="/speakers/Mr. Amit BK Khare.jpg" alt="Amit BK Khare" className="w-full h-full object-cover" onError={(e) => { e.target.style.display='none'; e.target.nextSibling.style.display='block'; }} />
                    <User className="text-brand-primary/50 hidden" size={24} />
                  </div>
                  <div>
                    <div className="font-bold text-sm uppercase tracking-wider text-brand-dark">Amit BK Khare</div>
                    <div className="text-xs text-brand-dark/60 font-mono mt-1">Founder & Managing Partner, Snail Integral</div>
                  </div>
                </div>
              </div>

              {/* Photo below quote card */}
              <div className="overflow-hidden rounded-2xl shadow-sm border border-brand-primary/10 group">
                <img 
                  src="/IMG_5791.jpg" 
                  alt="BRAND R.Comm Stage" 
                  className="w-full h-64 md:h-72 object-cover group-hover:scale-105 transition-transform duration-500" 
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="relative z-20 bg-brand-primary py-6 border-y border-brand-primary/20 shadow-lg">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-0 divide-x divide-white/20"
          >
            {stats.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <div key={i} className="px-4 flex flex-col items-center text-center">
                  <Icon className="text-white/80 w-5 h-5 mb-2" />
                  <div className="text-3xl md:text-4xl font-sans font-bold text-white mb-1">
                    <AnimatedCounter value={stat.value} />
                  </div>
                  <div className="text-[10px] md:text-[11px] font-mono font-bold text-white uppercase tracking-widest">{stat.label}</div>
                </div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Agenda Section */}
      <section id="agenda" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div {...fadeInUp} className="mb-12 text-center max-w-3xl mx-auto">
            <div className="text-brand-primary font-mono text-sm font-bold uppercase tracking-widest mb-3">On the day</div>
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-3">Six conversations, one throughline</h2>
            <p className="text-lg text-brand-dark/80">Each session built on the last — from the ground up, literally.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sessions.map((session, i) => (
              <motion.div 
                key={i}
                {...fadeInUp}
                transition={{ delay: i * 0.1 }}
                className="bg-brand-surface rounded-2xl overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border border-brand-primary/10 group flex flex-col justify-between"
              >
                <div>
                  <div className="h-52 md:h-56 overflow-hidden bg-brand-primary/5 relative">
                    {session.videoUrl ? (
                      <a
                        href={session.videoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block w-full h-full"
                        title="Watch Panel Recording on YouTube"
                      >
                        <img 
                          src={session.img.startsWith('/') ? session.img : `/seasons/season-3/sessions/${session.img}`} 
                          alt={session.title} 
                          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500 cursor-pointer" 
                          onError={(e) => { e.target.src = `/on-the-end/${session.img}`; }}
                        />
                      </a>
                    ) : (
                      <img 
                        src={session.img.startsWith('/') ? session.img : `/seasons/season-3/sessions/${session.img}`} 
                        alt={session.title} 
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500" 
                        onError={(e) => { e.target.src = `/on-the-end/${session.img}`; }}
                      />
                    )}
                  </div>
                  <div className="p-6 flex flex-col justify-between">
                    <div>
                      <div className="text-brand-primary font-mono text-[10px] font-bold uppercase tracking-widest mb-2">{session.label}</div>
                      <h3 className="text-lg font-bold font-serif leading-tight mb-2 text-brand-dark">{session.title}</h3>
                      <p className="text-brand-dark/70 leading-relaxed text-sm">{session.desc}</p>
                    </div>
                    {session.videoUrl && (
                      <a
                        href={session.videoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 mt-4 pt-3 border-t border-brand-primary/10 text-xs font-bold text-[#2d5a27] hover:text-[#183815] transition-colors group/btn"
                      >
                        <Play className="w-3.5 h-3.5 fill-[#2d5a27] text-[#2d5a27] group-hover/btn:fill-[#183815] group-hover/btn:text-[#183815] transition-colors" />
                        <span>Watch Panel Discussion</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 transition-transform" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Speakers Section */}
      <section id="speakers" className="py-20 bg-brand-surface">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div {...fadeInUp} className="mb-14 text-center max-w-3xl mx-auto">
            <div className="text-brand-primary font-mono text-xs font-bold uppercase tracking-widest mb-2.5">
              Voices from the stage
            </div>
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-3 text-brand-dark">
              32+ leaders who shaped the conversation
            </h2>
            <p className="text-base text-brand-dark/75 leading-relaxed">
              Scientists, CEOs and policy leaders who spoke across the day's five sessions.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-x-6 gap-y-10">
            {speakers.map((speaker, i) => (
              <motion.div 
                key={i}
                {...fadeInUp}
                transition={{ delay: (i % 6) * 0.03 }}
                className="flex flex-col items-center text-center group cursor-default"
              >
                <div className="w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden mb-3 relative border-2 border-brand-primary/10 group-hover:border-brand-primary transition-colors duration-300 shadow-sm bg-white flex items-center justify-center">
                  <SpeakerImage speaker={speaker} />
                </div>
                <h3 className="font-semibold text-sm md:text-base text-brand-dark group-hover:text-brand-primary transition-colors duration-200 leading-snug mb-0.5">
                  {speaker.name}
                </h3>
                <p className="text-[11px] md:text-xs text-brand-dark/65 leading-relaxed font-sans font-medium px-1">
                  {speaker.role}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards Section */}
      <section id="awards" className="py-12 md:py-16 bg-white text-brand-dark">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div {...fadeInUp} className="mb-6 md:mb-8">
            <div className="text-brand-primary font-mono text-xs font-bold uppercase tracking-widest mb-1.5">Gala Awards Night</div>
            <h2 className="text-2xl md:text-3xl font-serif font-bold mb-3 text-brand-dark">Recognising the builders of trust</h2>
            <p className="text-sm md:text-base text-brand-dark/70 max-w-2xl leading-relaxed">
              After a live performance by poet Dr. Varsha Singh, the evening honoured 20 companies and individuals across two categories — nomination-based and jury-based — for closing the gap between innovation and adoption.
            </p>
          </motion.div>

          {/* Lifetime Achievement */}
          <motion.div {...fadeInUp} className="bg-brand-surface rounded-2xl overflow-hidden border border-brand-primary/10 mb-10 shadow-xs">
            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="h-52 md:h-auto overflow-hidden">
                <img src="/rg-agarwal.webp" alt="Dr. R. G. Agarwal" className="w-full h-full object-cover" onError={(e) => {e.target.style.display='none'; e.target.parentElement.classList.add('bg-brand-primary/10')}} />
              </div>
              <div className="p-6 md:p-8 flex flex-col justify-center">
                <div className="text-brand-primary font-mono text-[10px] md:text-xs font-bold uppercase tracking-widest mb-2">Highest Honour • Lifetime Achievement</div>
                <h3 className="text-xl md:text-2xl font-serif font-bold text-brand-dark mb-1">Dr. R. G. Agarwal</h3>
                <div className="text-xs md:text-sm font-sans font-medium text-brand-primary/80 mb-4">Chairman Emeritus, Dhanuka Agritech Ltd.</div>
                <p className="text-brand-dark/70 leading-relaxed text-xs md:text-sm">
                  Honoured for decades of contribution to India's agri-industry and an unwavering commitment to farmer empowerment. Unable to attend in person due to a family emergency, Dr. Agarwal shared his message and blessings through a video address that moved the room.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Nomination Awards Grid */}
          <div className="flex items-center justify-between border-b border-brand-primary/10 pb-3 mb-6">
            <h3 className="text-lg md:text-xl font-serif font-bold text-brand-dark">Nomination-Based Awards</h3>
            <span className="text-brand-primary font-mono text-[10px] md:text-xs uppercase tracking-widest font-bold">11 Winners</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
            {awards.map((award, i) => (
              <motion.div 
                key={i} 
                {...fadeInUp} 
                transition={{ delay: (i % 3) * 0.1 }}
                className="bg-brand-surface rounded-2xl overflow-hidden border border-brand-primary/10 group hover:border-brand-primary/50 transition-colors duration-300"
              >
                <div className="h-44 md:h-52 overflow-hidden bg-white">
                  <img src={`/brand_rcomm_award_images_named/${award.title}.jpg`} alt={award.title} className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500" onError={(e) => { e.target.src = `/Awards/${award.img}`; }} />
                </div>
                <div className="p-4 md:p-5">
                  <div className="text-brand-primary font-mono text-[9px] md:text-[10px] font-bold uppercase tracking-widest mb-1">{award.category}</div>
                  <h4 className="text-base font-serif font-bold text-brand-dark mb-1 leading-snug">{award.title}</h4>
                  <div className="text-xs font-sans font-medium text-brand-primary/80 mb-2">{award.winner}</div>
                  <p className="text-brand-dark/60 text-[11px] leading-relaxed">{award.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Jury-Based Awards Grid */}
          <div className="flex items-center justify-between border-b border-brand-primary/10 pb-3 mb-6 mt-10 md:mt-12">
            <h3 className="text-lg md:text-xl font-serif font-bold text-brand-dark">Jury-Based Awards</h3>
            <span className="text-brand-primary font-mono text-[10px] md:text-xs uppercase tracking-widest font-bold">9 Winners</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
            {juryAwards.map((award, i) => (
              <motion.div 
                key={i} 
                {...fadeInUp} 
                transition={{ delay: (i % 3) * 0.1 }}
                className="bg-brand-surface rounded-2xl overflow-hidden border border-brand-primary/10 group hover:border-brand-primary/50 transition-colors duration-300"
              >
                <div className="h-44 md:h-52 overflow-hidden bg-white">
                  <img src={`/brand_rcomm_award_images_named/${award.title}.jpg`} alt={award.title} className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500" onError={(e) => { e.target.src = `/Awards/${award.img}`; }} />
                </div>
                <div className="p-4 md:p-5">
                  <div className="text-brand-primary font-mono text-[9px] md:text-[10px] font-bold uppercase tracking-widest mb-1">{award.category}</div>
                  <h4 className="text-base font-serif font-bold text-brand-dark mb-1 leading-snug">{award.title}</h4>
                  <div className="text-xs font-sans font-medium text-brand-primary/80 mb-2">{award.winner}</div>
                  <p className="text-brand-dark/60 text-[11px] leading-relaxed">{award.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 9 — Partners & Sponsors */}
      <section id="partners" className="py-10 sm:py-12 bg-brand-surface border-t border-brand-primary/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
          <motion.div {...fadeInUp} className="mb-6 sm:mb-8 text-center max-w-3xl mx-auto">
            <div className="text-[#5b8432] font-mono text-[11px] font-bold uppercase tracking-[0.18em] mb-1">
              GRATITUDE
            </div>
            <h2 className="text-2xl md:text-3xl font-serif font-bold mb-1.5 text-brand-dark leading-tight">
              Sponsors, partners and brands <span className="text-[#5b8432] italic font-normal whitespace-nowrap">that trust us</span>
            </h2>
            <p className="text-xs sm:text-sm text-brand-dark/70 font-sans max-w-lg mx-auto leading-relaxed">
              The companies and associations who made the third edition possible.
            </p>
          </motion.div>

          <motion.div {...fadeInUp} className="bg-brand-surface rounded-3xl p-4 sm:p-6 border border-brand-primary/15 shadow-sm space-y-5 sm:space-y-6">
            {/* ROW 1: POWERED BY & SUPPORTED BY */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              <div className="flex flex-col items-center">
                <h3 className="text-center font-mono text-[11px] sm:text-xs font-bold text-brand-dark/80 tracking-[0.18em] uppercase mb-2">
                  POWERED BY
                </h3>
                <div className="w-full bg-white rounded-2xl px-5 sm:px-8 py-2.5 sm:py-3 border border-brand-primary/10 shadow-xs flex flex-wrap items-center justify-center gap-6 h-full min-h-[75px] sm:min-h-[95px]">
                  {season3Sponsors.poweredBy.map((logo, idx) => (
                    <img
                      key={idx}
                      src={logo.src}
                      alt={logo.name}
                      loading="lazy"
                      decoding="async"
                      className={logo.className || "max-h-20 sm:max-h-28 md:max-h-32 max-w-[240px] sm:max-w-[340px] object-contain hover:scale-105 transition-transform duration-300"}
                    />
                  ))}
                </div>
              </div>

              <div className="flex flex-col items-center">
                <h3 className="text-center font-mono text-[11px] sm:text-xs font-bold text-brand-dark/80 tracking-[0.18em] uppercase mb-2">
                  SUPPORTED BY
                </h3>
                <div className="w-full bg-white rounded-2xl px-5 sm:px-8 py-2.5 sm:py-3 border border-brand-primary/10 shadow-xs flex flex-wrap items-center justify-center gap-6 h-full min-h-[75px] sm:min-h-[95px]">
                  {season3Sponsors.supportedBy.map((logo, idx) => (
                    <img
                      key={idx}
                      src={logo.src}
                      alt={logo.name}
                      loading="lazy"
                      decoding="async"
                      className={logo.className || "max-h-20 sm:max-h-28 md:max-h-32 max-w-[240px] sm:max-w-[340px] object-contain hover:scale-105 transition-transform duration-300"}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* ROW 2: SPONSORED BY (FULL WIDTH) */}
            <div className="flex flex-col items-center">
              <h3 className="text-center font-mono text-[11px] sm:text-xs font-bold text-brand-dark/80 tracking-[0.18em] uppercase mb-2">
                SPONSORED BY
              </h3>
              <div className="w-full bg-white rounded-2xl px-6 sm:px-10 py-2.5 sm:py-3.5 border border-brand-primary/10 shadow-xs flex flex-wrap items-center justify-evenly sm:justify-center gap-6 sm:gap-10 md:gap-14 min-h-[80px] sm:min-h-[105px]">
                {season3Sponsors.sponsoredBy.map((logo, idx) => (
                  <img
                    key={idx}
                    src={logo.src}
                    alt={logo.name}
                    loading="lazy"
                    decoding="async"
                    className={logo.className || "max-h-22 sm:max-h-30 md:max-h-34 max-w-[260px] sm:max-w-[380px] object-contain hover:scale-105 transition-transform duration-300"}
                  />
                ))}
              </div>
            </div>

            {/* ROW 3: KIT SPONSOR, MEMENTO SPONSOR, RESEARCH PARTNER, PODCAST PARTNER (4-COL GRID) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              <div className="flex flex-col items-center">
                <h3 className="text-center font-mono text-[11px] sm:text-xs font-bold text-brand-dark/80 tracking-[0.18em] uppercase mb-2">
                  KIT SPONSOR
                </h3>
                <div className="w-full bg-white rounded-2xl px-4 sm:px-6 py-2.5 sm:py-3 border border-brand-primary/10 shadow-xs flex flex-wrap items-center justify-center gap-4 h-full min-h-[75px] sm:min-h-[95px]">
                  {season3Sponsors.kitSponsor.map((logo, idx) => (
                    <img
                      key={idx}
                      src={logo.src}
                      alt={logo.name}
                      loading="lazy"
                      decoding="async"
                      className={logo.className || "max-h-20 sm:max-h-26 md:max-h-30 max-w-[220px] sm:max-w-[320px] object-contain hover:scale-105 transition-transform duration-300"}
                    />
                  ))}
                </div>
              </div>

              <div className="flex flex-col items-center">
                <h3 className="text-center font-mono text-[11px] sm:text-xs font-bold text-brand-dark/80 tracking-[0.18em] uppercase mb-2">
                  MEMENTO SPONSOR
                </h3>
                <div className="w-full bg-white rounded-2xl px-4 sm:px-6 py-2.5 sm:py-3 border border-brand-primary/10 shadow-xs flex flex-wrap items-center justify-center gap-4 h-full min-h-[75px] sm:min-h-[95px]">
                  {season3Sponsors.mementoSponsor.map((logo, idx) => (
                    <img
                      key={idx}
                      src={logo.src}
                      alt={logo.name}
                      loading="lazy"
                      decoding="async"
                      className={logo.className || "max-h-20 sm:max-h-26 md:max-h-30 max-w-[220px] sm:max-w-[320px] object-contain hover:scale-105 transition-transform duration-300"}
                    />
                  ))}
                </div>
              </div>

              <div className="flex flex-col items-center">
                <h3 className="text-center font-mono text-[11px] sm:text-xs font-bold text-brand-dark/80 tracking-[0.18em] uppercase mb-2">
                  RESEARCH PARTNER
                </h3>
                <div className="w-full bg-white rounded-2xl px-4 sm:px-6 py-2.5 sm:py-3 border border-brand-primary/10 shadow-xs flex flex-wrap items-center justify-center gap-4 h-full min-h-[75px] sm:min-h-[95px]">
                  {season3Sponsors.researchPartner.map((logo, idx) => (
                    <img
                      key={idx}
                      src={logo.src}
                      alt={logo.name}
                      loading="lazy"
                      decoding="async"
                      className={logo.className || "max-h-20 sm:max-h-26 md:max-h-30 max-w-[220px] sm:max-w-[320px] object-contain hover:scale-105 transition-transform duration-300"}
                    />
                  ))}
                </div>
              </div>

              <div className="flex flex-col items-center">
                <h3 className="text-center font-mono text-[11px] sm:text-xs font-bold text-brand-dark/80 tracking-[0.18em] uppercase mb-2">
                  PODCAST PARTNER
                </h3>
                <div className="w-full bg-white rounded-2xl px-4 sm:px-6 py-2.5 sm:py-3 border border-brand-primary/10 shadow-xs flex flex-wrap items-center justify-center gap-4 h-full min-h-[75px] sm:min-h-[95px]">
                  {season3Sponsors.podcastPartner.map((logo, idx) => (
                    <img
                      key={idx}
                      src={logo.src}
                      alt={logo.name}
                      loading="lazy"
                      decoding="async"
                      className={logo.className || "max-h-20 sm:max-h-26 md:max-h-30 max-w-[220px] sm:max-w-[320px] object-contain hover:scale-105 transition-transform duration-300"}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* ROW 4: INDUSTRY ASSOCIATION PARTNER (FULL WIDTH) */}
            <div className="flex flex-col items-center">
              <h3 className="text-center font-mono text-[11px] sm:text-xs font-bold text-brand-dark/80 tracking-[0.18em] uppercase mb-2">
                INDUSTRY ASSOCIATION PARTNER
              </h3>
              <div className="w-full bg-white rounded-2xl px-6 sm:px-10 py-2.5 sm:py-3.5 border border-brand-primary/10 shadow-xs flex flex-wrap items-center justify-evenly sm:justify-center gap-6 sm:gap-10 md:gap-14 min-h-[80px] sm:min-h-[105px]">
                {season3Sponsors.industryAssociations.map((logo, idx) => (
                  <img
                    key={idx}
                    src={logo.src}
                    alt={logo.name}
                    loading="lazy"
                    decoding="async"
                    className={logo.className || "max-h-22 sm:max-h-30 md:max-h-34 max-w-[260px] sm:max-w-[380px] object-contain hover:scale-105 transition-transform duration-300"}
                  />
                ))}
              </div>
            </div>

            {/* ROW 5: STRATEGIC PARTNER, GLOBAL PARTNER, MEDIA PARTNER (3-COL GRID) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              <div className="flex flex-col items-center">
                <h3 className="text-center font-mono text-[11px] sm:text-xs font-bold text-brand-dark/80 tracking-[0.18em] uppercase mb-2">
                  STRATEGIC PARTNER
                </h3>
                <div className="w-full bg-white rounded-2xl px-4 sm:px-6 py-2.5 sm:py-3 border border-brand-primary/10 shadow-xs flex flex-wrap items-center justify-evenly sm:justify-center gap-5 sm:gap-7 h-full min-h-[75px] sm:min-h-[95px]">
                  {season3Sponsors.strategicPartners.map((logo, idx) => (
                    <img
                      key={idx}
                      src={logo.src}
                      alt={logo.name}
                      loading="lazy"
                      decoding="async"
                      className={logo.className || "max-h-20 sm:max-h-26 md:max-h-30 max-w-[220px] sm:max-w-[320px] object-contain hover:scale-105 transition-transform duration-300"}
                    />
                  ))}
                </div>
              </div>

              <div className="flex flex-col items-center">
                <h3 className="text-center font-mono text-[11px] sm:text-xs font-bold text-brand-dark/80 tracking-[0.18em] uppercase mb-2">
                  GLOBAL PARTNER
                </h3>
                <div className="w-full bg-white rounded-2xl px-4 sm:px-6 py-2.5 sm:py-3 border border-brand-primary/10 shadow-xs flex flex-wrap items-center justify-evenly sm:justify-center gap-5 sm:gap-7 h-full min-h-[75px] sm:min-h-[95px]">
                  {season3Sponsors.globalPartner.map((logo, idx) => (
                    <img
                      key={idx}
                      src={logo.src}
                      alt={logo.name}
                      loading="lazy"
                      decoding="async"
                      className={logo.className || "max-h-20 sm:max-h-26 md:max-h-30 max-w-[220px] sm:max-w-[320px] object-contain hover:scale-105 transition-transform duration-300"}
                    />
                  ))}
                </div>
              </div>

              <div className="flex flex-col items-center">
                <h3 className="text-center font-mono text-[11px] sm:text-xs font-bold text-brand-dark/80 tracking-[0.18em] uppercase mb-2">
                  MEDIA PARTNER
                </h3>
                <div className="w-full bg-white rounded-2xl px-4 sm:px-6 py-2.5 sm:py-3 border border-brand-primary/10 shadow-xs flex flex-wrap items-center justify-evenly sm:justify-center gap-5 sm:gap-7 h-full min-h-[75px] sm:min-h-[95px]">
                  {season3Sponsors.mediaPartners.map((logo, idx) => (
                    <img
                      key={idx}
                      src={logo.src}
                      alt={logo.name}
                      loading="lazy"
                      decoding="async"
                      className={logo.className || "max-h-20 sm:max-h-26 md:max-h-30 max-w-[220px] sm:max-w-[320px] object-contain hover:scale-105 transition-transform duration-300"}
                    />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Glimpses Section */}
      <section id="glimpses" className="py-12 md:py-16 bg-brand-surface text-brand-dark">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div {...fadeInUp} className="mb-6 md:mb-8">
            <div className="text-brand-primary font-mono text-xs font-bold uppercase tracking-widest mb-1.5">GLIMPSES</div>
            <h2 className="text-2xl md:text-3xl font-serif font-bold mb-2 text-brand-dark">From the floor</h2>
            <p className="text-sm text-brand-dark/70 max-w-xl leading-relaxed">
              The CEO panel, the audience, and the rooms where these conversations happened.
            </p>
          </motion.div>

          {/* 6-Card Compact Preview Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
            {sessionGroupImages.slice(0, 5).map((src, i) => (
              <motion.div 
                key={i} 
                {...fadeInUp} 
                transition={{ delay: i * 0.1 }}
                onClick={() => setSelectedImageIndex(i)}
                className="group relative h-[160px] md:h-[180px] overflow-hidden rounded-2xl shadow-sm border border-brand-primary/10 hover:shadow-md transition-all duration-300 cursor-pointer"
              >
                <img src={src} alt={`Glimpse ${i+1}`} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                  <span className="opacity-0 group-hover:opacity-100 bg-white/90 text-brand-dark px-3 py-1.5 rounded-full text-xs font-bold transition-opacity duration-300 shadow-md">
                    View Photo
                  </span>
                </div>
              </motion.div>
            ))}

            {/* 6th Card: VIEW GALLERY Overlay */}
            <motion.div
              {...fadeInUp}
              transition={{ delay: 0.5 }}
              onClick={() => setIsGalleryOpen(true)}
              className="group relative h-[160px] md:h-[180px] rounded-2xl overflow-hidden cursor-pointer shadow-sm border border-brand-primary/10 hover:shadow-md transition-all duration-300 w-full"
            >
              <div className="absolute inset-0">
                <img 
                  src={sessionGroupImages[5]} 
                  alt="View Full Gallery" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                />
              </div>
              <div className="absolute inset-0 bg-white/40 group-hover:bg-white/20 transition-colors duration-300 backdrop-blur-[2px]" />
              <div className="absolute inset-0 z-10 flex flex-col items-center justify-center p-4">
                <button 
                  type="button"
                  className="bg-[#5b8a41] hover:bg-[#4d7836] text-white px-6 py-2.5 rounded-lg font-bold text-xs md:text-sm tracking-wide transition-all duration-300 shadow-md flex items-center gap-2 cursor-pointer whitespace-nowrap"
                >
                  <ImageIcon className="w-4 h-4 flex-shrink-0" />
                  <span>VIEW GALLERY</span>
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Gallery Grid Modal */}
      <AnimatePresence>
        {isGalleryOpen && (
          <div className="fixed inset-0 z-[100] flex flex-col bg-white overflow-hidden h-screen w-screen">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-white"
            />
            
            {/* Modal Header */}
            <div className="relative z-10 flex items-center justify-between px-6 md:px-10 py-5 border-b border-gray-100 bg-white/95 backdrop-blur-md sticky top-0 shadow-xs">
              <div>
                <h3 className="font-serif text-2xl md:text-3xl text-brand-dark font-bold">Event Floor Gallery</h3>
                <p className="text-xs text-brand-primary font-mono font-bold mt-1 uppercase tracking-widest">{allGalleryImages.length} Event Photos</p>
              </div>
              <button 
                onClick={() => setIsGalleryOpen(false)}
                className="p-2.5 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors text-gray-700 cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Modal Body - Full Photos Grid */}
            <div className="relative z-10 flex-1 overflow-y-auto p-4 md:p-8 bg-gray-50/50">
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 max-w-7xl mx-auto pb-12">
                {allGalleryImages.map((src, index) => (
                  <motion.div 
                    key={index} 
                    initial={{ opacity: 0, scale: 0.95, y: 10 }}
                    whileInView={{ opacity: 1, scale: 1, y: 0 }}
                    viewport={{ once: true, margin: "50px" }}
                    transition={{ duration: 0.3, delay: (index % 6) * 0.05 }}
                    onClick={() => setSelectedImageIndex(index)}
                    className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 group cursor-pointer bg-gray-200 border border-black/5"
                  >
                    <img 
                      src={src} 
                      alt={`Gallery Photo ${index + 1}`} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors duration-300 flex items-center justify-center">
                      <span className="opacity-0 group-hover:opacity-100 bg-white/90 text-brand-dark px-3 py-1.5 rounded-full text-xs font-bold shadow-md transition-opacity duration-300">
                        Enlarge
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        )}
      </AnimatePresence>

      {/* Lightbox Modal for Single Fullscreen Image View */}
      <AnimatePresence>
        {selectedImageIndex !== null && (
          <div className="fixed inset-0 z-[110] bg-black/95 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="relative max-w-5xl max-h-[90vh] w-full flex items-center justify-center"
            >
              {/* Close Button */}
              <button 
                onClick={() => setSelectedImageIndex(null)}
                className="absolute top-4 right-4 z-20 p-3 bg-white/10 hover:bg-white/20 rounded-full text-white backdrop-blur-md transition-colors cursor-pointer"
                aria-label="Close image"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Prev Button */}
              <button 
                onClick={() => setSelectedImageIndex((prev) => (prev === 0 ? allGalleryImages.length - 1 : prev - 1))}
                className="absolute left-4 z-20 p-3 bg-white/10 hover:bg-white/20 rounded-full text-white backdrop-blur-md transition-colors cursor-pointer"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              {/* Image */}
              <img 
                src={allGalleryImages[selectedImageIndex]} 
                alt={`Full view ${selectedImageIndex + 1}`} 
                className="max-h-[85vh] max-w-full object-contain rounded-xl shadow-2xl"
              />

              {/* Next Button */}
              <button 
                onClick={() => setSelectedImageIndex((prev) => (prev === allGalleryImages.length - 1 ? 0 : prev + 1))}
                className="absolute right-4 z-20 p-3 bg-white/10 hover:bg-white/20 rounded-full text-white backdrop-blur-md transition-colors cursor-pointer"
                aria-label="Next image"
              >
                <ChevronRight className="w-6 h-6" />
              </button>

              {/* Image Counter */}
              <div className="absolute bottom-4 bg-black/60 px-4 py-1.5 rounded-full text-white/90 font-mono text-xs font-bold tracking-widest backdrop-blur-md">
                {selectedImageIndex + 1} / {allGalleryImages.length}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="bg-brand-surface text-brand-dark pt-10 pb-8 border-t border-brand-primary/15 text-center">
        <div className="max-w-7xl mx-auto px-6 flex flex-col items-center">
          <div className="flex flex-col items-center justify-center text-center gap-6 pb-8 border-b border-brand-primary/10 w-full">
            <div className="flex flex-col items-center text-center">
              <div className="text-brand-primary font-mono text-[10px] font-bold uppercase tracking-widest mb-2 flex items-center justify-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-primary" />
                LOOKING AHEAD
              </div>
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-brand-dark max-w-xl leading-snug text-center mx-auto">
                See you at the fourth edition of <span className="text-brand-primary italic font-normal">BRAND R.Comm.</span>
              </h2>
            </div>

            <div className="shrink-0">
              <Link
                href="/seasons/season-4"
                className="inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-brand-primary hover:bg-brand-primary-hover text-white font-sans font-bold text-xs rounded-full shadow-sm hover:shadow transition-all duration-300 hover:scale-105 group"
              >
                <span>Explore Season 4</span>
                <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-8 border-b border-brand-primary/10 w-full text-center">
            <div className="space-y-2 flex flex-col items-center text-center">
              <div className="text-brand-primary font-mono text-[9px] font-bold uppercase tracking-widest">Organizer</div>
              <h3 className="font-serif font-bold text-base text-brand-dark">Snail Integral</h3>
              <p className="leading-relaxed text-brand-dark/70 text-xs font-sans text-center">
                Unit 1107 & 1108, 11th Floor, Iconic Tower, Corenthum Complex<br />
                A-41, Sector 62, Near Noida Electronic City Metro Station<br />
                Noida - 201301 (UP) India
              </p>
            </div>

            <div className="space-y-2 flex flex-col items-center text-center">
              <div className="text-brand-primary font-mono text-[9px] font-bold uppercase tracking-widest">Contact & Inquiries</div>
              <div className="space-y-1.5 text-xs font-sans text-brand-dark/80 font-medium flex flex-col items-center">
                <p>
                  <a href="tel:+919354342588" className="hover:text-brand-primary transition-colors inline-flex items-center justify-center gap-1.5">
                    <Phone size={13} className="text-brand-primary" />
                    <span>+91 93543 42588</span>
                  </a>
                </p>
                <p>
                  <a href="tel:+918750807676" className="hover:text-brand-primary transition-colors inline-flex items-center justify-center gap-1.5">
                    <Phone size={13} className="text-brand-primary" />
                    <span>+91 87508 07676</span>
                  </a>
                </p>
                <p>
                  <a href="mailto:info@snailintegral.com" className="hover:text-brand-primary transition-colors inline-flex items-center justify-center gap-1.5">
                    <Mail size={13} className="text-brand-primary" />
                    <span>info@snailintegral.com</span>
                  </a>
                </p>
              </div>
            </div>

            <div className="space-y-2 flex flex-col items-center text-center">
              <div className="text-brand-primary font-mono text-[9px] font-bold uppercase tracking-widest">Official Website</div>
              <p className="text-xs text-brand-dark/70 text-center max-w-xs mx-auto">
                Explore our initiatives, recap videos, and summit updates.
              </p>
              <div className="flex justify-center">
                <a 
                  href="https://www.snailintegral.com" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="inline-flex items-center justify-center gap-1.5 text-xs font-bold text-brand-primary hover:text-brand-primary-hover transition-colors border-b border-brand-primary/30 pb-0.5"
                >
                  <Globe size={13} />
                  <span>www.snailintegral.com</span>
                  <ArrowRight size={13} />
                </a>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col items-center justify-center gap-2 text-center text-[9px] md:text-[10px] font-mono tracking-wider text-brand-dark/50 uppercase w-full">
            <div>© 2025 SNAIL INTEGRAL PVT. LTD. — ALL RIGHTS RESERVED</div>
            <div>BRAND R.COMM AGRICULTURE & RURAL COMMUNICATION SUMMIT & AWARDS</div>
          </div>
        </div>
      </footer>
    </main>
  );
}
