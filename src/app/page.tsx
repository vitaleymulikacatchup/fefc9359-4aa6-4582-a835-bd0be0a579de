"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import HeroBillboard from '@/components/sections/hero/HeroBillboard';
import SplitAbout from '@/components/sections/about/SplitAbout';
import FeatureCardOne from '@/components/sections/feature/FeatureCardOne';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import PricingCardOne from '@/components/sections/pricing/PricingCardOne';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FooterBase from '@/components/sections/footer/FooterBase';
import { Coffee } from "lucide-react";

export default function Page() {
  return (
    <ThemeProvider
      defaultButtonVariant="text-stagger"
      defaultTextAnimation="entrance-slide"
      borderRadius="rounded"
      contentWidth="medium"
      sizing="medium"
      background="circleGradient"
      cardStyle="glass-elevated"
      primaryButtonStyle="gradient"
      secondaryButtonStyle="glass"
      showBlurBottom={false}
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingInline
          navItems={[
            { name: "Home", id: "hero" },
            { name: "About", id: "about" },
            { name: "Products", id: "product" },
            { name: "Contact", id: "contact" }
          ]}
          logoSrc="/images/logo.svg"
          brandName="Your Coffee Shop"
          button={{
            text: "Order Now",
            href: "order"
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboard
          title="Welcome to Your Coffee Shop"
          description="Create beautiful moments with every cup."
          buttons={[
            { text: "View Menu", href: "menu" },
            { text: "Order Now", href: "order" }
          ]}
          imageSrc="https://images.pexels.com/photos/26492562/pexels-photo-26492562.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          imageAlt="Charming café interior in Geelong featuring vinyl records, blackboard menu, and retro decor."
          frameStyle="card"
        />
      </div>

      <div id="about" data-section="about">
        <SplitAbout
          title="About Us"
          description="Learn more about our mission, values, and what drives us forward."
          bulletPoints={[
            {
              title: "Quality Ingredients",
              description: "We source the best beans and ingredients.",
              icon: Coffee
            },
            {
              title: "Community Focused",
              description: "Supporting local farmers and communities.",
              icon: Coffee
            }
          ]}
          imageSrc="https://images.pexels.com/photos/6166751/pexels-photo-6166751.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          imageAlt="A hand pouring milk to create latte art in a coffee cup, top view."
          imagePosition="right"
        />
      </div>

      <div id="feature" data-section="feature">
        <FeatureCardOne
          features={[
            {
              title: "Craft Coffee",
              description: "Expertly brewed with care.",
              imageSrc: "https://images.pexels.com/photos/34591523/pexels-photo-34591523.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "A warm cup of coffee in a white mug placed on a wooden table, creating a cozy atmosphere.",
              button: { text: "Learn More", href: "craft-coffee" }
            },
            {
              title: "Baked Treats",
              description: "Freshly baked daily.",
              imageSrc: "https://images.pexels.com/photos/1649282/pexels-photo-1649282.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "A warm setting with a coffee cup, book, and French press on a table.",
              button: { text: "See Treats", href: "treats" }
            }
          ]}
          title="Our Features"
          description="Discover what makes us special."
          tag="Features"
        />
      </div>

      <div id="product" data-section="product">
        <ProductCardOne
          products={[
            {
              id: "1",
              name: "Espresso",
              price: "$3",
              imageSrc: "https://images.pexels.com/photos/34591523/pexels-photo-34591523.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "A warm cup of coffee in a white mug placed on a wooden table, creating a cozy atmosphere."
            },
            {
              id: "2",
              name: "French Press",
              price: "$5",
              imageSrc: "https://images.pexels.com/photos/1649282/pexels-photo-1649282.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "A warm setting with a coffee cup, book, and French press on a table."
            },
            {
              id: "3",
              name: "Americano",
              price: "$4",
              imageSrc: "https://images.pexels.com/photos/34591523/pexels-photo-34591523.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "A warm cup of coffee in a white mug placed on a wooden table, creating a cozy atmosphere."
            }
          ]}
          title="Our Coffee Menu"
          description="Explore our selection of beverages."
        />
      </div>

      <div id="product-featured" data-section="product">
        <ProductCardTwo
          products={[
            {
              id: "1",
              brand: "Best Beans",
              name: "House Blend",
              price: "$10",
              imageSrc: "https://images.pexels.com/photos/34591523/pexels-photo-34591523.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "A warm cup of coffee in a white mug placed on a wooden table, creating a cozy atmosphere.",
              rating: 4,
              reviewCount: "25"
            },
            {
              id: "2",
              brand: "Artisan Roasters",
              name: "Specialty Brew",
              price: "$12",
              imageSrc: "https://images.pexels.com/photos/1649282/pexels-photo-1649282.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "A warm setting with a coffee cup, book, and French press on a table.",
              rating: 5,
              reviewCount: "30"
            },
            {
              id: "3",
              brand: "Premium Roasts",
              name: "Dark Roast",
              price: "$11",
              imageSrc: "https://images.pexels.com/photos/34591523/pexels-photo-34591523.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "A warm cup of coffee in a white mug placed on a wooden table, creating a cozy atmosphere.",
              rating: 4,
              reviewCount: "20"
            }
          ]}
          title="Featured Products"
          description="Discover our best-selling items."
        />
      </div>

      <div id="pricing" data-section="pricing">
        <PricingCardOne
          plans={[
            {
              id: "1",
              badge: "Best Value",
              price: "$29/mo",
              subtitle: "Unlimited coffee refills",
              features: [
                "Access to all products",
                "Monthly events",
                "Exclusive discounts"
              ]
            },
            {
              id: "2",
              badge: "Popular",
              price: "$19/mo",
              subtitle: "Daily coffee and pastry",
              features: [
                "One daily coffee",
                "One pastry per day",
                "Member discounts"
              ]
            }
          ]}
          title="Choose Your Plan"
          description="Find the perfect plan for your coffee needs."
        />
      </div>

      <div id="testimonial" data-section="testimonial">
        <TestimonialCardOne
          testimonials={[
            {
              id: "1",
              name: "Jane Doe",
              role: "Satisfied Customer",
              company: "Local Business",
              rating: 5,
              imageSrc: "https://images.pexels.com/photos/5710147/pexels-photo-5710147.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Two women sharing laughter and joy over coffee cups in a cozy cafe setting."
            },
            {
              id: "2",
              name: "John Smith",
              role: "Coffee Enthusiast",
              company: "Coffee Lovers",
              rating: 5,
              imageSrc: "https://images.pexels.com/photos/5710147/pexels-photo-5710147.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Two women sharing laughter and joy over coffee cups in a cozy cafe setting."
            }
          ]}
          title="What Our Customers Say"
          description="See testimonials from our happy customers."
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactCenter
          tag="Newsletter"
          title="Stay updated with our latest news"
          description="Subscribe to our newsletter for weekly updates and exclusive content."
          inputPlaceholder="Your email"
          buttonText="Subscribe"
          onSubmit={(email) => console.log(email)}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBase
          columns={[
            {
              title: "Company",
              items: [
                { label: "About Us", href: "about" },
                { label: "Contact Us", href: "contact" }
              ]
            }
          ]}
          copyrightText="© 2025 Your Coffee Shop"
          onPrivacyClick={() => console.log('Privacy clicked')}
        />
      </div>
    </ThemeProvider>
  );
}