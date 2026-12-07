import Link from "next/link";
import type { BlogPost } from "@/lib/blog";

/**
 * One blog card. The whole card links to the post's own page.
 * Used on /blog (every post) and the home page (newest 3).
 */
export default function BlogCard({ post }: { post: BlogPost }) {
  return (
    <article className="post">
      <Link className="post-link" href={`/blog/${post.slug}`}>
        {post.image ? <img src={post.image} alt={post.alt} loading="lazy" /> : null}
        <div className="post-body">
          <h3>{post.title}</h3>
          <p>{post.summary}</p>
          <p className="post-date">
            <time dateTime={post.date}>{post.date}</time>
          </p>
        </div>
      </Link>
    </article>
  );
}
