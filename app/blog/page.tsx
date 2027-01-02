import Link from "next/link";
import { firstSentence, formatDate, listPosts } from "../../lib/posts";

export const metadata = { title: "Writing" };

export default function BlogIndex() {
  const posts = listPosts();
  return (
    <main className="blog-page">
      <h1>Writing</h1>
      {/* YOUR TURN start post-list */}
      {posts.length === 0 ? (
        <p className="blog-empty">No articles yet</p>
      ) : (
        <ul className="blog-post-list">
          {posts.map((post) => (
            <li className="blog-post" key={post.slug}>
              <Link className="blog-post-title" href={`/blog/${post.slug}`}>
                {post.title}
              </Link>
              <p className="blog-post-date">{formatDate(post.date)}</p>
              <p>{firstSentence(post.body)}</p>
            </li>
          ))}
        </ul>
      )}
      {/* YOUR TURN end post-list */}
    </main>
  );
}
