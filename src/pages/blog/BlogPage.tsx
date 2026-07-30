import { Link } from '@tanstack/react-router';
import { motion } from 'framer-motion';
import { Calendar, Clock, ArrowRight } from 'lucide-react';
import { blogPosts, blogCategories } from '@/data/blog';
import ScrollReveal from '@/components/custom/ScrollReveal';

export default function BlogPage() {
  return (
    <div className="pt-20 md:pt-24">
      <div className="container py-12 md:py-16">
        <ScrollReveal>
          <h1 className="text-3xl md:text-5xl font-light tracking-tight text-center">
            The Journal
          </h1>
          <p className="mt-3 text-muted-foreground text-center max-w-md mx-auto">
            Stories, guides, and insights from the Apna Cart team.
          </p>
        </ScrollReveal>

        {/* Category filter */}
        <div className="flex flex-wrap justify-center gap-2 mt-8">
          {['All', ...blogCategories].map((cat) => (
            <button
              key={cat}
              className="px-4 py-1.5 rounded-full border border-border/50 text-sm hover:bg-foreground/5 hover:border-foreground/30 transition-all"
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Posts */}
        <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post, i) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
            >
              <Link to={`/blog/${post.slug}`} className="group block">
                <div className="aspect-[16/10] overflow-hidden rounded-xl bg-muted">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="h-full w-full object-cover transition-all duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="mt-4 space-y-2">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Calendar className="h-3 w-3" /> {new Date(post.date).toLocaleDateString()}
                    <Clock className="h-3 w-3 ml-2" /> {post.readingTime}
                  </div>
                  <h2 className="text-lg font-semibold group-hover:text-accent transition-colors line-clamp-2">
                    {post.title}
                  </h2>
                  <p className="text-sm text-muted-foreground line-clamp-2">{post.excerpt}</p>
                  <span className="inline-flex items-center gap-1 text-sm font-medium text-accent group-hover:gap-2 transition-all">
                    Read More <ArrowRight className="h-3 w-3" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
