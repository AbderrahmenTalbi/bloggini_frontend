"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  BookOpen,
  Sparkles,
  ArrowRight,
  Plus,
  Edit3,
  Eye,
  Heart,
  Bookmark,
  Bell,
  Calendar,
  MessageCircle,
  BarChart3,
  Settings,
  PenTool,
} from "lucide-react";
import api from "@/app/lib/api";

const mockMyBlogs = [
  {
    id: 1,
    slug: "the-art-of-storytelling",
    title: "The Art of Storytelling in the Digital Age",
    status: "published",
    createdAt: "2024-01-15T10:00:00Z",
    views: 2850,
    likes: 324,
    comments: 47,
    image: "/placeholder.svg?height=200&width=300",
  },
  {
    id: 2,
    slug: "minimalist-writing-draft",
    title: "Why Less is More: A Minimalist Approach to Writing",
    status: "draft",
    createdAt: "2024-01-12T14:30:00Z",
    views: 0,
    likes: 0,
    comments: 0,
    image: "/placeholder.svg?height=200&width=300",
  },
  {
    id: 3,
    slug: "building-community",
    title: "Building Authentic Communities Through Content",
    status: "published",
    createdAt: "2024-01-10T09:15:00Z",
    views: 1200,
    likes: 156,
    comments: 34,
    image: "/placeholder.svg?height=200&width=300",
  },
];

const mockBookmarks = [
  {
    id: 1,
    blog: {
      id: 4,
      slug: "creative-writing-techniques",
      title: "5 Creative Writing Techniques That Will Transform Your Stories",
      author: {
        name: "Marcus Chen",
        avatar: "/placeholder.svg?height=40&width=40",
      },
      image: "/placeholder.svg?height=200&width=300",
    },
  },
  {
    id: 2,
    blog: {
      id: 5,
      slug: "future-of-blogging",
      title: "The Future of Blogging: Trends to Watch in 2024",
      author: {
        name: "Elena Vasquez",
        avatar: "/placeholder.svg?height=40&width=40",
      },
      image: "/placeholder.svg?height=200&width=300",
    },
  },
];

const mockLikes = [
  {
    id: 1,
    blog: {
      id: 6,
      slug: "personal-branding-writers",
      title: "Personal Branding for Writers: Stand Out in a Crowded Market",
      author: {
        name: "David Park",
        avatar: "/placeholder.svg?height=40&width=40",
      },
      image: "/placeholder.svg?height=200&width=300",
    },
  },
];

const mockNotifications = [
  {
    id: 1,
    message: "Your story 'The Art of Storytelling' received 50 new likes!",
    type: "likes",
    createdAt: "2024-01-16T10:30:00Z",
    read: false,
  },
  {
    id: 2,
    message:
      "Marcus Chen commented on your story 'Building Authentic Communities'",
    type: "comment",
    createdAt: "2024-01-15T16:45:00Z",
    read: false,
  },
  {
    id: 3,
    message: "You have 3 new followers this week!",
    type: "followers",
    createdAt: "2024-01-14T09:20:00Z",
    read: true,
  },
];

