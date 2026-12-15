import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  publishedAt: string;
  readTime: string;
  category: string;
  content: string;
}

const BLOG_DIR = path.join(process.cwd(), "src/content/blog");

function getAllBlogPosts(): BlogPost[] {
  if (!fs.existsSync(BLOG_DIR)) return [];

  const files = fs.readdirSync(BLOG_DIR).filter((file) => file.endsWith(".mdx"));

  const posts = files.map((file) => {
    const slug = file.replace(/\.mdx$/, "");
    const raw = fs.readFileSync(path.join(BLOG_DIR, file), "utf8");
    const { data, content } = matter(raw);

    return {
      slug,
      title: String(data.title ?? ""),
      excerpt: String(data.excerpt ?? ""),
      date: String(data.date ?? ""),
      publishedAt: String(data.publishedAt ?? ""),
      readTime: String(data.readTime ?? ""),
      category: String(data.category ?? ""),
      content: content.trim(),
    };
  });

  return posts.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return getAllBlogPosts().find((post) => post.slug === slug);
}

export const BLOG_POSTS: BlogPost[] = getAllBlogPosts();
