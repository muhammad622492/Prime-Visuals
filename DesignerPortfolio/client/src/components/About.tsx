import { motion } from "framer-motion";
import { Award, Target, Lightbulb, Heart } from "lucide-react";
import designerPortrait from "@assets/generated_images/designer_professional_portrait.png";

const values = [
  {
    icon: Award,
    title: "Excellence",
    description: "Every project receives my full dedication to achieving the highest quality.",
  },
  {
    icon: Target,
    title: "Precision",
    description: "Attention to detail in every pixel ensures flawless execution.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description: "Fresh, creative solutions that set your brand apart from competitors.",
  },
  {
    icon: Heart,
    title: "Passion",
    description: "Genuine love for design drives exceptional results in every project.",
  },
];

export function About() {
  return (
    <section
      id="about"
      className="py-20 lg:py-32 bg-black relative overflow-hidden"
      data-testid="about-section"
    >
      {/* Background Accent */}
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-[hsl(45,93%,47%)]/5 blur-[100px] rounded-full" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-[hsl(45,93%,47%)] font-medium text-sm uppercase tracking-widest mb-4 block">
            About Me
          </span>
          <h2
            className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4"
            data-testid="about-heading"
          >
            The Creative Behind Prime Visuals
          </h2>
        </motion.div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-20">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative aspect-square max-w-md mx-auto lg:max-w-none">
              {/* Gold border frame */}
              <div className="absolute inset-0 border-2 border-[hsl(45,93%,47%)]/30 rounded-lg transform translate-x-4 translate-y-4" />
              <div className="relative rounded-lg overflow-hidden">
                <img
                  src={designerPortrait}
                  alt="Professional designer portrait"
                  className="w-full h-full object-cover"
                  data-testid="about-image"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
              </div>
              {/* Experience badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                viewport={{ once: true }}
                className="absolute -bottom-6 -right-6 bg-[hsl(45,93%,47%)] text-black p-4 rounded-lg shadow-xl"
              >
                <span className="block font-heading text-3xl font-bold">5+</span>
                <span className="text-sm font-medium">Years Experience</span>
              </motion.div>
            </div>
          </motion.div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 
              className="font-heading text-2xl lg:text-3xl font-bold text-white mb-6"
              data-testid="text-about-subheading"
            >
              Crafting Visual Excellence for Ambitious Brands
            </h3>
            <div className="space-y-4 text-white/70 font-body">
              <p data-testid="about-intro">
                I&apos;m a passionate graphic designer dedicated to helping businesses
                transform their visual identity into something truly exceptional. With
                over 5 years of experience, I&apos;ve had the privilege of working with
                startups, established companies, and visionary entrepreneurs.
              </p>
              <p>
                My design philosophy centers on the belief that great design should not
                only look beautiful but also communicate effectively and drive results.
                Every project I undertake is an opportunity to create something that
                resonates with your target audience and elevates your brand.
              </p>
              <p>
                Whether you need a complete brand overhaul or stunning social media
                graphics, I bring the same level of dedication and creativity to every
                project. My goal is simple: to make your brand look expensive and attract
                the high-value clients you deserve.
              </p>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-6 mt-8 pt-8 border-t border-white/10">
              <div data-testid="about-stat-projects">
                <span className="block font-heading text-2xl font-bold text-[hsl(45,93%,47%)]">
                  150+
                </span>
                <span className="text-sm text-white/60">Projects</span>
              </div>
              <div data-testid="about-stat-clients">
                <span className="block font-heading text-2xl font-bold text-[hsl(45,93%,47%)]">
                  80+
                </span>
                <span className="text-sm text-white/60">Clients</span>
              </div>
              <div data-testid="about-stat-satisfaction">
                <span className="block font-heading text-2xl font-bold text-[hsl(45,93%,47%)]">
                  100%
                </span>
                <span className="text-sm text-white/60">Satisfaction</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Values Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h3 className="font-heading text-2xl lg:text-3xl font-bold text-white">
            My Core Values
          </h3>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center p-6 rounded-lg bg-white/5 border border-white/10 hover-elevate transition-all"
              data-testid={`value-${value.title.toLowerCase()}`}
            >
              <div className="w-14 h-14 rounded-full bg-[hsl(45,93%,47%)]/10 flex items-center justify-center mx-auto mb-4">
                <value.icon className="w-7 h-7 text-[hsl(45,93%,47%)]" />
              </div>
              <h4 className="font-heading text-lg font-semibold text-white mb-2">
                {value.title}
              </h4>
              <p className="text-white/60 text-sm font-body">{value.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
