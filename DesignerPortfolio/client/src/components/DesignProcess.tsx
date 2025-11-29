import { motion } from "framer-motion";
import { MessageSquare, Lightbulb, Pencil, CheckCircle, Rocket, Users } from "lucide-react";

const steps = [
  {
    id: 1,
    icon: MessageSquare,
    title: "Discovery",
    description: "We begin with an in-depth consultation to understand your brand, goals, target audience, and vision for the project.",
    duration: "1-2 days",
  },
  {
    id: 2,
    icon: Lightbulb,
    title: "Strategy",
    description: "Based on our discovery session, I develop a creative strategy that aligns with your brand positioning and market.",
    duration: "2-3 days",
  },
  {
    id: 3,
    icon: Pencil,
    title: "Design",
    description: "The creative work begins. I craft multiple design concepts and iterations, keeping you informed throughout the process.",
    duration: "5-7 days",
  },
  {
    id: 4,
    icon: Users,
    title: "Feedback",
    description: "We review the designs together. Your feedback is invaluable as we refine and perfect every detail.",
    duration: "2-3 days",
  },
  {
    id: 5,
    icon: CheckCircle,
    title: "Finalization",
    description: "Final revisions are made, and all deliverables are prepared in multiple formats for various use cases.",
    duration: "1-2 days",
  },
  {
    id: 6,
    icon: Rocket,
    title: "Launch",
    description: "You receive all final files, brand guidelines, and support to launch your new brand identity successfully.",
    duration: "1 day",
  },
];

export function DesignProcess() {
  return (
    <section
      id="process"
      className="py-20 lg:py-32 bg-black relative overflow-hidden"
      data-testid="process-section"
    >
      {/* Background Elements */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-[hsl(45,93%,47%)]/5 rounded-full blur-[120px] -translate-y-1/2" />
      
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
            How It Works
          </span>
          <h2
            className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4"
            data-testid="process-heading"
          >
            My Design Process
          </h2>
          <p className="text-white/70 max-w-2xl mx-auto font-body">
            A structured approach that ensures exceptional results while keeping you
            involved at every step of the journey.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical Line (Desktop) */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[hsl(45,93%,47%)]/30 to-transparent" />

          {/* Steps */}
          <div className="space-y-12 lg:space-y-0">
            {steps.map((step, index) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`relative lg:flex lg:items-center lg:gap-8 ${
                  index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                }`}
                data-testid={`process-step-${step.id}`}
              >
                {/* Content */}
                <div className={`lg:w-1/2 ${index % 2 === 0 ? "lg:text-right lg:pr-12" : "lg:pl-12"}`}>
                  <div className={`bg-white/5 border border-white/10 rounded-lg p-6 lg:p-8 hover-elevate transition-all ${
                    index % 2 === 0 ? "" : ""
                  }`}>
                    {/* Mobile Icon */}
                    <div className="lg:hidden w-14 h-14 rounded-full bg-[hsl(45,93%,47%)]/10 flex items-center justify-center mb-4">
                      <step.icon className="w-7 h-7 text-[hsl(45,93%,47%)]" />
                    </div>

                    {/* Step Number */}
                    <span className="inline-block px-3 py-1 rounded-full bg-[hsl(45,93%,47%)]/10 text-[hsl(45,93%,47%)] text-xs font-semibold mb-3">
                      Step {step.id}
                    </span>

                    <h3 className="font-heading text-xl lg:text-2xl font-bold text-white mb-2">
                      {step.title}
                    </h3>
                    <p className="text-white/70 font-body mb-4">
                      {step.description}
                    </p>
                    <div className="flex items-center gap-2 text-[hsl(45,93%,47%)] text-sm font-medium">
                      <div className="w-4 h-px bg-[hsl(45,93%,47%)]" />
                      {step.duration}
                    </div>
                  </div>
                </div>

                {/* Center Icon (Desktop) */}
                <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 w-16 h-16 rounded-full bg-black border-2 border-[hsl(45,93%,47%)]/30 items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-[hsl(45,93%,47%)]/10 flex items-center justify-center">
                    <step.icon className="w-6 h-6 text-[hsl(45,93%,47%)]" />
                  </div>
                </div>

                {/* Spacer for opposite side */}
                <div className="hidden lg:block lg:w-1/2" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <p className="text-white/70 font-body mb-6">
            Ready to start your project? The process typically takes 2-3 weeks from discovery to launch.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 px-8 py-4 bg-[hsl(45,93%,47%)] text-black font-semibold rounded-lg hover:bg-[hsl(45,93%,52%)] transition-colors"
            onClick={() => {
              document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
            }}
            data-testid="process-cta"
          >
            Start Your Project
            <Rocket className="w-5 h-5" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
