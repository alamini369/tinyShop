import { notFound } from "next/navigation";
import Link from "next/link";
import { getAllPosts, getPostBySlug } from "@/lib/blog";

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  return (
    <div className="wrap">
      <article className="post-article">
        <div className="page-head">
          <p className="kicker">From the journal</p>
          <h1>{post.title}</h1>
          <p>
            <time dateTime={post.date}>{post.date}</time>
          </p>
        </div>
        {post.image ? (
          <img className="post-article-img" src={post.image} alt={post.alt} />
        ) : null}
        <div
          className="post-body-text"
          dangerouslySetInnerHTML={{ __html: post.html }}
        />
        <p className="post-back">
          <Link href="/blog">← Back to all notes</Link>
        </p>
      </article>
    </div>
  );
}
