"use client";

import { useState, useEffect, useCallback } from "react";
import ContentstackLivePreview from "@contentstack/live-preview-utils";
import {
  getDigestsForToday,
  getDigest,
  getArticle,
  getCategory,
  getArticlesByCategory,
  getCategories,
  initLivePreview,
} from "@/lib/contentstack";
import { DigestCard } from "./digest/DigestCard";
import { DigestView } from "./digest/DigestView";
import { ArticleView } from "./article/ArticleView";
import { CategoryViewContent } from "./category/CategoryView";
import { Hero } from "./home/Hero";
import { FeaturedSection } from "./home/FeaturedSection";
import { BrowseCategories } from "./home/BrowseCategories";
import { getDummyArticleBySlug } from "@/data/dummy";

const LoadingState = () => (
  <div className="flex flex-col items-center justify-center h-screen">
    <p>Loading...</p>
  </div>
);

type PreviewContent =
  | {
      type: "home";
      digests: Awaited<ReturnType<typeof getDigestsForToday>>;
      categories: Awaited<ReturnType<typeof getCategories>>;
    }
  | { type: "digest"; data: Awaited<ReturnType<typeof getDigest>> }
  | { type: "article"; data: Awaited<ReturnType<typeof getArticle>> }
  | { type: "category"; data: Awaited<ReturnType<typeof getCategory>>; articles: Awaited<ReturnType<typeof getArticlesByCategory>> };

function parsePath(path: string): { type: "home" | "digest" | "article" | "category"; slug?: string } {
  if (path === "/") return { type: "home" };
  const digestMatch = path.match(/^\/digest\/([^/]+)$/);
  if (digestMatch) return { type: "digest", slug: digestMatch[1] };
  const articleMatch = path.match(/^\/article\/([^/]+)$/);
  if (articleMatch) return { type: "article", slug: articleMatch[1] };
  const categoryMatch = path.match(/^\/category\/([^/]+)$/);
  if (categoryMatch) return { type: "category", slug: categoryMatch[1] };
  return { type: "home" };
}

export default function Preview({ path }: { path: string }) {
  const [content, setContent] = useState<PreviewContent | null>(null);

  const getContent = useCallback(async () => {
    const parsed = parsePath(path);
    if (parsed.type === "home") {
      try {
        const [digests, categories] = await Promise.all([
          getDigestsForToday(null),
          getCategories(null).catch(() => []),
        ]);
        setContent({
          type: "home",
          digests: Array.isArray(digests) ? digests : [],
          categories: Array.isArray(categories) ? categories : [],
        });
      } catch {
        setContent({ type: "home", digests: [], categories: [] });
      }
      return;
    }
    if (parsed.type === "digest" && parsed.slug) {
      const data = await getDigest(parsed.slug);
      setContent(data ? { type: "digest", data } : null);
      return;
    }
    if (parsed.type === "article" && parsed.slug) {
      const data = (await getArticle(parsed.slug)) ?? getDummyArticleBySlug(parsed.slug);
      setContent(data ? { type: "article", data } : null);
      return;
    }
    if (parsed.type === "category" && parsed.slug) {
      const data = await getCategory(parsed.slug);
      if (!data) {
        setContent(null);
        return;
      }
      const articles = await getArticlesByCategory(data.uid, null);
      setContent({ type: "category", data, articles });
      return;
    }
    setContent(null);
  }, [path]);

  useEffect(() => {
    initLivePreview();
    ContentstackLivePreview.onEntryChange(getContent);
  }, [path, getContent]);

  useEffect(() => {
    getContent();
  }, [getContent]);

  if (!content) {
    return <LoadingState />;
  }

  if (content.type === "home") {
    const firstDigestHref =
      content.digests.length > 0
        ? `/digest/${content.digests[0].slug ?? content.digests[0].uid}`
        : "/";
    return (
      <>
        <Hero
          ctaLabel={content.digests.length > 0 ? "Today's digest" : undefined}
          ctaHref={content.digests.length > 0 ? firstDigestHref : undefined}
        />
        {content.digests.length > 0 ? (
          <div className="container max-w-4xl mx-auto px-4 py-8 space-y-6">
            <h2 className="text-xl font-semibold px-4">Today&apos;s digests</h2>
            {content.digests.map((digest) => (
              <DigestCard key={digest.uid} digest={digest} />
            ))}
          </div>
        ) : (
          <>
            <div className="container max-w-4xl mx-auto px-4 py-8">
              <p className="text-muted-foreground">
                No digest for today. Check back tomorrow or browse below.
              </p>
            </div>
            <FeaturedSection />
            <BrowseCategories categories={content.categories} />
          </>
        )}
      </>
    );
  }
  if (content.type === "digest" && content.data) {
    return <DigestView digest={content.data} />;
  }
  if (content.type === "article" && content.data) {
    return <ArticleView article={content.data} />;
  }
  if (content.type === "category" && content.data) {
    return <CategoryViewContent category={content.data} articles={content.articles} />;
  }

  return <LoadingState />;
}
