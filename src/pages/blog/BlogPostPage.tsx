import { Link, useParams } from '@tanstack/react-router';
import { Calendar, Clock, ArrowLeft } from 'lucide-react';
import { blogPosts } from '@/data/blog';
import Breadcrumb from '@/components/custom/Breadcrumb';

export default function BlogPostPage() {
  const { slug } = useParams({ from: '/blog/$slug' });
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="pt-20 md:pt-24 container py-20 text-center">
        <p className="text-muted-foreground font-medium">Post not found</p>
        <Link to="/blog" className="mt-2 text-sm text-accent hover:underline inline-block">
          Back to blog
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-20 md:pt-24">
      <div className="container py-6">
        <Breadcrumb items={[{ label: 'Blog', href: '/blog' }, { label: post.title }]} />
      </div>

      <article className="container pb-12 md:pb-20 max-w-2xl mx-auto">
        <div className="aspect-[16/9] overflow-hidden rounded-xl bg-muted mb-8">
          <img src={post.image} alt={post.title} className="h-full w-full object-cover" />
        </div>

        <div className="flex items-center gap-3 text-xs text-muted-foreground mb-4">
          <Calendar className="h-3.5 w-3.5" /> {new Date(post.date).toLocaleDateString()}
          <Clock className="h-3.5 w-3.5" /> {post.readingTime}
          <span className="rounded-full bg-foreground/5 px-2 py-0.5">{post.category}</span>
        </div>

        <h1 className="text-2xl md:text-4xl font-semibold tracking-tight mb-6">{post.title}</h1>

        <div className="text-muted-foreground leading-relaxed space-y-4">
          {post.content.split('\n\n').map((paragraph, i) => {
            if (paragraph.startsWith('## ')) {
              return (
                <h2 key={i} className="text-xl font-semibold text-foreground mt-8 mb-3">
                  {paragraph.replace('## ', '')}
                </h2>
              );
            }
            return <p key={i}>{paragraph}</p>;
          })}
        </div>

        <div className="mt-8 pt-6 border-t border-border/50 flex items-center justify-between">
          <p className="text-sm text-muted-foreground">By {post.author}</p>
          <Link
            to="/blog"
            className="flex items-center gap-1 text-sm font-medium text-accent hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Blog
          </Link>
        </div>
      </article>
    </div>
  );
}
