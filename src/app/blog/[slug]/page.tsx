import { notFound } from "next/navigation";
import { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Calendar, Clock, User, ChevronRight } from "lucide-react";
import { blogPosts, getPostBySlug } from "@/data/blog";
import { Badge } from "@/components/ui/badge";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const resolvedParams = await params;
  const post = getPostBySlug(resolvedParams.slug);

  if (!post) {
    return {
      title: "Article Not Found | ModernCalc Blog",
    };
  }

  return {
    title: `${post.title} | ModernCalc Blog`,
    description: post.excerpt,
  };
}

export function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export default async function BlogPostPage({ params }: Props) {
  const resolvedParams = await params;
  const post = getPostBySlug(resolvedParams.slug);

  if (!post) {
    notFound();
  }

  // Find related articles (same category or others, max 2)
  const relatedPosts = blogPosts
    .filter((p) => p.slug !== post.slug)
    .sort((a, b) => {
      if (a.category === post.category && b.category !== post.category) return -1;
      if (b.category === post.category && a.category !== post.category) return 1;
      return 0;
    })
    .slice(0, 2);

  return (
    <article className="min-h-screen py-16 px-4">
      <div className="container mx-auto max-w-4xl">
        {/* Breadcrumb & Back navigation */}
        <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground mb-8">
          <Link href="/" className="hover:text-primary transition-colors">Home</Link>
          <ChevronRight className="w-4 h-4" />
          <Link href="/blog" className="hover:text-primary transition-colors">Blog</Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-foreground font-medium truncate max-w-xs">{post.title}</span>
        </div>

        <Link 
          href="/blog" 
          className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-primary mb-8 group transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
          Back to all articles
        </Link>

        {/* Article Header */}
        <header className="space-y-6 mb-12 pb-8 border-b border-border/40">
          <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20 hover:bg-primary/20">
            {post.category}
          </Badge>
          
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-tight">
            {post.title}
          </h1>

          <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground pt-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-xs">
                {post.author.split(" ").map(n => n[0]).join("")}
              </div>
              <span className="font-medium text-foreground/80">{post.author}</span>
            </div>
            
            <div className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4" />
              <span>{post.date}</span>
            </div>

            <div className="flex items-center gap-1.5">
              <Clock className="w-4 h-4" />
              <span>{post.readTime}</span>
            </div>
          </div>
        </header>

        {/* Article Body */}
        <div 
          className="prose prose-lg dark:prose-invert max-w-none mb-16 leading-relaxed space-y-6 text-foreground/95"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-16 pt-6 border-t border-border/40">
          {post.tags.map((tag) => (
            <span key={tag} className="text-xs px-3 py-1.5 bg-muted rounded-lg text-muted-foreground">
              #{tag}
            </span>
          ))}
        </div>

        {/* Related Posts Section */}
        {relatedPosts.length > 0 && (
          <section className="pt-12 border-t border-border/40">
            <h3 className="text-2xl font-bold tracking-tight mb-8">Related Articles</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedPosts.map((rPost) => (
                <Link key={rPost.slug} href={`/blog/${rPost.slug}`} className="block group">
                  <Card className="glass-card h-full border border-border/30 hover:border-primary/20 transition-all duration-300 group-hover:-translate-y-1">
                    <CardHeader>
                      <div className="flex justify-between items-center mb-3">
                        <Badge variant="outline" className="bg-background text-xs">{rPost.category}</Badge>
                        <span className="text-xs text-muted-foreground">{rPost.readTime}</span>
                      </div>
                      <CardTitle className="text-lg group-hover:text-primary transition-colors line-clamp-2 leading-snug">
                        {rPost.title}
                      </CardTitle>
                      <CardDescription className="line-clamp-2 text-sm mt-2">
                        {rPost.excerpt}
                      </CardDescription>
                    </CardHeader>
                  </Card>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  );
}
