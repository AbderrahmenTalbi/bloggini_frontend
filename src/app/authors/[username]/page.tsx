"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import axios from "axios";
import Link from "next/link";

export default function AuthorProfilePage() {
  const { username } = useParams();
  const [author, setAuthor] = useState<any>(null);
  const [blogs, setBlogs] = useState<any[]>([]);
  const [isFollowing, setIsFollowing] = useState(false);
  const [loading, setLoading] = useState(true);

  const token =
    typeof window !== "undefined" ? localStorage.getItem("token") : null;

  useEffect(() => {
    const fetchAuthor = async () => {
      try {
        const res = await axios.get(
          `${process.env.NEXT_PUBLIC_API_BASE}/users/${username}`
        );
        setAuthor(res.data.user);

        const blogsRes = await axios.get(
          `${process.env.NEXT_PUBLIC_API_BASE}/blogs/author/${username}`
        );
        setBlogs(blogsRes.data.blogs);

        if (token) {
          const followRes = await axios.get(
            `${process.env.NEXT_PUBLIC_API_BASE}/subscriptions/${res.data.user.id}`,
            {
              headers: { Authorization: `Bearer ${token}` },
            }
          );
          setIsFollowing(followRes.data.isFollowing);
        }
      } catch (err) {
        console.error("Error loading author profile:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchAuthor();
  }, [username, token]);

  const toggleFollow = async () => {
    if (!token || !author) return;

    try {
      if (isFollowing) {
        await axios.delete(
          `${process.env.NEXT_PUBLIC_API_BASE}/subscriptions/${author.id}`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
      } else {
        await axios.post(
          `${process.env.NEXT_PUBLIC_API_BASE}/subscriptions/${author.id}`,
          {},
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
      }
      setIsFollowing(!isFollowing);
    } catch (err) {
      console.error("Failed to toggle subscription:", err);
    }
  };

  if (loading) return <p className="p-4">Loading author profile...</p>;
  if (!author) return <p className="p-4">Author not found.</p>;

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">{author.name}</h1>
        <p className="text-gray-600">@{author.username}</p>
        {author.bio && <p className="mt-2 text-gray-700">{author.bio}</p>}
        {token && (
          <button
            className={`mt-4 px-4 py-2 rounded ${
              isFollowing
                ? "bg-red-500 hover:bg-red-600"
                : "bg-blue-500 hover:bg-blue-600"
            } text-white`}
            onClick={toggleFollow}
          >
            {isFollowing ? "Unfollow" : "Follow"}
          </button>
        )}
      </div>

      <section>
        <h2 className="text-2xl font-semibold mb-4">
          📝 Blogs by {author.name}
        </h2>
        {blogs.length === 0 ? (
          <p>This author hasn't published any blogs yet.</p>
        ) : (
          <ul className="space-y-3">
            {blogs.map((blog) => (
              <li key={blog.id} className="p-3 border rounded hover:bg-gray-50">
                <Link
                  href={`/blogs/${blog.slug}`}
                  className="text-lg font-medium"
                >
                  {blog.title}
                </Link>
                <p className="text-sm text-gray-600">
                  {new Date(blog.createdAt).toLocaleDateString()}
                </p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
