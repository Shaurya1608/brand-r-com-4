import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import SponsorsShowcaseSection from "@/components/SponsorsShowcaseSection";
import AboutSection from "@/components/AboutSection";
import ByTheNumbers from "@/components/ByTheNumbers";
import WhyAttend from "@/components/WhyAttend";
import WhoShouldAttend from "@/components/WhoShouldAttend";
import EventHighlights from "@/components/EventHighlights";
import AgendaSection from "@/components/AgendaSection";
import SpeakersSection from "@/components/SpeakersSection";
import JurySection from "@/components/JurySection";
import AwardsSection from "@/components/AwardsSection";
import LastSeasonWinnersSection from "@/components/LastSeasonWinnersSection";
import AwardCategoriesSection from "@/components/AwardCategoriesSection";
import WinnerBenefitsSection from "@/components/WinnerBenefitsSection";
import RequiredDocumentsSection from "@/components/RequiredDocumentsSection";
import DelegateRegistrationSection from "@/components/DelegateRegistrationSection";
import CoffeeTableBook from "@/components/CoffeeTableBook";
import SponsorshipSection from "@/components/SponsorshipSection";
import GeneralSponsorshipSection from "@/components/GeneralSponsorshipSection";
import RegistrationFlowSection from "@/components/RegistrationFlowSection";
import PastEditionsSection from "@/components/PastEditionsSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import EcosystemPartnersSection from "@/components/EcosystemPartnersSection";
import OrganiserSection from "@/components/OrganiserSection";
import FaqSection from "@/components/FaqSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import ScrollToTopButton from "@/components/ScrollToTopButton";

export default function LiveEventHome() {
  return (
    <main className="min-h-screen bg-brand-surface text-brand-dark font-sans selection:bg-brand-primary selection:text-white">
      <Navbar />
      <Hero />
      <SponsorsShowcaseSection />
      <ByTheNumbers />
      <AboutSection />
      <WhyAttend />
      <WhoShouldAttend />
      <EventHighlights />
      <AgendaSection />
      <SpeakersSection />
      <JurySection />
      <AwardCategoriesSection />
      <WinnerBenefitsSection />
      <AwardsSection />
      <LastSeasonWinnersSection />
      {/* <RequiredDocumentsSection /> */}
      <SponsorshipSection />
      <GeneralSponsorshipSection />
      <DelegateRegistrationSection />
      <CoffeeTableBook />
      {/* <RegistrationFlowSection /> */}
      <PastEditionsSection />
      {/* <TestimonialsSection /> */}
      {/* <EcosystemPartnersSection /> */}
      <OrganiserSection />
      {/* <FaqSection /> */}
      <ContactSection />
      <Footer />
      <WhatsAppButton />
      <ScrollToTopButton />
    </main>
  );
}
