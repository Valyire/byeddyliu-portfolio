import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import { getAllDispatchPosts, getDispatchPostBySlug } from "@/lib/dispatch";
import { mdxComponents } from "@/components/MdxComponents";
import { DispatchArticleView } from "@/components/DispatchArticleView";
import { AdvisoryFooter } from "@/components/AdvisoryFooter";

export const dynamicParams = false;

export function generateStaticParams() {
  const posts = getAllDispatchPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getDispatchPostBySlug(slug);
  if (!post) {
    return { title: "Dispatch Not Found" };
  }

  return {
    title: `${post.title_en} · ${post.title_zh}`,
    description: post.summary_en,
    openGraph: {
      type: "article",
      publishedTime: post.date,
      title: `${post.title_en} | ${post.title_zh}`,
      description: post.summary_en,
    },
  };
}

export default async function DispatchArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getDispatchPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const mdxOptions = {
    mdxOptions: {
      remarkPlugins: [remarkGfm],
      rehypePlugins: [rehypeSlug],
    },
  };

  const enNode = (
    <MDXRemote
      source={post.contentEn}
      components={mdxComponents}
      options={mdxOptions}
    />
  );

  const zhNode = (
    <MDXRemote
      source={post.contentZh}
      components={mdxComponents}
      options={mdxOptions}
    />
  );

  return (
    <>
      <DispatchArticleView
        meta={{
          slug: post.slug,
          title_en: post.title_en,
          title_zh: post.title_zh,
          date: post.date,
          category: post.category,
          category_zh: post.category_zh,
          summary_en: post.summary_en,
          summary_zh: post.summary_zh,
          readingTime: post.readingTime,
          featured: post.featured,
        }}
        tocEn={post.tocEn}
        tocZh={post.tocZh}
        enNode={enNode}
        zhNode={zhNode}
      />
      <AdvisoryFooter />
    </>
  );
}