export default function DashboardPage() {
  const [myBlogs, setMyBlogs] = useState<any[]>(mockMyBlogs);
  const [bookmarks, setBookmarks] = useState<any[]>(mockBookmarks);
  const [likes, setLikes] = useState<any[]>(mockLikes);
  const [notifications, setNotifications] = useState<any[]>(mockNotifications);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("overview");

  useEffect(() => {
    const fetchData = async () => {
      try {
        await new Promise((resolve) => setTimeout(resolve, 1000));
        const [blogsRes, bookmarksRes, likesRes, notifRes] = await Promise.all([
          api.get("/blogs/my/blogs"), 
          api.get("/bookmarks"),
          api.get("/likes"),
          api.get("/notifications"),
        ]);

        setMyBlogs(blogsRes.data);
        setBookmarks(bookmarksRes.data);
        setLikes(likesRes.data);
        setNotifications(notifRes.data);
      } catch (err) {
        console.error("Failed to load dashboard data:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
  };

  const formatNumber = (num: number) => {
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + "k";
    }
    return num.toString();
  };

  const totalViews = myBlogs.reduce((sum, blog) => sum + blog.views, 0);
  const totalLikes = myBlogs.reduce((sum, blog) => sum + blog.likes, 0);
  const totalComments = myBlogs.reduce((sum, blog) => sum + blog.comments, 0);
  const publishedBlogs = myBlogs.filter(
    (blog) => blog.status === "published"
  ).length;
  const draftBlogs = myBlogs.filter((blog) => blog.status === "draft").length;

  if (loading) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-emerald-50 flex items-center justify-center">
        <div className="flex items-center space-x-3">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-600"></div>
          <span className="text-lg text-gray-600">
            Loading your dashboard...
          </span>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-emerald-50 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-96 h-96 bg-gradient-to-r from-emerald-400/10 to-teal-400/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-gradient-to-r from-purple-400/10 to-pink-400/10 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto py-16 px-6 relative z-10">
        {/* Header */}
        <div className="mb-12">
          <div className="inline-flex items-center bg-gradient-to-r from-emerald-100 to-teal-100 border border-emerald-200/50 text-emerald-800 px-6 py-3 rounded-full text-sm font-semibold mb-8">
            <BarChart3 className="w-4 h-4 mr-2" />
            Your Creative Journey
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h1 className="text-5xl md:text-6xl font-black text-gray-900 mb-4 leading-tight">
                Welcome Back,
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600">
                  Storyteller
                </span>
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed font-light">
                Track your progress, manage your stories, and connect with your
                audience.
              </p>
            </div>

            <Link
              href="/blogs/create"
              className="group mt-8 lg:mt-0 bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 text-white px-8 py-4 rounded-2xl text-lg font-bold hover:shadow-2xl hover:shadow-emerald-500/25 transition-all duration-500 transform hover:-translate-y-1 overflow-hidden inline-flex items-center"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-700 via-teal-700 to-cyan-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <span className="relative flex items-center">
                <Plus className="mr-3 h-5 w-5 group-hover:rotate-90 transition-transform" />
                New Story
                <ArrowRight className="ml-3 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-xl border border-gray-100/50 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-2xl flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-black text-gray-900">
                {myBlogs.length}
              </span>
            </div>
            <h3 className="font-bold text-gray-900 mb-1">Total Stories</h3>
            <p className="text-sm text-gray-600">
              {publishedBlogs} published, {draftBlogs} drafts
            </p>
          </div>

          <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-xl border border-gray-100/50 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center">
                <Eye className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-black text-gray-900">
                {formatNumber(totalViews)}
              </span>
            </div>
            <h3 className="font-bold text-gray-900 mb-1">Total Views</h3>
            <p className="text-sm text-gray-600">Across all your stories</p>
          </div>

          <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-xl border border-gray-100/50 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-gradient-to-r from-red-500 to-pink-500 rounded-2xl flex items-center justify-center">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-black text-gray-900">
                {formatNumber(totalLikes)}
              </span>
            </div>
            <h3 className="font-bold text-gray-900 mb-1">Total Likes</h3>
            <p className="text-sm text-gray-600">Hearts from readers</p>
          </div>

          <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-xl border border-gray-100/50 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center">
                <MessageCircle className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-black text-gray-900">
                {totalComments}
              </span>
            </div>
            <h3 className="font-bold text-gray-900 mb-1">Comments</h3>
            <p className="text-sm text-gray-600">Conversations started</p>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-8">
            {/* Your Stories */}
            <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-xl border border-gray-100/50 p-8">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold text-gray-900 flex items-center">
                  <PenTool className="w-6 h-6 mr-3 text-emerald-600" />
                  Your Stories
                </h2>
                <Link
                  href="/create-blog"
                  className="text-emerald-600 hover:text-emerald-700 font-semibold flex items-center"
                >
                  <Plus className="w-4 h-4 mr-1" />
                  Create New
                </Link>
              </div>

              {myBlogs.length === 0 ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-gradient-to-r from-emerald-100 to-teal-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <BookOpen className="w-8 h-8 text-emerald-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    No stories yet
                  </h3>
                  <p className="text-gray-600 mb-6">
                    Start your writing journey by creating your first story.
                  </p>
                  <Link
                    href="/create-blog"
                    className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-300"
                  >
                    Create Your First Story
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {myBlogs.map((blog) => (
                    <div
                      key={blog.id}
                      className="group flex items-center space-x-4 p-4 rounded-2xl hover:bg-gray-50/50 transition-colors"
                    >
                      <Image
                        src={blog.image || "/placeholder.svg"}
                        alt={blog.title}
                        width={80}
                        height={60}
                        className="rounded-xl object-cover"
                      />
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <Link
                            href={`/blogs/${blog.slug}`}
                            className="font-bold text-gray-900 group-hover:text-emerald-700 transition-colors line-clamp-1"
                          >
                            {blog.title}
                          </Link>
                          <span
                            className={`px-2 py-1 rounded-full text-xs font-semibold ${
                              blog.status === "published"
                                ? "bg-green-100 text-green-700"
                                : "bg-yellow-100 text-yellow-700"
                            }`}
                          >
                            {blog.status === "published"
                              ? "Published"
                              : "Draft"}
                          </span>
                        </div>
                        <div className="flex items-center space-x-4 text-sm text-gray-500">
                          <span className="flex items-center">
                            <Calendar className="w-3 h-3 mr-1" />
                            {formatDate(blog.createdAt)}
                          </span>
                          <span className="flex items-center">
                            <Eye className="w-3 h-3 mr-1" />
                            {formatNumber(blog.views)}
                          </span>
                          <span className="flex items-center">
                            <Heart className="w-3 h-3 mr-1" />
                            {blog.likes}
                          </span>
                          <span className="flex items-center">
                            <MessageCircle className="w-3 h-3 mr-1" />
                            {blog.comments}
                          </span>
                        </div>
                      </div>
                      <Link
                        href={`/edit/${blog.id}`}
                        className="opacity-0 group-hover:opacity-100 bg-emerald-100 hover:bg-emerald-200 text-emerald-700 p-2 rounded-xl transition-all duration-300"
                      >
                        <Edit3 className="w-4 h-4" />
                      </Link>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Bookmarked Stories */}
            <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-xl border border-gray-100/50 p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-8 flex items-center">
                <Bookmark className="w-6 h-6 mr-3 text-emerald-600" />
                Bookmarked Stories
              </h2>

              {bookmarks.length === 0 ? (
                <div className="text-center py-8">
                  <Bookmark className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600">No bookmarked stories yet.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {bookmarks.map((bookmark) => (
                    <div
                      key={bookmark.id}
                      className="group flex items-center space-x-4 p-4 rounded-2xl hover:bg-gray-50/50 transition-colors"
                    >
                      <Image
                        src={bookmark.blog.image || "/placeholder.svg"}
                        alt={bookmark.blog.title}
                        width={60}
                        height={45}
                        className="rounded-xl object-cover"
                      />
                      <div className="flex-1">
                        <Link
                          href={`/blogs/${bookmark.blog.slug}`}
                          className="font-bold text-gray-900 group-hover:text-emerald-700 transition-colors line-clamp-1 block mb-1"
                        >
                          {bookmark.blog.title}
                        </Link>
                        <div className="flex items-center text-sm text-gray-500">
                          <Image
                            src={
                              bookmark.blog.author?.avatar || "/placeholder.svg"
                            }
                            alt={bookmark.blog.author?.name}
                            width={16}
                            height={16}
                            className="rounded-full mr-2"
                          />
                          {bookmark.blog.author?.name}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-8">
            {/* Notifications */}
            <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-xl border border-gray-100/50 p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                <Bell className="w-5 h-5 mr-2 text-emerald-600" />
                Notifications
                {notifications.filter((n) => !n.read).length > 0 && (
                  <span className="ml-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                    {notifications.filter((n) => !n.read).length}
                  </span>
                )}
              </h3>

              {notifications.length === 0 ? (
                <div className="text-center py-6">
                  <Bell className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-gray-600 text-sm">No notifications yet.</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {notifications.slice(0, 5).map((notification) => (
                    <div
                      key={notification.id}
                      className={`p-3 rounded-xl border-l-4 ${
                        notification.read
                          ? "bg-gray-50/50 border-gray-300"
                          : notification.type === "likes"
                          ? "bg-red-50/50 border-red-400"
                          : notification.type === "comment"
                          ? "bg-blue-50/50 border-blue-400"
                          : "bg-emerald-50/50 border-emerald-400"
                      }`}
                    >
                      <p
                        className={`text-sm ${
                          notification.read
                            ? "text-gray-600"
                            : "text-gray-900 font-medium"
                        }`}
                      >
                        {notification.message}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        {formatDate(notification.createdAt)}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Quick Actions */}
            <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-xl border border-gray-100/50 p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                <Sparkles className="w-5 h-5 mr-2 text-emerald-600" />
                Quick Actions
              </h3>

              <div className="space-y-3">
                <Link
                  href="/create-blog"
                  className="flex items-center w-full p-3 bg-gradient-to-r from-emerald-50 to-teal-50 hover:from-emerald-100 hover:to-teal-100 rounded-xl transition-colors group"
                >
                  <div className="w-10 h-10 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-xl flex items-center justify-center mr-3">
                    <Plus className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 group-hover:text-emerald-700">
                      Write New Story
                    </div>
                    <div className="text-sm text-gray-600">
                      Share your thoughts with the world
                    </div>
                  </div>
                </Link>

                <Link
                  href="/blogs"
                  className="flex items-center w-full p-3 bg-gray-50/50 hover:bg-gray-100/50 rounded-xl transition-colors group"
                >
                  <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center mr-3">
                    <BookOpen className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 group-hover:text-purple-700">
                      Explore Stories
                    </div>
                    <div className="text-sm text-gray-600">
                      Discover amazing content
                    </div>
                  </div>
                </Link>

                <Link
                  href="/settings"
                  className="flex items-center w-full p-3 bg-gray-50/50 hover:bg-gray-100/50 rounded-xl transition-colors group"
                >
                  <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center mr-3">
                    <Settings className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 group-hover:text-blue-700">
                      Settings
                    </div>
                    <div className="text-sm text-gray-600">
                      Customize your experience
                    </div>
                  </div>
                </Link>
              </div>
            </div>

            {/* Liked Stories */}
            <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-xl border border-gray-100/50 p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                <Heart className="w-5 h-5 mr-2 text-emerald-600" />
                Recently Liked
              </h3>

              {likes.length === 0 ? (
                <div className="text-center py-6">
                  <Heart className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-gray-600 text-sm">No liked stories yet.</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {likes.map((like) => (
                    <div key={like.id} className="group">
                      <Link
                        href={`/blogs/${like.blog.slug}`}
                        className="block p-3 rounded-xl hover:bg-gray-50/50 transition-colors"
                      >
                        <div className="font-medium text-gray-900 group-hover:text-emerald-700 line-clamp-2 mb-1">
                          {like.blog.title}
                        </div>
                        <div className="flex items-center text-sm text-gray-500">
                          <Image
                            src={like.blog.author?.avatar || "/placeholder.svg"}
                            alt={like.blog.author?.name}
                            width={16}
                            height={16}
                            className="rounded-full mr-2"
                          />
                          {like.blog.author?.name}
                        </div>
                      </Link>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
