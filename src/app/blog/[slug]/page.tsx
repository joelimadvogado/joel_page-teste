import type { Metadata } from "next";
import { MDXRemote } from "next-mdx-remote/rsc";
import { BLOG_POSTS, getBlogPostBySlug } from "@/content/blogData";
import { SITE_DATA } from "@/content/siteData";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Button from "@/components/ui/Button";
import ShareArticleButtons from "@/components/ShareArticleButtons";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Clock } from "lucide-react";
import Link from "next/link";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    return {
      title: "Artigo não encontrado",
    };
  }

  const canonicalPath = `/blog/${post.slug}`;

  return {
    title: post.title,
    description: post.excerpt,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: `${SITE_DATA.url}${canonicalPath}`,
      type: "article",
      publishedTime: post.publishedAt,
      authors: [`${SITE_DATA.office.lawyerName} (${SITE_DATA.office.oab})`],
    },
  };
}

export default async function BlogPost({ params }: PageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const articleUrl = `${SITE_DATA.url}/blog/${post.slug}`;

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: post.title,
        description: post.excerpt,
        datePublished: post.publishedAt,
        articleSection: post.category,
        inLanguage: "pt-BR",
        url: articleUrl,
        author: {
          "@type": "Person",
          name: SITE_DATA.office.lawyerName,
          identifier: SITE_DATA.office.oab,
        },
        publisher: {
          "@type": "LegalService",
          name: SITE_DATA.office.fullName,
          url: SITE_DATA.url,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Início",
            item: SITE_DATA.url,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Blog",
            item: `${SITE_DATA.url}/blog`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: post.title,
            item: articleUrl,
          },
        ],
      },
    ],
  };

  return (
    <main className="min-h-screen bg-white flex flex-col font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <Navbar />

      <article id="conteudo-principal" tabIndex={-1} className="flex-grow pb-24 outline-none">
        <div className="bg-neutral-50 py-16 md:py-20 px-6 border-b border-gray-100">
          <div className="max-w-3xl mx-auto space-y-8 text-center">
            <Link
              href={SITE_DATA.links.blog}
              className="inline-flex items-center text-sm font-bold text-gray-500 hover:text-primary transition-colors mb-2"
            >
              <ArrowLeft size={16} className="mr-2" /> Voltar para o Blog
            </Link>

            <div className="flex items-center justify-center gap-2">
              <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-[10px] uppercase tracking-widest font-bold">
                {post.category}
              </span>
            </div>

            <h1 className="text-3xl md:text-5xl font-bold text-secondary leading-tight">
              {post.title}
            </h1>

            <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6 text-sm text-gray-500 font-medium">
              <span>
                Por {SITE_DATA.office.lawyerName} ({SITE_DATA.office.oab})
              </span>
              <span className="w-1 h-1 bg-gray-300 rounded-full" />
              <span className="flex items-center gap-2">
                <Calendar size={16} /> {post.date}
              </span>
              <span className="w-1 h-1 bg-gray-300 rounded-full" />
              <span className="flex items-center gap-2">
                <Clock size={16} /> {post.readTime} de leitura
              </span>
            </div>
          </div>
        </div>

        {/* Content — MDX versionado em src/content/blog/*.mdx */}
        <div className="max-w-3xl mx-auto px-6 py-16">
          <div className="prose prose-lg prose-headings:font-bold prose-headings:text-secondary prose-p:text-gray-600 prose-li:text-gray-600 prose-a:text-primary prose-strong:text-secondary max-w-none">
            <MDXRemote source={post.content} />
          </div>

          <p className="mt-12 p-5 rounded-2xl bg-neutral-50 border border-gray-100 text-xs text-gray-500 leading-relaxed">
            <strong>Nota informativa:</strong> Este conteúdo possui caráter meramente educativo e
            informativo, nos termos do Provimento nº 205/2021 da OAB, não substituindo consulta
            jurídica individualizada.
          </p>

          <div className="mt-12 pt-8 border-t border-gray-100 flex flex-col sm:flex-row justify-between items-center gap-6">
            <p className="text-sm font-bold text-gray-500 uppercase tracking-widest">
              Compartilhe:
            </p>
            <ShareArticleButtons url={articleUrl} title={post.title} />
          </div>
        </div>

        {/* CTA */}
        <div className="max-w-4xl mx-auto px-6">
          <div className="bg-secondary rounded-[2.5rem] p-10 md:p-12 text-center space-y-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2" />

            <h2 className="text-2xl font-bold text-white relative z-10">
              Possui dúvidas sobre este tema?
            </h2>
            <p className="text-white/75 max-w-xl mx-auto relative z-10 text-sm md:text-base">
              Entre em contato com nosso escritório para uma avaliação técnica individualizada da
              sua situação documental.
            </p>
            <div className="relative z-10 pt-2">
              <Button href={SITE_DATA.links.contact} variant="primary">
                Falar com o Escritório
              </Button>
            </div>
          </div>
        </div>
      </article>

      <Footer />
    </main>
  );
}
