import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { renderMarkdown } from "../../../lib/markdown";
import { formatDate, getPost, listPosts } from "../../../lib/posts";

export const dynamicParams = false;

type Props = { params: Promise<{ slug: string }> };

// YOUR TURN start article-metadata
// Chapter 3.8. Return the post's title and its first sentence as the description.
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const description = post.body.split(".")[0] + "."; // first sentence
  return {
    title: post.title,
    description,
    openGraph: {
      type: "article",
      title: post.title,
      description,
      url: "/blog/" + slug,
    },
  };
}
// YOUR TURN end article-metadata

// YOUR TURN start article
// Chapter 3.7. Build the article page. generateStaticParams must use the same list as the index.
export function generateStaticParams() {
  return listPosts().map((post) => ({ slug: post.slug }));
}
export default async function Article({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const html = renderMarkdown(post.body);

  return (
    <main>
      <article>
        <h1>{post.title}</h1>
        <time>{formatDate(post.date)}</time>
        <div
          className="article-body"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </article>
    </main>
  );
}
// YOUR TURN end article
