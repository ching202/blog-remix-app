import { useParams, useNavigate } from "react-router";
import { posts } from "../data/posts";

export default function PostView() {
  const { postId } = useParams();
  const navigate = useNavigate();

  const post = posts.find(
    (p) => p.id === Number(postId)
  );

  if (!post) {
    return (
      <main>
        <h1>Post Not Found</h1>
        <button onClick={() => navigate("/")}>
          Return to Feed
        </button>
      </main>
    );
  }

  return (
    <main>
      <h1>{post.title}</h1>
      <p>{post.content}</p>

      <button onClick={() => navigate("/")}>
        Return to Feed
      </button>
    </main>
  );
}