import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { PortfolioItem } from "@shared/schema";

import logoMockup from "@assets/generated_images/luxury_brand_logo_mockup.png";
import brandingKit from "@assets/generated_images/corporate_branding_kit_layout.png";
import socialMedia from "@assets/generated_images/social_media_post_design.png";
import eventPoster from "@assets/generated_images/event_poster_design_mockup.png";
import realEstateLogo from "@assets/generated_images/real_estate_logo_design.png";
import menuDesign from "@assets/generated_images/restaurant_menu_design.png";
import fitnessTemplate from "@assets/generated_images/fitness_social_media_template.png";
import weddingInvite from "@assets/generated_images/wedding_invitation_design.png";

const portfolioItems: PortfolioItem[] = [
  {
    id: "1",
    title: "Luxury Brand Identity",
    category: "logos",
    image: logoMockup,
    description: "Complete brand identity for a high-end luxury accessories brand. The design reflects elegance and sophistication.",
    client: "Aurelius Collection",
  },
  {
    id: "2",
    title: "Corporate Branding Suite",
    category: "branding",
    image: brandingKit,
    description: "Full branding kit including business cards, letterhead, and envelope designs for a professional consulting firm.",
    client: "Sterling Partners",
  },
  {
    id: "3",
    title: "Fashion Social Campaign",
    category: "social",
    image: socialMedia,
    description: "Series of social media posts designed to boost engagement and brand awareness for a fashion startup.",
    client: "Nova Fashion",
  },
  {
    id: "4",
    title: "Exclusive Event Poster",
    category: "posters",
    image: eventPoster,
    description: "Sophisticated event poster design for a high-profile gala event, featuring gold foil accents.",
    client: "Metropolitan Events",
  },
  {
    id: "5",
    title: "Real Estate Brand Mark",
    category: "logos",
    image: realEstateLogo,
    description: "Modern and memorable logo design for a premium real estate agency specializing in luxury properties.",
    client: "Prestige Properties",
  },
  {
    id: "6",
    title: "Restaurant Menu Design",
    category: "branding",
    image: menuDesign,
    description: "Elegant menu design that captures the essence of fine dining with sophisticated typography and layout.",
    client: "La Maison Dorée",
  },
  {
    id: "7",
    title: "Fitness Brand Templates",
    category: "social",
    image: fitnessTemplate,
    description: "Dynamic social media templates designed to energize and motivate fitness brand followers.",
    client: "Apex Fitness",
  },
  {
    id: "8",
    title: "Wedding Invitation Suite",
    category: "posters",
    image: weddingInvite,
    description: "Romantic and elegant wedding invitation design with delicate floral accents and gold foil details.",
    client: "Private Client",
  },
];

const categories = [
  { id: "all", label: "All Work" },
  { id: "logos", label: "Logos" },
  { id: "branding", label: "Branding" },
  { id: "social", label: "Social Media" },
  { id: "posters", label: "Posters & Flyers" },
];

