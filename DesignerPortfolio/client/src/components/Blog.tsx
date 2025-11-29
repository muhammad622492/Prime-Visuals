import { motion } from "framer-motion";
import { Calendar, Clock, ArrowRight, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface BlogPostPreview {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  slug: string;
}

const blogPosts: BlogPostPreview[] = [
  {
    id: "1",
    title: "The Psychology of Color in Brand Design",
    excerpt: "Discover how color choices can dramatically impact how customers perceive and connect with your brand.",
    category: "Branding",
    date: "Nov 15, 2025",
    readTime: "5 min read",
    slug: "psychology-of-color-brand-design",
  },
  {
    id: "2",
    title: "5 Logo Design Trends Dominating 2025",
    excerpt: "From minimalism to bold typography, explore the logo design trends that are shaping brand identities this year.",
    category: "Design Trends",
    date: "Nov 10, 2025",
    readTime: "4 min read",
    slug: "logo-design-trends-2025",
  },
  {
    id: "3",
    title: "Why Your Business Needs a Brand Style Guide",
    excerpt: "Learn how a comprehensive brand guide can save time, maintain consistency, and elevate your brand presence.",
    category: "Branding",
    date: "Nov 5, 2025",
    readTime: "6 min read",
    slug: "business-brand-style-guide",
  },
];

export function Blog() {
  return (
    <section
      id="blog"
      className="py-20 lg:py-32 bg-gradient-to-b from-black to-neutral-950"
      data-testid="blog-section"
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
            Blog
          </span>
          <h2
            className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4"
            data-testid="blog-heading"
          >
            Design Insights
          </h2>
          <p className="text-white/70 max-w-2xl mx-auto font-body">
            Tips, trends, and insights to help you make smarter design decisions
            for your brand.
          </p>
        </motion.div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" data-testid="blog-grid">
          {blogPosts.map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card
                className="bg-white/5 border-white/10 overflow-hidden h-full flex flex-col hover-elevate transition-all group"
                data-testid={`blog-post-${post.id}`}
              >
                {/* Placeholder Image */}
                <div className="aspect-[16/10] bg-gradient-to-br from-[hsl(45,93%,47%)]/10 to-[hsl(45,93%,47%)]/5 flex items-center justify-center">
                  <BookOpen className="w-12 h-12 text-[hsl(45,93%,47%)]/30" />
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-1">
                  {/* Category */}
                  <span className="text-[hsl(45,93%,47%)] text-xs font-semibold uppercase tracking-wider mb-3">
                    {post.category}
                  </span>

                  {/* Title */}
                  <h3 className="font-heading text-lg font-semibold text-white mb-3 group-hover:text-[hsl(45,93%,47%)] transition-colors">
                    {post.title}
                  </h3>

                  {/* Excerpt */}
                  <p className="text-white/60 text-sm font-body mb-4 flex-1">
                    {post.excerpt}
                  </p>

                  {/* Meta */}
                  <div className="flex items-center gap-4 text-white/40 text-xs pt-4 border-t border-white/10">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {post.date}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {post.readTime}
                    </div>
                  </div>
                </div>
              </Card>
            </motion.article>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Button
            variant="outline"
            className="border-white/30 text-white hover:bg-white/10 group"
            data-testid="blog-view-all"
          >
            View All Articles
            <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
