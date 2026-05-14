"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import AboutMetric from '@/components/sections/about/AboutMetric';
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import FeatureCardTwentyThree from '@/components/sections/feature/FeatureCardTwentyThree';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import HeroSplitKpi from '@/components/sections/hero/HeroSplitKpi';
import MetricCardSeven from '@/components/sections/metrics/MetricCardSeven';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardFifteen from '@/components/sections/testimonial/TestimonialCardFifteen';
import { Server, Star } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-stagger"
        defaultTextAnimation="reveal-blur"
        borderRadius="pill"
        contentWidth="smallMedium"
        sizing="mediumLargeSizeLargeTitles"
        background="noise"
        cardStyle="inset"
        primaryButtonStyle="primary-glow"
        secondaryButtonStyle="layered"
        headingFontWeight="extrabold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "About",
          id: "about",
        },
        {
          name: "Services",
          id: "features",
        },
        {
          name: "FAQ",
          id: "faq",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="DPC"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitKpi
      background={{
        variant: "glowing-orb",
      }}
      title="Damietta Port Center: Future-Ready Maritime Logistics"
      description="Streamlining global supply chains with advanced automation, cold storage, and 24/7 intelligent logistics support."
      kpis={[
        {
          value: "24/7",
          label: "Operational Uptime",
        },
        {
          value: "99%",
          label: "Handling Precision",
        },
        {
          value: "Global",
          label: "Shipping Network",
        },
      ]}
      enableKpiAnimation={true}
      buttons={[
        {
          text: "Contact Support",
          href: "#contact",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/logistics-means-transport-together-with-technological-futuristic-holograms_23-2151662922.jpg"
      imageAlt="Damietta Port digital operations"
      mediaAnimation="slide-up"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/logistics-means-transport-together-with-technological-futuristic-holograms_23-2151662994.jpg",
          alt: "Maritime logistics expert",
        },
        {
          src: "http://img.b2bpic.net/free-photo/woman-army-officer-coordinating-special-operations-mission-command-post_482257-89859.jpg",
          alt: "Operations command specialist",
        },
        {
          src: "http://img.b2bpic.net/free-photo/close-up-scientist-analysing-health-informations-tablet-while-specialist-sport-supervises-exercise-sportsman-monitoring-his-physical-endurance-examining-medical-scan-notepad-laboratory_482257-13199.jpg",
          alt: "Data analysis lead",
        },
        {
          src: "http://img.b2bpic.net/free-photo/logistics-means-transport-together-with-technological-futuristic-holograms_23-2151662951.jpg",
          alt: "Port infrastructure consultant",
        },
        {
          src: "http://img.b2bpic.net/free-photo/smiling-businessman-standing-airport_107420-85035.jpg",
          alt: "Logistics manager",
        },
      ]}
      avatarText="Trusted by 500+ global partners"
      marqueeItems={[
        {
          type: "text",
          text: "Automated Handling",
        },
        {
          type: "text",
          text: "Cold Storage Expert",
        },
        {
          type: "text",
          text: "Real-time Connectivity",
        },
        {
          type: "text",
          text: "Suez Canal Proximity",
        },
        {
          type: "text",
          text: "24/7 Operations",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <AboutMetric
      useInvertedBackground={false}
      title="Our Strategic Advantage"
      metrics={[
        {
          icon: Star,
          label: "Proximity to Suez Canal",
          value: "Strategic",
        },
        {
          icon: Server,
          label: "AI-Driven Handling",
          value: "Advanced",
        },
        {
          icon: Star,
          label: "Cold Storage Capacity",
          value: "Massive",
        },
      ]}
      metricsAnimation="slide-up"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentyThree
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          id: "f1",
          title: "Smart Container Tracking",
          tags: [
            "AI",
            "Real-time",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-server-room-employee-analyzing-equipment-metrics-device-screen_482257-127123.jpg",
        },
        {
          id: "f2",
          title: "Global Route Optimization",
          tags: [
            "Planning",
            "Efficiency",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/technological-futuristic-holograms-logistics-means-transport_23-2151663060.jpg",
        },
        {
          id: "f3",
          title: "Industrial Machinery Maintenance",
          tags: [
            "Safety",
            "Reliability",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/female-engineer-control-panel-industrial-setting_23-2152006112.jpg",
        },
      ]}
      title="Core Logistics Capabilities"
      description="Leveraging world-class infrastructure and AI to optimize every link in your maritime supply chain."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardSeven
      textboxLayout="default"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          value: "150+",
          title: "Global Shipping Lines",
          items: [
            "Asia",
            "Europe",
            "Africa",
          ],
        },
        {
          id: "m2",
          value: "2M+",
          title: "Containers Processed",
          items: [
            "Annual volume",
            "High efficiency",
          ],
        },
        {
          id: "m3",
          value: "99.9%",
          title: "Service Satisfaction",
          items: [
            "Client feedback",
            "Reliability",
          ],
        },
      ]}
      title="Operational Success Metrics"
      description="Data-driven results for maritime partners worldwide."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFifteen
      useInvertedBackground={false}
      testimonial="Damietta Port Center revolutionized our shipping efficiency. The automated tracking is second to none."
      rating={5}
      author="Marcus Thorne, Global Logistics Lead"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/businesswoman-working-warehouse_329181-12795.jpg",
          alt: "Client A",
        },
        {
          src: "http://img.b2bpic.net/free-photo/confident-businesswoman-holding-pen_1098-2049.jpg",
          alt: "Client B",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-smiley-modern-male_23-2148514900.jpg",
          alt: "Client C",
        },
        {
          src: "http://img.b2bpic.net/free-photo/co-workers-smiling-after-hard-workday_1098-517.jpg",
          alt: "Client D",
        },
        {
          src: "http://img.b2bpic.net/free-photo/attractive-young-male-photographer-walking-along-harbour-making-photos-cool-yachts-people-looking-through-camera-focused-great-shot-having-flair-photojournalism_176420-5104.jpg",
          alt: "Client E",
        },
      ]}
      ratingAnimation="slide-up"
      avatarsAnimation="slide-up"
    />
  </div>

  <div id="socialProof" data-section="socialProof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={[
        "Maersk",
        "MSC",
        "COSCO",
        "Hapag-Lloyd",
        "Evergreen",
        "CMA CGM",
        "ONE",
      ]}
      title="Trusted by Industry Giants"
      description="We are proud partners with leading international maritime and freight organizations."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitText
      useInvertedBackground={false}
      faqs={[
        {
          id: "q1",
          title: "What are your storage capabilities?",
          content: "DPC provides comprehensive climate-controlled and cold storage solutions for diverse freight types.",
        },
        {
          id: "q2",
          title: "How do I track my shipment?",
          content: "You can use our secure portal for real-time tracking of containers arriving or departing from Damietta Port.",
        },
        {
          id: "q3",
          title: "Are support services available 24/7?",
          content: "Yes, our automated assistant is available anytime, while our human operations team works 24/7.",
        },
      ]}
      sideTitle="Common Inquiries"
      sideDescription="Find answers to frequently asked questions about DPC services and logistics support."
      faqsAnimation="blur-reveal"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={false}
      background={{
        variant: "gradient-bars",
      }}
      tag="Inquire Today"
      title="Ready to streamline your logistics?"
      description="Contact our team for a custom shipping quote or to learn more about our strategic location advantages."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseReveal
      logoText="DPC Maritime Hub"
      columns={[
        {
          title: "Services",
          items: [
            {
              label: "Container Handling",
              href: "#",
            },
            {
              label: "Cold Storage",
              href: "#",
            },
          ],
        },
        {
          title: "Company",
          items: [
            {
              label: "About DPC",
              href: "#",
            },
            {
              label: "Career",
              href: "#",
            },
          ],
        },
        {
          title: "Legal",
          items: [
            {
              label: "Privacy Policy",
              href: "#",
            },
            {
              label: "Terms of Service",
              href: "#",
            },
          ],
        },
      ]}
      copyrightText="© 2024 Damietta Port Center. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
