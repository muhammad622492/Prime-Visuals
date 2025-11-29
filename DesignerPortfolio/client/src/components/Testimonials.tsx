import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote, ChevronLeft, ChevronRight, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  rating: number;
  project: string;
  initials: string;
}

const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Sarah Johnson",
    role: "Founder & CEO",
    company: "Aurelius Collection",
    content: "Working with Prime Visuals transformed our brand completely. The attention to detail and understanding of our luxury positioning was exceptional. Our new brand identity has helped us attract a higher caliber of clientele.",
    rating: 5,
    project: "Complete Brand Identity",
    initials: "SJ",
  },
  {
    id: "2",
    name: "Michael Chen",
    role: "Marketing Director",
    company: "Sterling Partners",
    content: "The branding kit exceeded our expectations. Every piece, from business cards to our letterhead, exudes professionalism. Our clients frequently comment on how polished our materials look.",
    rating: 5,
    project: "Corporate Branding Suite",
    initials: "MC",
  },
  {
    id: "3",
    name: "Emma Rodriguez",
    role: "Owner",
    company: "Nova Fashion",
    content: "Our social media engagement increased by 300% after implementing the new designs. The content is not only beautiful but strategically crafted to connect with our audience.",
    rating: 5,
    project: "Social Media Campaign",
    initials: "ER",
  },
  {
    id: "4",
    name: "David Thompson",
    role: "CEO",
    company: "Prestige Properties",
    content: "The logo perfectly captures the premium nature of our real estate business. It's modern, memorable, and our agents love it. Worth every penny invested.",
    rating: 5,
    project: "Logo Design",
    initials: "DT",
  },
  {
    id: "5",
    name: "Lisa Park",
    role: "Event Director",
    company: "Metropolitan Events",
    content: "The event materials were stunning. From invitations to signage, everything was cohesive and elegant. Our guests were impressed before they even arrived at the venue.",
    rating: 5,
    project: "Event Collateral",
    initials: "LP",
  },
];

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const paginate = (newDirection: number) => {
    setDirection(newDirection);
    setCurrentIndex((prev) => 
      (prev + newDirection + testimonials.length) % testimonials.length
    );
  };

  useEffect(() => {
    const timer = setInterval(() => {
      paginate(1);
    }, 8000);
    return () => clearInterval(timer);
  }, [currentIndex]);

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 300 : -300,
      opacity: 0,
    }),
  };

  const current = testimonials[currentIndex];

  return (
    <section
      id="testimonials"
      className="py-20 lg:py-32 bg-gradient-to-b from-neutral-950 to-black"
      data-testid="testimonials-section"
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
            Testimonials
          </span>
          <h2
            className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4"
            data-testid="testimonials-heading"
          >
            What Clients Say
          </h2>
          <p className="text-white/70 max-w-2xl mx-auto font-body">
            Don&apos;t just take my word for it. Here&apos;s what clients have to say about
            working together.
          </p>
        </motion.div>

        {/* Testimonial Carousel */}
        <div className="relative max-w-4xl mx-auto">
          {/* Navigation Buttons */}
          <Button
            variant="ghost"
            size="icon"
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 lg:-translate-x-16 text-white hover:bg-white/10 z-10"
            onClick={() => paginate(-1)}
            data-testid="testimonial-prev"
          >
            <ChevronLeft className="w-6 h-6" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 lg:translate-x-16 text-white hover:bg-white/10 z-10"
            onClick={() => paginate(1)}
            data-testid="testimonial-next"
          >
            <ChevronRight className="w-6 h-6" />
          </Button>

          {/* Testimonial Card */}
          <div className="overflow-hidden">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.4, ease: "easeInOut" }}
              >
                <Card 
                  className="bg-white/5 border-white/10 p-8 lg:p-12 text-center"
                  data-testid={`testimonial-card-${current.id}`}
                >
                  {/* Quote Icon */}
                  <div className="w-16 h-16 rounded-full bg-[hsl(45,93%,47%)]/10 flex items-center justify-center mx-auto mb-6">
                    <Quote className="w-8 h-8 text-[hsl(45,93%,47%)]" />
                  </div>

                  {/* Rating */}
                  <div className="flex justify-center gap-1 mb-6">
                    {[...Array(current.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-5 h-5 fill-[hsl(45,93%,47%)] text-[hsl(45,93%,47%)]"
                      />
                    ))}
                  </div>

                  {/* Content */}
                  <blockquote className="text-lg lg:text-xl text-white/90 mb-8 font-body italic leading-relaxed">
                    &ldquo;{current.content}&rdquo;
                  </blockquote>

                  {/* Project Badge */}
                  <div className="inline-block px-4 py-1.5 rounded-full bg-[hsl(45,93%,47%)]/10 text-[hsl(45,93%,47%)] text-sm font-medium mb-6">
                    {current.project}
                  </div>

                  {/* Author */}
                  <div className="flex items-center justify-center gap-4">
                    <Avatar className="w-12 h-12 border-2 border-[hsl(45,93%,47%)]/30">
                      <AvatarFallback className="bg-[hsl(45,93%,47%)]/20 text-[hsl(45,93%,47%)] font-semibold">
                        {current.initials}
                      </AvatarFallback>
                    </Avatar>
                    <div className="text-left">
                      <div className="font-heading font-semibold text-white">
                        {current.name}
                      </div>
                      <div className="text-white/60 text-sm">
                        {current.role}, {current.company}
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setDirection(index > currentIndex ? 1 : -1);
                  setCurrentIndex(index);
                }}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? "w-8 bg-[hsl(45,93%,47%)]"
                    : "bg-white/30 hover:bg-white/50"
                }`}
                data-testid={`testimonial-dot-${index}`}
              />
            ))}
          </div>
        </div>

        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 pt-16 border-t border-white/10"
        >
          <div className="text-center" data-testid="stat-satisfaction">
            <span className="block font-heading text-3xl lg:text-4xl font-bold text-[hsl(45,93%,47%)]">
              100%
            </span>
            <span className="text-white/60 text-sm">Client Satisfaction</span>
          </div>
          <div className="text-center" data-testid="stat-repeat">
            <span className="block font-heading text-3xl lg:text-4xl font-bold text-[hsl(45,93%,47%)]">
              85%
            </span>
            <span className="text-white/60 text-sm">Repeat Clients</span>
          </div>
          <div className="text-center" data-testid="stat-referral">
            <span className="block font-heading text-3xl lg:text-4xl font-bold text-[hsl(45,93%,47%)]">
              90%
            </span>
            <span className="text-white/60 text-sm">Referral Rate</span>
          </div>
          <div className="text-center" data-testid="stat-rating">
            <span className="block font-heading text-3xl lg:text-4xl font-bold text-[hsl(45,93%,47%)]">
              5.0
            </span>
            <span className="text-white/60 text-sm">Average Rating</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
