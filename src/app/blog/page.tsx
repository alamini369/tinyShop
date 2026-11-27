import { JOURNAL } from "@/lib/products";

export default function BlogPage() {
  return (
    <div className="wrap">
      <div className="page-head">
        <p className="kicker">From the journal</p>
        <h1>Notes from the chopping board</h1>
        <p>Short notes from the kitchen — no long essays, just what we do and why.</p>
      </div>
      <div className="posts" style={{ paddingBottom: "3rem" }}>
        {JOURNAL.map((post) => (
          <article className="post" key={post.slug}>
            <img src={post.image} alt={post.alt} loading="lazy" />
            <div className="post-body">
              <h2 style={{ fontSize: "1.25rem" }}>{post.title}</h2>
              <p>{post.text}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
