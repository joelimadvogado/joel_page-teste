import Link from "next/link";
import { ArrowRight, Calendar, Clock, BookOpen } from "lucide-react";
import { BLOG_POSTS } from "@/content/blogData";
import { SITE_DATA } from "@/content/siteData";
import Button from "@/components/ui/Button";

export default function LatestArticles() {
  const recentPosts = BLOG_POSTS.slice(0, 3);
  if (recentPosts.length === 0) return null;

  return (
    <section className="py-24 px-6 md:px-12 bg-neutral-50 border-t border-gray-100">
      <div className="max-w-7xl mx-auto space-y-12">
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 text-primary">
              <BookOpen size={18} />
              <span className="text-[10px] font-bold uppercase tracking-[0.3em]">
                Artigos e Informativos
              </span>
            </div>
            <h2 className="text-3xl md:text-5xl font-extralight text-secondary uppercase">
              Publicações <span className="font-bold font-serif italic text-primary">Recentes</span>
            </h2>
          </div>

          <Button href={SITE_DATA.links.blog} variant="outline" className="self-start md:self-auto">
            Ver Todos os Artigos
            <ArrowRight size={16} />
          </Button>
        </header>

        <div className="grid md:grid-cols-3 gap-8">
          {recentPosts.map((post) => (
            <Link
              key={post.slug}
              href={`${SITE_DATA.links.blog}/${post.slug}`}
              className="group bg-white rounded-[2rem] p-8 border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-wider">
                    {post.category}
                  </span>
                  <span className="flex items-center gap-1 text-xs text-gray-500">
                    <Clock size={13} /> {post.readTime}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-secondary group-hover:text-primary transition-colors leading-snug">
                  {post.title}
                </h3>

                <p className="text-sm text-gray-600 leading-relaxed line-clamp-3">{post.excerpt}</p>
              </div>

              <div className="pt-4 border-t border-gray-100 flex items-center justify-between text-xs">
                <span className="flex items-center gap-1.5 text-gray-500 font-medium">
                  <Calendar size={13} /> {post.date}
                </span>
                <span className="inline-flex items-center gap-1 text-primary font-bold group-hover:underline underline-offset-4">
                  Ler artigo <ArrowRight size={14} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
