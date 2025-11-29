import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import logoMockup from "@assets/generated_images/luxury_brand_logo_mockup.png";
import brandingKit from "@assets/generated_images/corporate_branding_kit_layout.png";
import socialMedia from "@assets/generated_images/social_media_post_design.png";
import eventPoster from "@assets/generated_images/event_poster_design_mockup.png";
import realEstateLogo from "@assets/generated_images/real_estate_logo_design.png";

const heroImages = [
  { src: logoMockup, alt: "Luxury brand logo design" },
  { src: brandingKit, alt: "Corporate branding kit" },
  { src: socialMedia, alt: "Social media design" },
  { src: eventPoster, alt: "Event poster design" },
  { src: realEstateLogo, alt: "Real estate logo design" },
];

export function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen bg-black overflow-hidden pt-16 md:pt-20"
      data-testid="hero-section"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-12 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center min-h-[calc(100vh-8rem)]">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col justify-center"
          >
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-[hsl(45,93%,47%)] font-medium text-sm uppercase tracking-widest mb-4"
              data-testid="text-hero-tagline"
            >
              Premium Graphic Design
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="font-heading text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight mb-6"
              data-testid="hero-headline"
            >
              Design That Looks{" "}
              <span className="text-[hsl(45,93%,47%)]">Expensive.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-lg text-white/70 max-w-md mb-8 font-body"
              data-testid="hero-description"
            >
              Elevate your brand with stunning visuals that command attention
              and attract high-value clients. Let&apos;s create something
              extraordinary together.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-wrap gap-4"
            >
              <Button
                size="lg"
                className="bg-[hsl(45,93%,47%)] text-black font-semibold hover:bg-[hsl(45,93%,52%)] border-none group"
                onClick={() => {
                  document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
                }}
                data-testid="hero-cta-primary"
              >
                Hire Me
                <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white/30 text-white hover:bg-white/10 hover:border-white/50"
                onClick={() => {
                  document.querySelector("#portfolio")?.scrollIntoView({ behavior: "smooth" });
                }}
                data-testid="hero-cta-secondary"
              >
                View Portfolio
              </Button>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex flex-wrap gap-8 mt-12 pt-8 border-t border-white/10"
            >
              <div data-testid="stat-projects">
                <span className="block text-3xl font-heading font-bold text-[hsl(45,93%,47%)]">
                  150+
                </span>
                <span className="text-sm text-white/60">Projects Completed</span>
              </div>
              <div data-testid="stat-clients">
                <span className="block text-3xl font-heading font-bold text-[hsl(45,93%,47%)]">
                  80+
                </span>
                <span className="text-sm text-white/60">Happy Clients</span>
              </div>
              <div data-testid="stat-experience">
                <span className="block text-3xl font-heading font-bold text-[hsl(45,93%,47%)]">
                  5+
                </span>
                <span className="text-sm text-white/60">Years Experience</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Content - Asymmetric Gallery */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            className="relative hidden lg:block"
          >
            <div className="grid grid-cols-3 gap-4 h-[600px]">
              {/* Column 1 */}
              <div className="flex flex-col gap-4 pt-12">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.5 }}
                  className="relative aspect-square rounded-lg overflow-hidden group"
                  data-testid="hero-gallery-image-1"
                >
                  <img
                    src={heroImages[0].src}
                    alt={heroImages[0].alt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="eager"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                  className="relative aspect-[3/4] rounded-lg overflow-hidden group"
                  data-testid="hero-gallery-image-2"
                >
                  <img
                    src={heroImages[1].src}
                    alt={heroImages[1].alt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="eager"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </motion.div>
              </div>

              {/* Column 2 */}
              <div className="flex flex-col gap-4">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.7 }}
                  className="relative aspect-[4/5] rounded-lg overflow-hidden group"
                  data-testid="hero-gallery-image-3"
                >
                  <img
                    src={heroImages[2].src}
                    alt={heroImages[2].alt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="eager"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.8 }}
                  className="relative aspect-square rounded-lg overflow-hidden group"
                  data-testid="hero-gallery-image-4"
                >
                  <img
                    src={heroImages[3].src}
                    alt={heroImages[3].alt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="eager"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </motion.div>
              </div>

              {/* Column 3 */}
              <div className="flex flex-col gap-4 pt-20">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.9 }}
                  className="relative aspect-[3/4] rounded-lg overflow-hidden group"
                  data-testid="hero-gallery-image-5"
                >
                  <img
                    src={heroImages[4].src}
                    alt={heroImages[4].alt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="eager"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </motion.div>
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 border border-[hsl(45,93%,47%)]/30 rounded-lg" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 border border-[hsl(45,93%,47%)]/20 rounded-lg" />
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-2"
      >
        <span className="text-xs text-white/50 uppercase tracking-widest">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2"
        >
          <div className="w-1 h-2 bg-[hsl(45,93%,47%)] rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}
