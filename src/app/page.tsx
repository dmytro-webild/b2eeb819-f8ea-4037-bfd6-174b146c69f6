"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import HeroBillboardGallery from '@/components/sections/hero/HeroBillboardGallery';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import SplitAbout from '@/components/sections/about/SplitAbout';
import TestimonialCardFifteen from '@/components/sections/testimonial/TestimonialCardFifteen';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-bubble"
        defaultTextAnimation="entrance-slide"
        borderRadius="pill"
        contentWidth="mediumLarge"
        sizing="large"
        background="circleGradient"
        cardStyle="layered-gradient"
        primaryButtonStyle="gradient"
        secondaryButtonStyle="glass"
        headingFontWeight="normal"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "Présentation",
          id: "about",
        },
        {
          name: "Menu",
          id: "products",
        },
        {
          name: "Avis",
          id: "testimonials",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Cafe Tisslite"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardGallery
      background={{
        variant: "gradient-bars",
      }}
      title="Bienvenue à Café Tisslite"
      description="L'endroit idéal à Ouarzazate pour déguster un café d'exception dans une atmosphère chaleureuse."
      mediaItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/making-latte_23-2151961896.jpg",
          imageAlt: "cozy cafe interior Ouarzazate",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-view-coffee-concept_23-2148464817.jpg",
          imageAlt: "fresh coffee beans close up",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/tables-chairs-restaurant-filtered-image-processed-vinta_1232-2764.jpg",
          imageAlt: "cafe seating area wood decor",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-dining-table-arrangement_23-2150312216.jpg",
          imageAlt: "cozy cafe interior Ouarzazate",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-hand-preparing-coffee_23-2148892830.jpg",
          imageAlt: "fresh coffee beans close up",
        },
      ]}
      mediaAnimation="slide-up"
    />
  </div>

  <div id="about" data-section="about">
      <SplitAbout
      textboxLayout="split"
      useInvertedBackground={false}
      title="Une expérience unique"
      description="Café Tisslite vous accueille 24h/24 au cœur de Ouarzazate. Notre mission est de vous offrir un service impeccable et des produits de haute qualité."
      bulletPoints={[
        {
          title: "Service 24h/24",
          description: "Toujours à votre disposition pour vous servir un café chaud.",
        },
        {
          title: "Ambiance Chaleureuse",
          description: "Un espace détente unique avec un décor inspiré par la région.",
        },
        {
          title: "Cafés d'Excellence",
          description: "Sélection rigoureuse des meilleurs grains pour votre plaisir.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/table-set-dinning-table_1339-3441.jpg"
      imageAlt="modern coffee shop interior"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardFour
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="one-large-left-three-stacked-right"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          name: "Cappuccino",
          price: "15 MAD",
          variant: "Standard",
          imageSrc: "http://img.b2bpic.net/free-photo/aerial-view-latte-art_53876-16564.jpg",
          imageAlt: "artisan cappuccino coffee cup",
        },
        {
          id: "p2",
          name: "Café Glacé",
          price: "20 MAD",
          variant: "Frappé",
          imageSrc: "http://img.b2bpic.net/free-photo/iced-coffee_1388-803.jpg",
          imageAlt: "iced caramel latte glass",
        },
        {
          id: "p3",
          name: "Croissant Frais",
          price: "8 MAD",
          variant: "Bakery",
          imageSrc: "http://img.b2bpic.net/free-photo/red-velvet-cake-stuffed-with-white-butter-cream_114579-2315.jpg",
          imageAlt: "fresh croissant and espresso",
        },
        {
          id: "p4",
          name: "Espresso",
          price: "10 MAD",
          variant: "Standard",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-hands-holding-coffee-cup_23-2149045773.jpg",
          imageAlt: "artisan cappuccino coffee cup",
        },
        {
          id: "p5",
          name: "Thé à la Menthe",
          price: "12 MAD",
          variant: "Tradition",
          imageSrc: "http://img.b2bpic.net/free-photo/iced-caramel-coffee-with-whipped-cream-straws_23-2152002583.jpg",
          imageAlt: "iced caramel latte glass",
        },
        {
          id: "p6",
          name: "Pâtisserie",
          price: "18 MAD",
          variant: "Gourmet",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-tiramisu-with-latte-macchiato_23-2148322793.jpg",
          imageAlt: "fresh croissant and espresso",
        },
      ]}
      title="Nos Spécialités"
      description="Découvrez notre sélection de boissons et gourmandises artisanales."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFifteen
      useInvertedBackground={false}
      testimonial="Une adresse incontournable à Ouarzazate. Le service est rapide et le café excellent, peu importe l'heure."
      rating={5}
      author="Yassine A."
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/young-woman-shopping-clothes_23-2149187299.jpg",
          alt: "happy customer drinking coffee",
        },
        {
          src: "http://img.b2bpic.net/free-photo/young-beautiful-girl-sitting-cafe_176420-5900.jpg",
          alt: "smiling woman cafe setting",
        },
        {
          src: "http://img.b2bpic.net/free-photo/people-hangout-together-coffee-shop_53876-22946.jpg",
          alt: "man reading book in cafe",
        },
        {
          src: "http://img.b2bpic.net/free-photo/smiling-couple-holding-hands-talking-each-other-while-having-date-cafe_637285-609.jpg",
          alt: "group of friends in cafe",
        },
        {
          src: "http://img.b2bpic.net/free-photo/closeup-assertive-young-man-assuring-everything-ok-showing-okay-sign-smiling-yes-positive_1258-160580.jpg",
          alt: "professional coffee cafe guest",
        },
      ]}
      ratingAnimation="slide-up"
      avatarsAnimation="slide-up"
    />
  </div>

  <div id="socialproof" data-section="socialproof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={[
        "Café Maroc",
        "Tourisme Ouarzazate",
        "Visit Morocco",
        "Bons Plans",
        "Coffee Lovers",
        "Local Guides",
        "Expérience Maroc",
      ]}
      title="Ils nous recommandent"
      description="Apprécié par les habitants et les voyageurs de Ouarzazate."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitText
      useInvertedBackground={false}
      faqs={[
        {
          id: "q1",
          title: "Êtes-vous ouverts le week-end ?",
          content: "Oui, nous sommes ouverts 24h/24, tous les jours.",
        },
        {
          id: "q2",
          title: "Proposez-vous à manger ?",
          content: "Oui, nous servons des viennoiseries et pâtisseries fraîches.",
        },
        {
          id: "q3",
          title: "Où êtes-vous situés ?",
          content: "Av. Moulay Rachid, Ouarzazate 45000.",
        },
        {
          id: "q4",
          title: "Le café est-il torréfié sur place ?",
          content: "Nous travaillons avec des torréfacteurs locaux pour garantir la fraîcheur.",
        },
        {
          id: "q5",
          title: "Proposez-vous le Wi-Fi ?",
          content: "Oui, accès Wi-Fi haut débit disponible pour nos clients.",
        },
      ]}
      sideTitle="Questions Fréquentes"
      sideDescription="Tout ce que vous devez savoir sur Café Tisslite."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="Contact"
      title="Restons en contact"
      description="Une question ? Besoin d'informations ? Appelez-nous ou passez nous voir."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoEmphasis
      columns={[
        {
          items: [
            {
              label: "À propos",
              href: "#about",
            },
            {
              label: "Menu",
              href: "#products",
            },
            {
              label: "Avis",
              href: "#testimonials",
            },
          ],
        },
        {
          items: [
            {
              label: "Contact",
              href: "#contact",
            },
            {
              label: "Politique de confidentialité",
              href: "#",
            },
          ],
        },
      ]}
      logoText="Café Tisslite"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
