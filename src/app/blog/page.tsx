import BlogCard from "@/components/BlogCard";
import { getAllPosts } from "@/lib/blog";

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <div className="wrap">
      <div className="page-head">
        <p className="kicker">From the journal</p>
        <h1>Notes from the aquarium</h1>
        <p>Short fish-care notes — no long essays, just what to do and why.</p>
      </div>
      {posts.length === 0 ? (
        <p className="empty-note" style={{ paddingBottom: "3rem" }}>
          No notes yet — new care tips will appear here soon.
        </p>
      ) : (
        <div className="posts" style={{ paddingBottom: "3rem" }}>
          {posts.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}
