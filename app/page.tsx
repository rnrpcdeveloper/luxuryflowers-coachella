"use client";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Gallery } from "@/components/gallery";
import { Bestsellers } from "@/components/bestsellers";
import { Testimonials } from "@/components/testimonials";
import Link from "next/link";
import { Mail, MapPin, Phone, Flower2 } from "lucide-react";
import { useState } from "react";

export default function Home() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert("Thank you for your message! We will be in touch soon.");
    setFormData({ name: "", email: "", phone: "", message: "" });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const services = [
    {
      title: "Custom Bouquets",
      description:
        "Bespoke flower arrangements tailored to your vision and preferences.",
      icon: "🌹",
    },
    {
      title: "Wedding Collections",
      description:
        "Stunning floral designs for your special day, from ceremonies to receptions.",
      icon: "💐",
    },
    {
      title: "Corporate Gifts",
      description:
        "Elegant arrangements perfect for office celebrations and corporate events.",
      icon: "🎁",
    },
    {
      title: "Seasonal Specials",
      description:
        "Limited edition collections featuring the finest seasonal blooms.",
      icon: "🌸",
    },
    {
      title: "Same-Day Delivery",
      description:
        "Quick and reliable delivery service throughout the Coachella area.",
      icon: "🚚",
    },
    {
      title: "Event Styling",
      description:
        "Complete floral design services for parties, weddings, and special occasions.",
      icon: "✨",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section
        className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-cover bg-center"
        style={{
          backgroundImage: "url(/images/5.jpg)",
        }}
      >
        {/* Black 50% Overlay */}
        <div className="absolute inset-0 bg-black/70"></div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-6">
              <div>
                <h1 className="text-5xl lg:text-6xl font-bold text-white mb-4 text-balance">
                  Spreading Joy Through Petals
                </h1>
                <p className="text-xl text-gray-100 text-balance">
                  Explore our selection of flowers & gifts for a touch of
                  everyday magic.
                </p>
              </div>

              <p className="text-lg text-gray-200 leading-relaxed">
                Experience the elegance and luxury of premium flower
                arrangements crafted with passion and artistry. Each bloom is
                carefully selected to bring beauty and joy to your life.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link
                  href="#contact"
                  className="bg-accent text-accent-foreground px-8 py-3 rounded font-bold hover:opacity-90 transition-opacity text-center"
                >
                  Order Now
                </Link>
                <Link
                  href="#about"
                  className="border-2 border-white text-white px-8 py-3 rounded font-bold hover:bg-white hover:text-black transition-all text-center"
                >
                  Learn More
                </Link>
              </div>
            </div>

            {/* Right Image */}
            <div className="hidden lg:flex justify-center items-center">
              <img
                src="/images/5.jpg"
                alt="Luxury flower arrangement"
                className="w-full h-auto rounded-lg shadow-2xl object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Image */}
            <div className="hidden lg:flex justify-center">
              <div className="relative w-full h-96 bg-gradient-to-br from-muted to-background rounded-lg p-8 flex items-center justify-center">
                <div className="text-center">
                  <img
                    src="/images/7.jpg"
                    alt="Luxury flower arrangement"
                    className="w-full h-auto rounded-lg shadow-2xl object-cover"
                  />
                  <p className="text-muted-foreground italic">
                    About Our Studio
                  </p>
                </div>
              </div>
            </div>

            {/* Right Content */}
            <div className="space-y-6">
              <div>
                <h2 className="text-4xl font-bold text-foreground mb-4">
                  About Luxuryflowers
                </h2>
                <div className="w-16 h-1 bg-accent mb-6"></div>
              </div>

              <p className="text-lg text-foreground leading-relaxed">
                Welcome to Luxuryflowers Coachella, where passion meets
                artistry. Since our founding, we have dedicated ourselves to
                creating stunning floral arrangements that bring joy and
                elegance to every occasion.
              </p>

              <p className="text-lg text-foreground leading-relaxed">
                Our team of expert florists sources the finest blooms from
                around the world, ensuring that every arrangement exceeds
                expectations. We believe that flowers have the power to
                transform moments into memories.
              </p>

              <ul className="space-y-3 pt-4">
                {[
                  "Premium quality flowers sourced globally",
                  "Expert floral design and arrangement",
                  "Personalized service for every client",
                  "Fast and reliable delivery service",
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="text-accent font-bold">✓</span>
                    <span className="text-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <Gallery />

      {/* Bestsellers Section */}
      <Bestsellers />

      {/* Services Section */}
      <section id="services" className="bg-background py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              Our Services
            </h2>
            <div className="w-16 h-1 bg-accent mx-auto mb-4"></div>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Discover our comprehensive range of floral services designed to
              make every occasion special.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white rounded-lg p-8 border border-muted hover:border-accent transition-colors hover:shadow-lg"
              >
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-bold text-foreground mb-3">
                  {service.title}
                </h3>
                <p className="text-foreground text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <Testimonials />

      {/* Contact Section */}
      <section id="contact" className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="text-4xl font-bold text-foreground mb-4">
                Get In Touch
              </h2>
              <div className="w-16 h-1 bg-accent mb-8"></div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-foreground mb-2"
                  >
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-muted rounded focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-foreground mb-2"
                  >
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-muted rounded focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-medium text-foreground mb-2"
                  >
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-muted rounded focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent"
                    placeholder="(123) 456-7890"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-foreground mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 border border-muted rounded focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent resize-none"
                    placeholder="Tell us about your flower arrangement needs..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-accent text-accent-foreground px-6 py-3 rounded font-bold hover:opacity-90 transition-opacity"
                >
                  Send Message
                </button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold text-foreground mb-4">
                  Contact Information
                </h3>
                <p className="text-lg text-foreground mb-8">
                  Have questions? We&apos;d love to hear from you. Get in touch
                  with us today.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <Phone className="w-6 h-6 text-accent mt-1" />
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground mb-1">Phone</h4>
                    <a
                      href="tel:+1234567890"
                      className="text-foreground hover:text-accent transition-colors"
                    >
                      (123) 456-7890
                    </a>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <Mail className="w-6 h-6 text-accent mt-1" />
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground mb-1">Email</h4>
                    <a
                      href="mailto:hello@luxuryflowers.com"
                      className="text-foreground hover:text-accent transition-colors"
                    >
                      hello@luxuryflowers.com
                    </a>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <MapPin className="w-6 h-6 text-accent mt-1" />
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground mb-1">Location</h4>
                    <p className="text-foreground">
                      Coachella, California
                      <br />
                      United States
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-background rounded-lg p-6 border border-muted">
                <h4 className="font-bold text-foreground mb-4">
                  Business Hours
                </h4>
                <ul className="space-y-2 text-foreground text-sm">
                  <li>Monday - Friday: 9:00 AM - 6:00 PM</li>
                  <li>Saturday: 10:00 AM - 5:00 PM</li>
                  <li>Sunday: Closed</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
