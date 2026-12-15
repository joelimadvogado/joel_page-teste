import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { BLOG_POSTS } from "@/content/blogData";
import { SITE_DATA } from "@/content/siteData";
import { ArrowRight, Clock, Calendar, Scale } from "lucide-react";

export const metadata: Metadata = {
  title: "Blog e Artigos Jurídicos",
  description: `Artigos informativos e análises sobre Direito Previdenciário e Direito Civil por ${SITE_DATA.office.fullName} (${SITE_DATA.office.oab}).`,
  alternates: {
    canonical: "/blog",
  },
};

export default function Blog() {
  return (
    <main className="min-h-screen bg-neutral-50 flex flex-col font-sans">
      <Navbar />

      <div
        id="conteudo-principal"
        tabIndex={-1}
        className="flex-grow py-20 md:py-24 px-6 md:px-12 outline-none"
      >
        <div className="max-w-7xl mx-auto space-y-16">
          <header className="text-center space-y-6">
            <span className="text-primary font-bold tracking-[0.3em] uppercase text-[10px] bg-primary/5 px-4 py-2 border border-primary/10 rounded-full inline-block">
              Conteúdo Informativo
            </span>
            <h1 className="text-4xl md:text-6xl font-extralight text-secondary tracking-tight uppercase">
              Blog & <span className="font-bold">Artigos</span>
            </h1>
            <p className="text-gray-500 max-w-2xl mx-auto italic">
              &ldquo;Informação clara é o primeiro passo para compreender seus direitos. Acompanhe
              nossas análises jurídicas.&rdquo;
            </p>
          </header>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {BLOG_POSTS.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group bg-white rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 overflow-hidden flex flex-col"
              >
                <div className="h-44 bg-gradient-to-br from-secondary/10 via-neutral-100 to-primary/10 relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center text-secondary/25 group-hover:scale-110 transition-transform duration-500">
                    <Scale size={44} />
                  </div>
                  <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-primary">
                    {post.category}
                  </div>
                </div>

                <div className="p-8 flex flex-col flex-grow space-y-4">
                  <div className="flex items-center gap-4 text-xs text-gray-500 font-medium">
                    <span className="flex items-center gap-1">
                      <Calendar size={14} /> {post.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock size={14} /> {post.readTime}
                    </span>
                  </div>

                  <h2 className="text-xl font-bold text-secondary group-hover:text-primary transition-colors leading-tight">
                    {post.title}
                  </h2>

                  <p className="text-gray-600 text-sm leading-relaxed line-clamp-3 mb-4 flex-grow">
                    {post.excerpt}
                  </p>

                  <div className="flex items-center text-primary font-bold text-sm tracking-wide group-hover:underline decoration-primary/30 underline-offset-4">
                    Ler Artigo Completo{" "}
                    <ArrowRight
                      size={16}
                      className="ml-2 group-hover:translate-x-1 transition-transform"
                    />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
