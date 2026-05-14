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
import { Star, Server } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-stagger"
        defaultTextAnimation="reveal-blur"
        borderRadius="pill"
        contentWidth="smallMedium"
        sizing="mediumLargeSizeLargeTitles"
        background="noise"
        cardStyle="glass-depth"
        primaryButtonStyle="diagonal-gradient"
        secondaryButtonStyle="glass"
        headingFontWeight="extrabold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        { name: "About", id: "about" },
        { name: "Services", id: "features" },
        { name: "FAQ", id: "faq" },
        { name: "Contact", id: "contact" },
      ]}
      brandName="DPC"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitKpi
      background={{ variant: "downward-rays-animated-grid" }}
      title="Damietta Port Center: Navigating the Future of Maritime Logistics"
      description="Harnessing deep marine intelligence and precision logistics to bridge global supply chains with industry-leading efficiency."
      kpis={[
        { value: "24/7", label: "Marine Operations" },
        { value: "99%", label: "Shipping Accuracy" },
        { value: "Global", label: "Maritime Reach" },
      ]}
      enableKpiAnimation={true}
      buttons={[{ text: "Contact Port Support", href: "#contact" }]
      }
      imageSrc="http://img.b2bpic.net/free-photo/logistics-means-transport-together-with-technological-futuristic-holograms_23-2151662922.jpg"
      imageAlt="Maritime shipping and digital logistics hub"
      mediaAnimation="slide-up"
      avatars={[
        { src: "http://img.b2bpic.net/free-photo/logistics-means-transport-together-with-technological-futuristic-holograms_23-2151662994.jpg", alt: "Maritime expert" },
        { src: "http://img.b2bpic.net/free-photo/woman-army-officer-coordinating-special-operations-mission-command-post_482257-89859.jpg", alt: "Port commander" },
        { src: "http://img.b2bpic.net/free-photo/logistics-means-transport-together-with-technological-futuristic-holograms_23-2151662951.jpg", alt: "Infra advisor" },
      ]}
      avatarText="Trusted by 500+ global shipping partners"
      marqueeItems={[
        { type: "text", text: "Deep-Sea Logistics" },
        { type: "text", text: "Automated Terminal" },
        { type: "text", text: "Cold Storage Chains" },
        { type: "text", text: "Suez Gate Connectivity" },
        { type: "text", text: "Marine Efficiency" },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <AboutMetric
      useInvertedBackground={true}
      title="Maritime Strategic Command"
      metrics={[
        { icon: Star, label: "Suez Gate Connectivity", value: "Primary" },
        { icon: Server, label: "Autonomous Cargo Tracking", value: "Advanced" },
        { icon: Star, label: "Cold Chain Preservation", value: "Maxified" },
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
        { id: "f1", title: "Automated Container Flow", tags: ["Marine-IoT", "Precision"], imageSrc: "http://img.b2bpic.net/free-photo/close-up-server-room-employee-analyzing-equipment-metrics-device-screen_482257-127123.jpg" },
        { id: "f2", title: "Global Route Optimization", tags: ["Maritime-Planning", "Efficiency"], imageSrc: "http://img.b2bpic.net/free-photo/technological-futuristic-holograms-logistics-means-transport_23-2151663060.jpg" },
        { id: "f3", title: "Port Infrastructure Security", tags: ["Safety", "Monitoring"], imageSrc: "http://img.b2bpic.net/free-photo/female-engineer-control-panel-industrial-setting_23-2152006112.jpg" },
      ]}
      title="Deep Marine Logistical Edge"
      description="We integrate advanced marine systems with physical infrastructure to secure the world's most critical supply lines."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardSeven
      textboxLayout="default"
      useInvertedBackground={true}
      animationType="slide-up"
      metrics={[
        { id: "m1", value: "150+", title: "Shipping Lines Integrated", items: ["Eastward", "Westward", "Global"] },
        { id: "m2", value: "2M+", title: "TEU Processed Monthly", items: ["Volume Efficiency", "High-Speed Handling"] },
        { id: "m3", value: "99.9%", title: "Maritime Reliability", items: ["Partner Feedback", "Network Stability"] },
      ]}
      title="Navigating Global Success"
      description="Data-driven benchmarks serving the world's leading maritime fleets."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFifteen
      useInvertedBackground={true}
      testimonial="The marine logistics automation at Damietta Port is unmatched. Our shipments are tracked with pinpoint precision through every global channel."
      rating={5}
      author="Captain James Thorne, Global Fleet Manager"
      avatars={[
        { src: "http://img.b2bpic.net/free-photo/businesswoman-working-warehouse_329181-12795.jpg", alt: "Expert" },
      ]}
      ratingAnimation="slide-up"
      avatarsAnimation="slide-up"
    />
  </div>

  <div id="socialProof" data-section="socialProof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={["Maersk", "MSC", "COSCO", "Hapag-Lloyd", "Evergreen", "CMA CGM", "ONE"]}
      title="Trusted Maritime Partners"
      description="Anchoring global trade through collaborative, high-efficiency maritime logistics solutions."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitText
      useInvertedBackground={true}
      faqs={[
        { id: "q1", title: "What cold storage capacity is available?", content: "Our climate-controlled marine storage facilities offer flexible zones tailored to perishable freight and high-value equipment." },
        { id: "q2", title: "How do we coordinate arrivals?", content: "Our dedicated maritime scheduling portal manages dock availability and container transit times with real-time accuracy." },
        { id: "q3", title: "Are support lines open for emergencies?", content: "Our command centre is manned 24/7 by logistics professionals ready to troubleshoot any maritime shipping challenge." },
      ]}
      sideTitle="Maritime Support Inquiries"
      sideDescription="Answers regarding our port facility operations and deep-marine connectivity."
      faqsAnimation="blur-reveal"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={true}
      background={{ variant: "gradient-bars" }}
      tag="Schedule Consultation"
      title="Secure your maritime advantage"
      description="Join the network of world-class fleet operators leveraging Damietta's strategic location."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseReveal
      logoText="DPC Marine"
      columns={[
        { title: "Operations", items: [{ label: "Container Tracking", href: "#" }, { label: "Cold Storage", href: "#" }] },
        { title: "Maritime", items: [{ label: "Fleet Services", href: "#" }, { label: "Dock Availability", href: "#" }] },
        { title: "Corporate", items: [{ label: "Privacy Policy", href: "#" }, { label: "Terms of Trade", href: "#" }] },
      ]}
      copyrightText="© 2024 Damietta Port Center. Marine Logistics Authority."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}