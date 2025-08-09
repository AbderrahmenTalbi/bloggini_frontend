"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  Calendar,
  Clock,
  Heart,
  MessageCircle,
  Share2,
  Bookmark,
  ArrowLeft,
  Eye,
  ThumbsUp,
  Send,
  Twitter,
  Facebook,
  Linkedin,
  Copy,
  Check,
  ChevronDown,
} from "lucide-react";
import axios from "axios";

export default function BlogPage() {
  const params = useParams();
  const router = useRouter();
  const [blog, setBlog] = useState<any>(null);
  const [comments, setComments] = useState<any[]>([]);
  const [relatedBlogs, setRelatedBlogs] = useState<any[]>([]);
  const [newComment, setNewComment] = useState("");
  const [replyContent, setReplyContent] = useState("");
  const [replyingTo, setReplyingTo] = useState<number | null>(null);
  const [isLiked, setIsLiked] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [showShareMenu, setShowShareMenu] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [hasRelated, setHasRelated] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const fetchBlogData = async () => {
      setIsLoading(true);
      try {
        const token = localStorage.getItem("token");

        const blogResponse = await axios.get(
          `${process.env.NEXT_PUBLIC_API_BASE}/blogs/${params.slug}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );

        const commentsResponse = await axios.get(
          `${process.env.NEXT_PUBLIC_API_BASE}/blogs/${params.slug}/comments`,
          { headers: { Authorization: `Bearer ${token}` } }
        );

        const bookmarkStatusResponse = await axios.get(
          `${process.env.NEXT_PUBLIC_API_BASE}/bookmarks/${blogResponse.data.id}/status`,
          { headers: { Authorization: `Bearer ${token}` } }
        );

        const likeStatusResponse = await axios.get(
          `${process.env.NEXT_PUBLIC_API_BASE}/blogs/${params.slug}/like-status`,
          { headers: { Authorization: `Bearer ${token}` } }
        );

        setBlog(blogResponse.data);
        setComments(commentsResponse.data);
        setIsBookmarked(bookmarkStatusResponse.data.isBookmarked);
        setIsLiked(likeStatusResponse.data.isLiked);
      } catch (error) {
        console.error("Error fetching blog data:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchBlogData();
  }, [params.slug]);

  const handleLike = async () => {
    try {
      const token = localStorage.getItem("token");
      const endpoint = isLiked ? "unlike" : "like";

      await axios.post(
        `${process.env.NEXT_PUBLIC_API_BASE}/blogs/${params.slug}/${endpoint}`,
        {},
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      setIsLiked(!isLiked);
      setBlog((prev: any) => ({
        ...prev,
        likes: isLiked ? prev.likes - 1 : prev.likes + 1,
      }));
    } catch (error) {
      console.error("Error liking blog:", error);
    }
  };

  const handleBookmark = async () => {
    try {
      const token = localStorage.getItem("token");
      if (isBookmarked) {
        await axios.delete(
          `${process.env.NEXT_PUBLIC_API_BASE}/bookmarks/${blog.id}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
      } else {
        await axios.post(
          `${process.env.NEXT_PUBLIC_API_BASE}/bookmarks/${blog.id}`,
          {},
          { headers: { Authorization: `Bearer ${token}` } }
        );
      }
      setIsBookmarked(!isBookmarked);
    } catch (error) {
      console.error("Error toggling bookmark:", error);
    }
  };

  const handleShare = (platform: string) => {
    const url = window.location.href;
    const title = blog?.title;
    switch (platform) {
      case "twitter":
        window.open(
          `https://twitter.com/intent/tweet?text=${encodeURIComponent(
            title
          )}&url=${encodeURIComponent(url)}`
        );
        break;
      case "facebook":
        window.open(
          `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
            url
          )}`
        );
        break;
      case "linkedin":
        window.open(
          `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
            url
          )}`
        );
        break;
      case "copy":
        navigator.clipboard.writeText(url);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
        break;
    }
    setShowShareMenu(false);
  };

  const handleCommentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    try {
      const token = localStorage.getItem("token");
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_BASE}/blogs/${params.slug}/comments`,
        { content: newComment },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setComments([response.data, ...comments]);
      setNewComment("");
      setBlog((prev: any) => ({ ...prev, comments: prev.comments + 1 }));
    } catch (error) {
      console.error("Error posting comment:", error);
    }
  };

  const handleReplySubmit = async (e: React.FormEvent, commentId: number) => {
    e.preventDefault();
    if (!replyContent.trim()) return;
    try {
      const token = localStorage.getItem("token");
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_BASE}/blogs/${params.slug}/comments`,
        {
          content: replyContent,
          parentId: commentId,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      setComments((prevComments) =>
        prevComments.map((comment) =>
          comment.id === commentId
            ? {
                ...comment,
                replies: [...(comment.replies || []), response.data],
              }
            : comment
        )
      );
      setReplyContent("");
      setReplyingTo(null);
    } catch (error) {
      console.error("Error posting reply:", error);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const formatNumber = (num?: number) => {
    if (typeof num !== "number" || isNaN(num)) return "0";
    if (num >= 1000) return (num / 1000).toFixed(1) + "k";
    return num.toString();
  };

  const nextImage = () => {
    if (blog?.images && blog.images.length > 0) {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % blog.images.length);
    }
  };

  const prevImage = () => {
    if (blog?.images && blog.images.length > 0) {
      setCurrentImageIndex(
        (prevIndex) => (prevIndex - 1 + blog.images.length) % blog.images.length
      );
    }
  };

  if (isLoading) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-emerald-50 flex items-center justify-center">
        <div className="flex items-center space-x-3">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-600"></div>
          <span className="text-lg text-gray-600">Loading story...</span>
        </div>
      </main>
    );
  }

  if (!blog) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-emerald-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            Story not found
          </h1>
          <Link
            href="/blogs"
            className="text-emerald-600 hover:text-emerald-700 font-semibold cursor-pointer" 
          >
            ← Back to all stories
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-emerald-50 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-96 h-96 bg-gradient-to-r from-emerald-400/10 to-teal-400/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-gradient-to-r from-purple-400/10 to-pink-400/10 rounded-full blur-3xl"></div>
      </div>
      <div className="max-w-4xl mx-auto py-8 px-6 relative z-10">
        <div className="mb-8">
          <button
            onClick={() => router.back()}
            className="flex items-center text-gray-600 hover:text-emerald-600 transition-colors font-medium cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to stories
          </button>
        </div>
        <article className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-xl border border-gray-100/50 overflow-hidden mb-8">
          <div className="relative h-96 overflow-hidden">
            <Image
              src={
                blog.images?.[currentImageIndex]?.url || "/default-avatar.png"
              }
              alt={blog.title}
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
            {blog.images?.length > 1 && (
              <>
                <button
                  onClick={prevImage}
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/30 text-white rounded-full p-2 hover:bg-black/50 transition-all"
                >
                  <ChevronDown className="w-6 h-6 rotate-90" />
                </button>
                <button
                  onClick={nextImage}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/30 text-white rounded-full p-2 hover:bg-black/50 transition-all"
                >
                  <ChevronDown className="w-6 h-6 -rotate-90" />
                </button>
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                  {blog.images.map((_: any, index: number) => (
                    <div
                      key={index}
                      className={`w-2 h-2 rounded-full ${
                        currentImageIndex === index ? "bg-white" : "bg-white/50"
                      }`}
                    ></div>
                  ))}
                </div>
              </>
            )}
            <div className="absolute top-6 left-6">
              <span className="bg-white/90 backdrop-blur-sm text-emerald-700 px-4 py-2 rounded-full text-sm font-semibold border border-emerald-200/50">
                {blog.blogCategory?.name || blog.category?.name}
              </span>
            </div>
            <div className="absolute top-6 right-6 flex space-x-2">
              <button
                onClick={handleBookmark}
                className={`w-12 h-12 rounded-full backdrop-blur-sm border border-white/20 flex items-center justify-center transition-all duration-300 ${
                  isBookmarked
                    ? "bg-emerald-600 text-white"
                    : "bg-white/20 text-white hover:bg-white/30"
                }`}
              >
                <Bookmark
                  className={`w-5 h-5 ${isBookmarked ? "fill-current" : ""}`}
                />
              </button>
              <div className="relative">
                <button
                  onClick={() => setShowShareMenu(!showShareMenu)}
                  className="w-12 h-12 bg-white/20 backdrop-blur-sm border border-white/20 rounded-full text-white hover:bg-white/30 transition-all duration-300 flex items-center justify-center"
                >
                  <Share2 className="w-5 h-5" />
                </button>
                {showShareMenu && (
                  <div className="absolute top-14 right-0 bg-white/95 backdrop-blur-xl rounded-2xl shadow-xl border border-gray-100/50 p-4 min-w-48">
                    <div className="space-y-2">
                      <button
                        onClick={() => handleShare("twitter")}
                        className="flex items-center w-full px-3 py-2 text-gray-700 hover:bg-emerald-50 hover:text-emerald-700 rounded-xl transition-colors"
                      >
                        <Twitter className="w-4 h-4 mr-3" />
                        Twitter
                      </button>
                      <button
                        onClick={() => handleShare("facebook")}
                        className="flex items-center w-full px-3 py-2 text-gray-700 hover:bg-emerald-50 hover:text-emerald-700 rounded-xl transition-colors"
                      >
                        <Facebook className="w-4 h-4 mr-3" />
                        Facebook
                      </button>
                      <button
                        onClick={() => handleShare("linkedin")}
                        className="flex items-center w-full px-3 py-2 text-gray-700 hover:bg-emerald-50 hover:text-emerald-700 rounded-xl transition-colors"
                      >
                        <Linkedin className="w-4 h-4 mr-3" />
                        LinkedIn
                      </button>
                      <button
                        onClick={() => handleShare("copy")}
                        className="flex items-center w-full px-3 py-2 text-gray-700 hover:bg-emerald-50 hover:text-emerald-700 rounded-xl transition-colors"
                      >
                        {copied ? (
                          <Check className="w-4 h-4 mr-3" />
                        ) : (
                          <Copy className="w-4 h-4 mr-3" />
                        )}
                        {copied ? "Copied!" : "Copy Link"}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
          <div className="p-8 lg:p-12">
            <h1 className="text-4xl lg:text-5xl font-black text-gray-900 mb-8 leading-tight">
              {blog.title}
            </h1>
            <div className="flex items-center justify-between mb-8 pb-8 border-b border-gray-100">
              <div className="flex items-center">
                <Image
                  src={blog.author?.avatar || "/default-avatar.png"}
                  alt={blog.author?.username || blog.author?.name}
                  width={60}
                  height={60}
                  className="rounded-full mr-4"
                />
                <div>
                  <div className="font-bold text-gray-900 text-lg">
                    {blog.author?.username || blog.author?.name}
                  </div>
                  <div className="text-gray-600 text-sm flex items-center space-x-4">
                    <span className="flex items-center">
                      <Calendar className="w-4 h-4 mr-1" />
                      {formatDate(blog.createdAt)}
                    </span>
                    <span className="flex items-center">
                      <Clock className="w-4 h-4 mr-1" />
                      {Math.ceil(blog.content.length / 1000)}m read
                    </span>
                    <span className="flex items-center">
                      <Eye className="w-4 h-4 mr-1" />
                      {formatNumber(blog.views)} views
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-6">
                <button
                  onClick={handleLike}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-xl transition-all duration-300 ${
                    isLiked
                      ? "bg-red-50 text-red-600"
                      : "text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  <Heart
                    className={`w-5 h-5 ${isLiked ? "fill-current" : ""}`}
                  />
                  <span className="font-semibold">
                    {formatNumber(blog.likes)}
                  </span>
                </button>
                <div className="flex items-center space-x-2 text-gray-600">
                  <MessageCircle className="w-5 h-5" />
                  <span className="font-semibold">
                    ({formatNumber(comments.length)})
                  </span>
                </div>
              </div>
            </div>
            <div
              className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-headings:font-bold prose-p:text-gray-700 prose-p:leading-relaxed prose-blockquote:border-l-4 prose-blockquote:border-emerald-500 prose-blockquote:bg-emerald-50 prose-blockquote:p-6 prose-blockquote:rounded-r-xl prose-blockquote:text-emerald-800 prose-blockquote:font-medium prose-blockquote:italic"
              dangerouslySetInnerHTML={{ __html: blog.content }}
            />
            <div className="mt-12 pt-8 border-t border-gray-100">
              <div className="flex flex-wrap gap-3">
                {blog.tags?.map((tag: any, index: number) => (
                  <span
                    key={index}
                    className="bg-gradient-to-r from-emerald-100 to-teal-100 text-emerald-700 px-4 py-2 rounded-full text-sm font-semibold border border-emerald-200/50 hover:from-emerald-200 hover:to-teal-200 transition-colors cursor-pointer"
                  >
                    #{typeof tag === "object" ? tag.name : tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </article>
        <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-xl border border-gray-100/50 p-8 mb-8">
          <div className="flex items-start space-x-6">
            <Image
              src={blog.author?.avatar || "/default-avatar.png"}
              alt={blog.author?.username || blog.author?.name}
              width={80}
              height={80}
              className="rounded-full"
            />
            <div className="flex-1">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                About {blog.author?.username || blog.author?.name}
              </h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                {blog.author?.bio}
              </p>
              <div className="flex items-center justify-between">
                <div className="text-sm text-gray-500">
                  {formatNumber(blog.author?.followers)} followers
                </div>
                <button className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-6 py-2 rounded-xl font-semibold hover:shadow-lg transition-all duration-300">
                  Follow
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-xl border border-gray-100/50 p-8 mb-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-8">
            Comments ({formatNumber(comments.length)})
          </h3>
          <form onSubmit={handleCommentSubmit} className="mb-8">
            <div className="flex space-x-4">
              <Image
                src="/default-avatar.png"
                alt="Your avatar"
                width={40}
                height={40}
                className="rounded-full"
              />
              <div className="flex-1">
                <textarea
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder="Share your thoughts..."
                  className="w-full bg-gray-50/50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-300 resize-none"
                  rows={3}
                />
                <div className="flex justify-end mt-3">
                  <button
                    type="submit"
                    disabled={!newComment.trim()}
                    className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-6 py-2 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center cursor-pointer"
                  >
                    <Send className="w-4 h-4 mr-2" />
                    Post Comment
                  </button>
                </div>
              </div>
            </div>
          </form>
          <div className="space-y-6">
            {comments.map((comment) => (
              <div key={comment.id} className="flex flex-col space-y-4">
                <div className="flex space-x-4">
                  <Image
                    src={comment.User?.avatar || "/default-avatar.png"}
                    alt={comment.User?.username || comment.User?.name}
                    width={40}
                    height={40}
                    className="rounded-full"
                  />
                  <div className="flex-1">
                    <div className="bg-gray-50/50 rounded-2xl p-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-semibold text-gray-900">
                          {comment.User?.username || "Anonymous"}
                        </span>
                        <span className="text-sm text-gray-500">
                          {formatDate(comment.createdAt)}
                        </span>
                      </div>
                      <p className="text-gray-700 leading-relaxed">
                        {comment.content}
                      </p>
                    </div>
                    <div className="flex items-center space-x-4 mt-2 ml-4">
                      <button className="flex items-center space-x-1 text-gray-500 hover:text-emerald-600 transition-colors">
                        <ThumbsUp className="w-4 h-4" />
                        <span className="text-sm">
                          {formatNumber(comment.likes)}
                        </span>
                      </button>
                      <button
                        onClick={() =>
                          setReplyingTo(
                            replyingTo === comment.id ? null : comment.id
                          )
                        }
                        className="text-gray-500 hover:text-emerald-600 transition-colors text-sm"
                      >
                        Reply
                      </button>
                    </div>
                  </div>
                </div>
                {replyingTo === comment.id && (
                  <div className="ml-14 pl-4 border-l-2 border-emerald-200">
                    <form
                      onSubmit={(e) => handleReplySubmit(e, comment.id)}
                      className="flex space-x-4"
                    >
                      <Image
                        src="/default-avatar.png"
                        alt="Your avatar"
                        width={40}
                        height={40}
                        className="rounded-full"
                      />
                      <div className="flex-1">
                        <textarea
                          value={replyContent}
                          onChange={(e) => setReplyContent(e.target.value)}
                          placeholder="Write a reply..."
                          className="w-full bg-gray-50/50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-300 resize-none"
                          rows={2}
                        />
                        <div className="flex justify-end mt-3 space-x-2">
                          <button
                            type="button"
                            onClick={() => setReplyingTo(null)}
                            className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
                          >
                            Cancel
                          </button>
                          <button
                            type="submit"
                            disabled={!replyContent.trim()}
                            className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-6 py-2 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center cursor-pointer"
                          >
                            <Send className="w-4 h-4 mr-2" />
                            Post Reply
                          </button>
                        </div>
                      </div>
                    </form>
                  </div>
                )}
                {comment.replies?.map((reply: any) => (
                  <div
                    key={reply.id}
                    className="ml-14 pl-4 border-l-2 border-emerald-200"
                  >
                    <div className="flex space-x-4">
                      <Image
                        src={reply.User?.avatar || "/default-avatar.png"}
                        alt={reply.User?.username || reply.User?.name}
                        width={40}
                        height={40}
                        className="rounded-full"
                      />
                      <div className="flex-1">
                        <div className="bg-gray-50/50 rounded-2xl p-4">
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-semibold text-gray-900">
                              {reply.User?.username || "Anonymous"}
                            </span>
                            <span className="text-sm text-gray-500">
                              {formatDate(reply.createdAt)}
                            </span>
                          </div>
                          <p className="text-gray-700 leading-relaxed">
                            {reply.content}
                          </p>
                        </div>
                        <div className="flex items-center space-x-4 mt-2 ml-4">
                          <button className="flex items-center space-x-1 text-gray-500 hover:text-emerald-600 transition-colors">
                            <ThumbsUp className="w-4 h-4" />
                            <span className="text-sm">
                              {formatNumber(reply.likes)}
                            </span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
        {hasRelated && relatedBlogs.length > 0 && (
          <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-xl border border-gray-100/50 p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-8">
              Related Stories
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              {relatedBlogs.map((relatedBlog) => (
                <Link
                  href={`/blogs/${relatedBlog.slug || relatedBlog.id}`}
                  key={relatedBlog.id}
                >
                  <div className="group flex space-x-4 p-4 rounded-2xl hover:bg-gray-50/50 transition-colors cursor-pointer">
                    <Image
                      src={
                        relatedBlog.images?.[0]?.url || "/default-avatar.png"
                      }
                      alt={relatedBlog.title}
                      width={120}
                      height={80}
                      className="rounded-xl object-cover"
                    />
                    <div className="flex-1">
                      <h4 className="font-bold text-gray-900 group-hover:text-emerald-700 transition-colors line-clamp-2 mb-2">
                        {relatedBlog.title}
                      </h4>
                      <div className="text-sm text-gray-500 flex items-center">
                        <Clock className="w-3 h-3 mr-1" />
                        {Math.ceil(relatedBlog.content.length / 1000)}m read
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
