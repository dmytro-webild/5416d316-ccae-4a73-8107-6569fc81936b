"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import AboutMetric from '@/components/sections/about/AboutMetric';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import { Star, Server, CheckCircle } from "lucide-react";

export default function AboutPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-stagger"
        defaultTextAnimation="reveal-blur"
        borderRadius="pill"
        contentWidth="smallMedium"
        sizing="mediumLargeSizeLargeTitles"
        background="noise"
        cardStyle="glass-elevated"
        primaryButtonStyle="diagonal-gradient"
        secondaryButtonStyle="glass"
        headingFontWeight="semibold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        { name: "Home", id: "/" },
        { name: "Services", id: "/features" },
        { name: "FAQ", id: "/faq" },
        { name: "Contact", id: "/contact" },
      ]}
      brandName="DPC Maritime"
    />
  </div>

  <div id="about" data-section="about">
      <AboutMetric
      useInvertedBackground={false}
      title="Our Commitment to Maritime Reliability"
      metrics={[
        { icon: Star, label: "Industry Standard Compliance", value: "Certified" },
        { icon: Server, label: "Data-Driven Infrastructure", value: "Advanced" },
        { icon: CheckCircle, label: "Global Safety Protocols", value: "Validated" },
      ]}
      metricsAnimation="slide-up"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseReveal
      logoText="DPC Maritime"
      columns={[
        { title: "Services", items: [{ label: "Container Management", href: "#" }, { label: "Cold Chain", href: "#" }] },
        { title: "Company", items: [{ label: "Operational Hub", href: "#" }, { label: "Careers", href: "#" }] },
        { title: "Legal", items: [{ label: "Security Policy", href: "#" }, { label: "Terms of Use", href: "#" }] },
      ]}
      copyrightText="© 2024 DPC Maritime Hub. Operational Excellence."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
