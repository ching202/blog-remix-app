import { Link } from "react-router";
import { posts } from "../data/posts";

export default function Home() {
  return (
    <main>
      <h1>Blog Feed</h1>

      {posts.map((post) => (
        <div key={post.id}>
          <Link to={`/post/${post.id}`}>
            <h2>{post.title}</h2>
          </Link>
        </div>
      ))}
    </main>
  );
}