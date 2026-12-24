import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Preloader from "@/components/ui/Preloader";
import Hero from "@/components/sections/Hero";
import BeyondTheCode from "@/components/sections/BeyondTheCode";
import AboutEducationSplit from "@/components/sections/AboutEducationSplit";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import Experience from "@/components/sections/Experience";
import ResumeDetails from "@/components/sections/ResumeDetails";
import GitHub from "@/components/sections/GitHub";
import ActivityProfiles from "@/components/sections/ActivityProfiles";
import DynamicFavicon from "@/components/ui/DynamicFavicon";
import PortfolioTerminal from "@/components/ui/PortfolioTerminal";
import SmoothScroll from "@/components/ui/SmoothScroll";
import ImageProtection from "@/components/ui/ImageProtection";
import Announcement from "@/components/ui/Announcement";
import Bookmarks from "@/components/sections/Bookmarks";
import ProfileActivityMap from "@/components/sections/ProfileActivityMap";
import PreviewWindow from "@/components/ui/PreviewWindow";
import HeroMediaSlideshow from "@/components/sections/HeroMediaSlideshow";
import HeroBackdrop from "@/components/sections/HeroBackdrop";
import ProfileViewer from "@/components/ui/ProfileViewer";
import BookingModal from "@/components/ui/BookingModal";
import ContactModal from "@/components/ui/ContactModal";
import MascotChat from "@/components/ui/MascotChat";
import { getPortfolioContent } from "@/lib/portfolio-content";
import { PortfolioContentProvider } from "@/components/studio/PortfolioContentProvider";

export const dynamic = "force-dynamic";

export default async function Home() {
  const content = await getPortfolioContent();
  return (
    <PortfolioContentProvider content={content}>
      <DynamicFavicon />
      <SmoothScroll />
      <ImageProtection />
      <PortfolioTerminal />
      <MascotChat />
      <ProfileViewer />
      <Preloader><Announcement /></Preloader>
      <Navbar />
      <main className="relative bg-hero text-ink">
        <div className="relative w-full overflow-x-clip">
          <div className="hero-story">
            <HeroBackdrop />
            <Hero />
            <BeyondTheCode />
          </div>
          <AboutEducationSplit />
          <Projects />
          <Bookmarks />
          <ResumeDetails />
          <Experience />
          <Skills>
            <HeroMediaSlideshow />
          </Skills>
          <ProfileActivityMap />
          <ActivityProfiles>
            <GitHub />
          </ActivityProfiles>
        </div>
      </main>
      <div id="contact-astronaut-anchor" className="h-px w-px" aria-hidden="true" />
      <Footer />
      <PreviewWindow />
      <BookingModal />
      <ContactModal />
    </PortfolioContentProvider>
  );
}