export function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const filteredItems = useMemo(() => {
    let items = activeCategory === "all"
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === activeCategory);
    
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      items = items.filter(
        (item) =>
          item.title.toLowerCase().includes(query) ||
          item.description.toLowerCase().includes(query) ||
          item.client?.toLowerCase().includes(query)
      );
    }
    
    return items;
  }, [activeCategory, searchQuery]);

  const openLightbox = (item: PortfolioItem) => {
    const index = filteredItems.findIndex((i) => i.id === item.id);
    setLightboxIndex(index);
    setSelectedItem(item);
  };

  const closeLightbox = () => {
    setSelectedItem(null);
  };

  const navigateLightbox = (direction: "prev" | "next") => {
    const newIndex =
      direction === "next"
        ? (lightboxIndex + 1) % filteredItems.length
        : (lightboxIndex - 1 + filteredItems.length) % filteredItems.length;
    setLightboxIndex(newIndex);
    setSelectedItem(filteredItems[newIndex]);
  };

  return (
    <section
      id="portfolio"
      className="py-20 lg:py-32 bg-black"
      data-testid="portfolio-section"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12 lg:mb-16"
        >
          <span className="text-[hsl(45,93%,47%)] font-medium text-sm uppercase tracking-widest mb-4 block">
            Portfolio
          </span>
          <h2
            className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4"
            data-testid="portfolio-heading"
          >
            Featured Work
          </h2>
          <p className="text-white/70 max-w-2xl mx-auto font-body">
            A curated selection of projects that showcase my expertise in creating
            premium visual identities for ambitious brands.
          </p>
        </motion.div>

        {/* Search and Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
          className="flex flex-col gap-6 mb-12"
        >
          {/* Search Bar */}
          <div className="max-w-md mx-auto w-full relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
            <Input
              type="search"
              placeholder="Search projects, clients..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 bg-white/5 border-white/10 text-white placeholder:text-white/40 focus:border-[hsl(45,93%,47%)] focus:ring-[hsl(45,93%,47%)]/20 rounded-full"
              data-testid="portfolio-search"
            />
          </div>

          {/* Category Filters */}
          <div 
            className="flex flex-wrap justify-center gap-2"
            data-testid="portfolio-filters"
          >
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={activeCategory === category.id ? "default" : "ghost"}
                className={`rounded-full px-6 transition-all duration-300 ${
                  activeCategory === category.id
                    ? "bg-[hsl(45,93%,47%)] text-black hover:bg-[hsl(45,93%,52%)]"
                    : "text-white/70 hover:text-white hover:bg-white/10"
                }`}
                onClick={() => setActiveCategory(category.id)}
                data-testid={`filter-${category.id}`}
              >
                {category.label}
              </Button>
            ))}
          </div>
        </motion.div>

        {/* Portfolio Grid */}
        {filteredItems.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
            data-testid="portfolio-no-results"
          >
            <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-white/30" />
            </div>
            <h3 className="font-heading text-xl font-semibold text-white mb-2">
              No projects found
            </h3>
            <p className="text-white/60 font-body">
              Try adjusting your search or filter to find what you&apos;re looking for.
            </p>
            <Button
              variant="ghost"
              className="mt-4 text-[hsl(45,93%,47%)] hover:bg-[hsl(45,93%,47%)]/10"
              onClick={() => {
                setSearchQuery("");
                setActiveCategory("all");
              }}
              data-testid="clear-filters"
            >
              Clear all filters
            </Button>
          </motion.div>
        ) : (
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          data-testid="portfolio-grid"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="group relative aspect-[4/5] rounded-lg overflow-hidden cursor-pointer"
                onClick={() => openLightbox(item)}
                data-testid={`portfolio-item-${item.id}`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute inset-0 flex flex-col justify-end p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-[hsl(45,93%,47%)] text-xs uppercase tracking-wider mb-2">
                    {categories.find((c) => c.id === item.category)?.label}
                  </span>
                  <h3 className="font-heading text-lg font-semibold text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-white/70 text-sm line-clamp-2">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        )}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4"
            onClick={closeLightbox}
            data-testid="lightbox-overlay"
          >
            {/* Close Button */}
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-4 right-4 text-white hover:bg-white/10 z-10"
              onClick={closeLightbox}
              data-testid="lightbox-close"
            >
              <X className="w-6 h-6" />
            </Button>

            {/* Navigation Buttons */}
            <Button
              variant="ghost"
              size="icon"
              className="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:bg-white/10 z-10"
              onClick={(e) => {
                e.stopPropagation();
                navigateLightbox("prev");
              }}
              data-testid="lightbox-prev"
            >
              <ChevronLeft className="w-8 h-8" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:bg-white/10 z-10"
              onClick={(e) => {
                e.stopPropagation();
                navigateLightbox("next");
              }}
              data-testid="lightbox-next"
            >
              <ChevronRight className="w-8 h-8" />
            </Button>

            {/* Content */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="max-w-5xl w-full grid md:grid-cols-2 gap-8 items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative aspect-square rounded-lg overflow-hidden">
                <img
                  src={selectedItem.image}
                  alt={selectedItem.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="text-white p-4">
                <span className="text-[hsl(45,93%,47%)] text-sm uppercase tracking-wider mb-2 block">
                  {categories.find((c) => c.id === selectedItem.category)?.label}
                </span>
                <h3 className="font-heading text-2xl lg:text-3xl font-bold mb-4" data-testid="lightbox-title">
                  {selectedItem.title}
                </h3>
                <p className="text-white/70 mb-6 font-body" data-testid="lightbox-description">
                  {selectedItem.description}
                </p>
                {selectedItem.client && (
                  <div className="pt-4 border-t border-white/10">
                    <span className="text-white/50 text-sm">Client: </span>
                    <span className="text-white font-medium">{selectedItem.client}</span>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
