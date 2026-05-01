"use client";

import ReactLenis from "lenis/react";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingOverlay from "@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay";
import HeroSplitDoubleCarousel from "@/components/sections/hero/HeroSplitDoubleCarousel";
import FeatureBento from "@/components/sections/feature/FeatureBento";
import FeatureCardTwentySix from "@/components/sections/feature/FeatureCardTwentySix";
import TestimonialCardFifteen from "@/components/sections/testimonial/TestimonialCardFifteen";
import FaqBase from "@/components/sections/faq/FaqBase";
import ContactCTA from "@/components/sections/contact/ContactCTA";
import FooterBase from "@/components/sections/footer/FooterBase";
import { Sparkles, Search, ArrowUpRight } from "lucide-react";

export default function WebAgency2Page() {
  const whatsappNumber = "9884737664";
  const email = "elevenforge11@gmail.com";

  return (
    <ThemeProvider
      defaultButtonVariant="text-stagger"
      defaultTextAnimation="entrance-slide"
      borderRadius="pill"
      contentWidth="medium"
      sizing="medium"
      background="none"
      cardStyle="glass-elevated"
      primaryButtonStyle="gradient"
      secondaryButtonStyle="glass"
      headingFontWeight="medium"
    >
      <ReactLenis root>
        <NavbarLayoutFloatingOverlay
          brandName="ELEVEN"
          navItems={[
            { name: "Work", id: "work" },
            { name: "Services", id: "services" },
            { name: "About", id: "about" },
            { name: "Contact", id: "contact" },
          ]}
          button={{ text: "Get Started", href: "#contact" }}
        />
        <div id="hero">
          <HeroSplitDoubleCarousel
            title="We Build Digital Experiences"
            description="Transform your brand with cutting-edge web design and development. We craft stunning websites that convert visitors into customers."
            tag="Award-Winning Agency"
            tagIcon={Sparkles}
            tagAnimation="slide-up"
            background={{ variant: "canvas-reveal" }}
            buttons={[
              { text: "Start Project", href: "#contact" },
              { text: "View Work", href: "#work" },
            ]}
            buttonAnimation="slide-up"
            carouselPosition="right"
            leftCarouselItems={[
              { imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/templates/web-agency-2/shot-1.webp?_wi=1", imageAlt: "UI UX Design" },
              { imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/templates/web-agency-2/shot-4.webp?_wi=1", imageAlt: "UI UX Design" },
              { imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/templates/web-agency-2/shot-1.webp?_wi=2", imageAlt: "UI UX Design" },
            ]}
            rightCarouselItems={[
              { imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/templates/web-agency-2/shot-2.webp?_wi=1", imageAlt: "UI UX Design" },
              { imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/templates/web-agency-2/shot-5.webp?_wi=1", imageAlt: "UI UX Design" },
              { imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/templates/web-agency-2/shot-2.webp?_wi=2", imageAlt: "UI UX Design" },
            ]}
          />
        </div>
        <div id="services">
          <FeatureBento
            title="Our Services"
            description="We offer a full suite of digital services to help your brand stand out online."
            textboxLayout="default"
            useInvertedBackground={false}
            animationType="slide-up"
            buttons={[{ text: "All Services", href: "#services" }]}
            features={[
              { title: "SEO", description: "Optimize your reach.", bentoComponent: "marquee", centerIcon: Search, variant: "text", texts: ["Ranking", "Organic", "Traffic"] },
              { title: "Web Development", description: "High performance builds.", bentoComponent: "media-stack", items: [{ imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/templates/web-agency-2/shot-1.webp?_wi=3", imageAlt: "web" }, { imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/templates/web-agency-2/shot-2.webp?_wi=3", imageAlt: "web" }, { imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/templates/web-agency-2/shot-3.webp", imageAlt: "web" }] },
              { title: "Branding", description: "Identity that resonates.", bentoComponent: "media-stack", items: [{ imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/templates/web-agency-2/shot-4.webp?_wi=2", imageAlt: "brand" }, { imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/templates/web-agency-2/shot-5.webp?_wi=2", imageAlt: "brand" }, { imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/templates/web-agency-2/shot-6.webp", imageAlt: "brand" }] },
            ]}
          />
        </div>
        <div id="work">
          <FeatureCardTwentySix
            title="Our Work"
            description="Selected projects we've crafted."
            textboxLayout="default"
            useInvertedBackground={false}
            features={[
              { title: "Umbra", description: "Luxury design", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/templates/web-agency-2/project-1.webp", buttonIcon: ArrowUpRight, buttonHref: "#" },
            ]}
          />
        </div>
        <div id="about">
          <TestimonialCardFifteen
            testimonial="The team delivered a stunning website that exceeded our expectations."
            rating={5}
            ratingAnimation="slide-up"
            author="— Maria Santos, CEO"
            avatars={[]}
            avatarsAnimation="slide-up"
            useInvertedBackground={false}
          />
        </div>
        <div id="faq">
          <FaqBase
            title="Questions?"
            description="Need help? Get in touch via WhatsApp or Email."
            textboxLayout="default"
            useInvertedBackground={false}
            faqs={[
              { id: "1", title: "Contact via WhatsApp", content: `Reach us at +91-${whatsappNumber}` },
              { id: "2", title: "Contact via Email", content: `Send us a message at ${email}` },
            ]}
            faqsAnimation="slide-up"
          />
        </div>
        <div id="contact">
          <ContactCTA
            tag="Get in Touch"
            title="Ready to get started?"
            description={`WhatsApp us at ${whatsappNumber} or email ${email}`}
            useInvertedBackground={false}
            background={{ variant: "rotated-rays-animated" }}
            buttons={[{ text: "Message on WhatsApp", href: `https://wa.me/${whatsappNumber}` }, { text: "Email Us", href: `mailto:${email}` }]}
          />
        </div>
        <FooterBase
          logoText="ELEVEN"
          columns={[
            { title: "Links", items: [{ label: "WhatsApp", href: `https://wa.me/${whatsappNumber}` }, { label: "Email", href: `mailto:${email}` }] }
          ]}
        />
      </ReactLenis>
    </ThemeProvider>
  );
}
