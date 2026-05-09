"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureCardNineteen from '@/components/sections/feature/FeatureCardNineteen';
import FooterCard from '@/components/sections/footer/FooterCard';
import HeroCentered from '@/components/sections/hero/HeroCentered';
import InlineImageSplitTextAbout from '@/components/sections/about/InlineImageSplitTextAbout';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';
import { Droplets, Leaf, MapPin, Scissors } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="expand-hover"
        defaultTextAnimation="reveal-blur"
        borderRadius="pill"
        contentWidth="compact"
        sizing="largeSmallSizeLargeTitles"
        background="aurora"
        cardStyle="gradient-mesh"
        primaryButtonStyle="double-inset"
        secondaryButtonStyle="layered"
        headingFontWeight="semibold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Services",
          id: "features",
        },
        {
          name: "Portfolio",
          id: "portfolio",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Richter Greenhouse"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroCentered
      background={{
        variant: "plain",
      }}
      title="Greenhouse & Landscaping Richter"
      description="Excellence in cultivation and garden artistry. We bring professional horticultural care and creative landscaping visions to life for your private or commercial property."
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/young-woman-with-beautiful-blond-hair-gentle-smile-dressed-green-robe-with-belt-is-working-greenhouse_197531-12315.jpg",
          alt: "Customer",
        },
        {
          src: "http://img.b2bpic.net/free-photo/close-up-outdoors-portrait-young-cheerful-bearded-man-blue-t-shirt-smiling-working-garden-with-tools-cutting-leaves-watering-flowers_176420-19907.jpg",
          alt: "Customer",
        },
        {
          src: "http://img.b2bpic.net/free-photo/attractive-charming-girl-with-green-eyes-sits-cozy-place-comfortable-position-looks-into-lens-fulllength-photo-model-soft-sweater_197531-25975.jpg",
          alt: "Customer",
        },
        {
          src: "http://img.b2bpic.net/free-photo/happy-senior-couple-with-water-hose_23-2148256621.jpg",
          alt: "Customer",
        },
        {
          src: "http://img.b2bpic.net/free-photo/happy-man-pulling-his-daughter-playing-park_23-2148201578.jpg",
          alt: "Customer",
        },
      ]}
      avatarText="Trusted by hundreds of garden enthusiasts"
      buttons={[
        {
          text: "View Our Services",
          href: "#features",
        },
        {
          text: "Contact Us",
          href: "#contact",
        },
      ]}
      marqueeItems={[
        {
          type: "text-icon",
          text: "Locally Grown",
          icon: Leaf,
        },
        {
          type: "text-icon",
          text: "Eco-Friendly Design",
          icon: Leaf,
        },
        {
          type: "text-icon",
          text: "Expert Maintenance",
          icon: Scissors,
        },
        {
          type: "text-icon",
          text: "Irrigation Experts",
          icon: Droplets,
        },
        {
          type: "text-icon",
          text: "Custom Landscapes",
          icon: MapPin,
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <InlineImageSplitTextAbout
      useInvertedBackground={false}
      heading={[
        {
          type: "text",
          content: "Our Passion for Greenery",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/senior-man-working-field-with-plants_329181-12446.jpg",
          alt: "About Richter",
        },
      ]}
      buttons={[
        {
          text: "Get an Estimate",
          href: "#contact",
        },
      ]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardNineteen
      textboxLayout="split"
      useInvertedBackground={true}
      features={[
        {
          tag: "Nursery",
          title: "Premium Greenhouse Plants",
          subtitle: "Curated selection",
          description: "High-quality plants grown with care for your local climate conditions.",
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-female-gardener-spraying-water-succulent-plants_23-2147918508.jpg",
        },
        {
          tag: "Design",
          title: "Custom Landscaping",
          subtitle: "Creative garden architecture",
          description: "Beautiful, durable outdoor spaces tailored to your property and lifestyle.",
          imageSrc: "http://img.b2bpic.net/free-photo/street-texture-retro-tuscany-city_1203-5049.jpg",
        },
        {
          tag: "Care",
          title: "Irrigation & Maintenance",
          subtitle: "Smart water management",
          description: "Professional irrigation setup and routine care to keep your landscape lush all year.",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-woman-taking-photos_23-2149098301.jpg",
        },
      ]}
      title="Our Expert Services"
      description="Professional solutions for your botanical and structural garden needs."
    />
  </div>

  <div id="portfolio" data-section="portfolio">
      <ProductCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          brand: "Landscaping",
          name: "Modern Backyard Garden",
          price: "Featured",
          rating: 5,
          reviewCount: "12",
          imageSrc: "http://img.b2bpic.net/free-photo/architects-designers-working-office_53876-31576.jpg",
        },
        {
          id: "p2",
          brand: "Greenhouse",
          name: "Spring Bloom Collection",
          price: "Seasonal",
          rating: 5,
          reviewCount: "8",
          imageSrc: "http://img.b2bpic.net/free-photo/male-florist-pruning-plant-flower-shop_23-2148075270.jpg",
        },
        {
          id: "p3",
          brand: "Design",
          name: "Stone Path Pathway",
          price: "Custom",
          rating: 4,
          reviewCount: "5",
          imageSrc: "http://img.b2bpic.net/free-photo/rural-house-with-stone-pathway_1127-311.jpg",
        },
        {
          id: "p4",
          brand: "Nursery",
          name: "Rare Exotic Flowers",
          price: "Limited",
          rating: 5,
          reviewCount: "15",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-home-girl-black-sweater-african-woman-office-person-with-flowerpot_1157-42561.jpg",
        },
        {
          id: "p5",
          brand: "Landscape",
          name: "Modern Garden Decking",
          price: "Featured",
          rating: 5,
          reviewCount: "9",
          imageSrc: "http://img.b2bpic.net/free-photo/modern-architecture-blends-with-nature-s-vibrant-colors-generated-by-ai_188544-30782.jpg",
        },
        {
          id: "p6",
          brand: "Care",
          name: "Lush Lawn Care",
          price: "Contract",
          rating: 5,
          reviewCount: "11",
          imageSrc: "http://img.b2bpic.net/free-photo/child-learning-how-plant-tree_23-2148943286.jpg",
        },
      ]}
      title="Landscape Portfolio"
      description="Explore our recent landscaping achievements and botanical success stories."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwo
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "1",
          name: "Sarah Johnson",
          role: "Homeowner",
          testimonial: "The garden design by Richter team is absolutely stunning. Professional and efficient.",
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-couple-decorating-home_23-2150633271.jpg",
        },
        {
          id: "2",
          name: "Michael Chen",
          role: "Property Manager",
          testimonial: "Excellent service and high-quality plants. Highly recommended for any landscaping needs.",
          imageSrc: "http://img.b2bpic.net/free-photo/happy-inspired-female-florist-standing-greenhouse-holding-potted-plant-looking-purple-flowers-smiling-professional-portrait-copy-space-gardening-job-botany-concept_74855-12858.jpg",
        },
        {
          id: "3",
          name: "Emily Rodriguez",
          role: "Landscape Architect",
          testimonial: "Expert knowledge in plant care and structural design. A true horticultural pro.",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-senior-couple-dancing_23-2149071573.jpg",
        },
        {
          id: "4",
          name: "David Kim",
          role: "Small Business Owner",
          testimonial: "The new irrigation system works perfectly. My garden has never looked better.",
          imageSrc: "http://img.b2bpic.net/free-photo/young-woman-with-beautiful-blond-hair-gentle-smile-dressed-green-robe-with-belt-is-working-greenhouse_197531-12325.jpg",
        },
        {
          id: "5",
          name: "Anna Smith",
          role: "Garden Enthusiast",
          testimonial: "Best greenhouse in the region. Always find something special for my garden.",
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-young-woman-knitted-dress-holding-brown-pot-with-plant-posing-greenhouse_197531-12385.jpg",
        },
      ]}
      title="What Clients Say"
      description="Hear about the Richter experience from our valued partners and homeowners."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="split"
      useInvertedBackground={false}
      faqs={[
        {
          id: "f1",
          title: "Do you provide seasonal plant care advice?",
          content: "Yes, we offer expert advice on seasonal plant care to ensure your garden thrives year-round.",
        },
        {
          id: "f2",
          title: "Can you handle large landscaping projects?",
          content: "Absolutely. We specialize in both small residential gardens and larger commercial landscaping projects.",
        },
        {
          id: "f3",
          title: "Are your greenhouse products locally grown?",
          content: "Yes, we pride ourselves on providing high-quality, locally grown plants adapted to our specific climate.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/women-taking-care-their-plants-greenhouse_23-2149037250.jpg"
      title="Garden Care Questions"
      description="Find answers to your questions about our nursery and landscaping services."
      faqsAnimation="slide-up"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={true}
      background={{
        variant: "plain",
      }}
      tag="Contact Richter"
      title="Start Your Project"
      description="Get in touch with us to discuss your greenhouse or landscaping plans. We look forward to hearing from you."
      imageSrc="http://img.b2bpic.net/free-photo/greenhouse-owner-presenting-flowers-options-potential-customer-retailer_158595-7004.jpg"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterCard
      logoText="Richter Greenhouse & Landscaping"
      copyrightText="© 2025 Greenhouse & Landscaping Richter"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
