import { motion } from "framer-motion";
import { Check, Palette, ImageIcon, Megaphone, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { ServicePackage } from "@shared/schema";

const services = [
  {
    icon: Palette,
    title: "Logo Design",
    description: "Distinctive logos that capture your brand essence and leave a lasting impression.",
  },
  {
    icon: ImageIcon,
    title: "Branding Kit",
    description: "Complete brand identity including business cards, letterhead, and brand guidelines.",
  },
  {
    icon: Megaphone,
    title: "Social Media Posts",
    description: "Eye-catching social media graphics that boost engagement and brand awareness.",
  },
  {
    icon: FileText,
    title: "Posters & Flyers",
    description: "Impactful print designs that communicate your message with style and clarity.",
  },
];

const packages: ServicePackage[] = [
  {
    id: "starter",
    name: "Starter",
    price: "$299",
    description: "Perfect for small businesses just getting started with their brand identity.",
    features: [
      "1 Logo Concept",
      "2 Revisions",
      "High-Resolution Files",
      "Basic Color Palette",
      "3 Day Delivery",
    ],
  },
  {
    id: "business",
    name: "Business",
    price: "$699",
    description: "Comprehensive branding for growing businesses ready to stand out.",
    features: [
      "3 Logo Concepts",
      "Unlimited Revisions",
      "Full Branding Kit",
      "Business Card Design",
      "Social Media Templates (5)",
      "Brand Guidelines PDF",
      "Priority Support",
    ],
    highlighted: true,
  },
  {
    id: "premium",
    name: "Premium",
    price: "$1,299",
    description: "Full-service brand transformation for established brands seeking excellence.",
    features: [
      "5 Logo Concepts",
      "Unlimited Revisions",
      "Complete Brand Identity",
      "Stationery Design Suite",
      "Social Media Kit (15+)",
      "Marketing Materials",
      "Brand Strategy Session",
      "Dedicated Support",
    ],
  },
];

export function Services() {
  return (
    <section
      id="services"
      className="py-20 lg:py-32 bg-gradient-to-b from-black via-neutral-950 to-black"
      data-testid="services-section"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-[hsl(45,93%,47%)] font-medium text-sm uppercase tracking-widest mb-4 block">
            Services
          </span>
          <h2
            className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4"
            data-testid="services-heading"
          >
            What I Offer
          </h2>
          <p className="text-white/70 max-w-2xl mx-auto font-body">
            Premium design services tailored to help your business look professional
            and attract the clients you deserve.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card 
                className="bg-white/5 border-white/10 p-6 h-full hover-elevate group transition-all duration-300"
                data-testid={`card-service-${service.title.toLowerCase().replace(/\s+/g, '-')}`}
              >
                <div className="w-12 h-12 rounded-lg bg-[hsl(45,93%,47%)]/10 flex items-center justify-center mb-4 group-hover:bg-[hsl(45,93%,47%)]/20 transition-colors">
                  <service.icon className="w-6 h-6 text-[hsl(45,93%,47%)]" />
                </div>
                <h3 className="font-heading text-lg font-semibold text-white mb-2">
                  {service.title}
                </h3>
                <p className="text-white/60 text-sm font-body">{service.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Packages Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h3 className="font-heading text-2xl lg:text-3xl font-bold text-white mb-4">
            Choose Your Package
          </h3>
          <p className="text-white/70 max-w-xl mx-auto font-body">
            Select the perfect package for your needs. All packages include dedicated support.
          </p>
        </motion.div>

        {/* Packages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8" data-testid="packages-grid">
          {packages.map((pkg, index) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`relative ${pkg.highlighted ? "md:-mt-4 md:mb-4" : ""}`}
            >
              {pkg.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-[hsl(45,93%,47%)] text-black text-xs font-semibold rounded-full uppercase tracking-wider">
                  Most Popular
                </div>
              )}
              <Card
                className={`h-full p-8 transition-all duration-300 ${
                  pkg.highlighted
                    ? "bg-gradient-to-b from-[hsl(45,93%,47%)]/10 to-transparent border-[hsl(45,93%,47%)]/30"
                    : "bg-white/5 border-white/10"
                }`}
                data-testid={`package-${pkg.id}`}
              >
                <div className="text-center mb-6">
                  <h4 className="font-heading text-xl font-semibold text-white mb-2">
                    {pkg.name}
                  </h4>
                  <div className="flex items-baseline justify-center gap-1 mb-3">
                    <span className="font-heading text-4xl font-bold text-[hsl(45,93%,47%)]">
                      {pkg.price}
                    </span>
                  </div>
                  <p className="text-white/60 text-sm font-body">{pkg.description}</p>
                </div>

                <ul className="space-y-3 mb-8">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-[hsl(45,93%,47%)] flex-shrink-0 mt-0.5" />
                      <span className="text-white/80 text-sm font-body">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  className={`w-full ${
                    pkg.highlighted
                      ? "bg-[hsl(45,93%,47%)] text-black hover:bg-[hsl(45,93%,52%)]"
                      : "bg-white/10 text-white hover:bg-white/20 border border-white/10"
                  }`}
                  onClick={() => {
                    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  data-testid={`package-cta-${pkg.id}`}
                >
                  Get Started
                </Button>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
