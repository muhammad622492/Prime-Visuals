import { motion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { SiInstagram, SiBehance, SiDribbble, SiLinkedin } from "react-icons/si";
import { Button } from "@/components/ui/button";

const socialLinks = [
  { icon: SiInstagram, href: "#", label: "Instagram" },
  { icon: SiBehance, href: "#", label: "Behance" },
  { icon: SiDribbble, href: "#", label: "Dribbble" },
  { icon: SiLinkedin, href: "#", label: "LinkedIn" },
];

const footerLinks = [
  { label: "Home", href: "#home" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black border-t border-white/10" data-testid="footer">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Main Footer Content */}
        <div className="py-12 lg:py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {/* Brand Column */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <a
                href="#home"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToTop();
                }}
                className="font-heading text-2xl font-bold text-white inline-block mb-4"
                data-testid="footer-logo"
              >
                Prime<span className="text-[hsl(45,93%,47%)]">Visuals</span>
              </a>
              <p className="text-white/60 font-body mb-6 max-w-xs">
                Premium graphic design services that make your brand look expensive
                and attract high-value clients.
              </p>
              {/* Social Links */}
              <div className="flex gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:text-[hsl(45,93%,47%)] hover:border-[hsl(45,93%,47%)]/30 transition-all"
                    aria-label={social.label}
                    data-testid={`social-${social.label.toLowerCase()}`}
                  >
                    <social.icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </motion.div>

            {/* Quick Links Column */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
              className="md:text-center"
            >
              <h4 className="font-heading text-lg font-semibold text-white mb-4">
                Quick Links
              </h4>
              <nav className="flex flex-col gap-2">
                {footerLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      document.querySelector(link.href)?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="text-white/60 hover:text-[hsl(45,93%,47%)] transition-colors font-body"
                    data-testid={`footer-link-${link.href.slice(1)}`}
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
            </motion.div>

            {/* CTA Column */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              className="md:text-right"
            >
              <h4 className="font-heading text-lg font-semibold text-white mb-4">
                Ready to Start?
              </h4>
              <p className="text-white/60 font-body mb-6">
                Let&apos;s create something amazing together.
              </p>
              <Button
                className="bg-[hsl(45,93%,47%)] text-black font-semibold hover:bg-[hsl(45,93%,52%)]"
                onClick={() => {
                  document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
                }}
                data-testid="footer-cta"
              >
                Start a Project
              </Button>
            </motion.div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/50 text-sm font-body" data-testid="text-copyright">
            &copy; {currentYear} Prime Visuals. All rights reserved.
          </p>
          <Button
            variant="ghost"
            size="icon"
            className="text-white/50 hover:text-white hover:bg-white/10"
            onClick={scrollToTop}
            data-testid="scroll-to-top"
          >
            <ArrowUp className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </footer>
  );
}
