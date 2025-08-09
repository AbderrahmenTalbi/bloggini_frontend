"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  BookOpen,
  Search,
  Filter,
  Calendar,
  Heart,
  MessageCircle,
  ArrowRight,
  Clock,
  Eye,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import axios from "axios";

const mockCategories = [
  { id: 1, name: "Writing" },
  { id: 2, name: "Productivity" },
  { id: 3, name: "Community" },
  { id: 4, name: "Technology" },
  { id: 5, name: "Business" },
];

export default function BlogsPage() {
  const [blogs, setBlogs] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>(mockCategories);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const limit = 6;

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      try {
        const token = localStorage.getItem("token");

        const response = await axios.get(
          `${process.env.NEXT_PUBLIC_API_BASE}/blogs`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
            params: {
              search,
              category,
              page,
              limit,
              include: "images,tags",
            },
          }
        );

        setBlogs(response.data.blogs);
        setTotalPages(response.data.pages);
      } catch (error) {
        console.error("Error fetching blogs:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [search, category, page]);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const formatNumber = (num?: number) => {
    if (typeof num !== "number" || isNaN(num)) {
      return "0";
    }

    if (num >= 1000) {
      return (num / 1000).toFixed(1) + "k";
    }

    return num.toString();
  };

  const getFirstImageUrl = (blog: any) => {
    if (blog.images && blog.images.length > 0 && blog.images[0].url) {
      return blog.images[0].url;
    }
    return "/placeholder.svg";
  };

  const formatTags = (tags: any[]) => {
    if (!tags || tags.length === 0) return [];

    return tags.map((tag) => {
      try {
        const parsed = JSON.parse(tag.name);
        return typeof parsed === "string" ? parsed : tag.name;
      } catch {
        return tag.name;
      }
    });
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-emerald-50 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-96 h-96 bg-gradient-to-r from-emerald-400/10 to-teal-400/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-gradient-to-r from-purple-400/10 to-pink-400/10 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto py-16 px-6 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center bg-gradient-to-r from-emerald-100 to-teal-100 border border-emerald-200/50 text-emerald-800 px-6 py-3 rounded-full text-sm font-semibold mb-8">
            <BookOpen className="w-4 h-4 mr-2" />
            Discover Amazing Stories
          </div>

          <h1 className="text-6xl md:text-7xl font-black text-gray-900 mb-8 leading-tight">
            Explore
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600">
              Stories
            </span>
          </h1>

          <p className="text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed font-light">
            Dive into a world of creativity, inspiration, and knowledge.{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-600 font-semibold">
              Every story matters.
            </span>
          </p>
        </div>

        <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-xl border border-gray-100/50 p-8 mb-12">
          <div className="flex flex-col lg:flex-row items-center gap-6">
            <div className="relative flex-1 w-full">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Search stories, topics, or authors..."
                className="w-full bg-gray-50/50 border border-gray-200 rounded-2xl pl-12 pr-6 py-4 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-300 hover:border-emerald-300 text-lg"
                value={search}
                onChange={(e) => {
                  setPage(1);
                  setSearch(e.target.value);
                }}
              />
            </div>

            <div className="relative w-full lg:w-80">
              <Filter className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <select
                className="w-full bg-gray-50/50 border border-gray-200 rounded-2xl pl-12 pr-6 py-4 text-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-300 hover:border-emerald-300 text-lg appearance-none cursor-pointer"
                value={category}
                onChange={(e) => {
                  setPage(1);
                  setCategory(e.target.value);
                }}
              >
                <option value="">All Categories</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {isLoading && (
          <div className="flex items-center justify-center py-20">
            <div className="flex items-center space-x-3">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-600"></div>
              <span className="text-lg text-gray-600">
                Loading amazing stories...
              </span>
            </div>
          </div>
        )}

        {!isLoading && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
            {blogs.map((blog) => {
              const formattedTags = formatTags(blog.tags || []);
              return (
                <div key={blog.id} className="group">
                  <Link href={`/blogs/${blog.slug || blog.id}`}>
                    <article className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-lg border border-gray-100/50 overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 cursor-pointer">
                      <div className="relative overflow-hidden">
                        <Image
                          src={getFirstImageUrl(blog)}
                          alt={blog.title}
                          width={500}
                          height={300}
                          className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                        <div className="absolute top-4 left-4">
                          <span className="bg-white/90 backdrop-blur-sm text-emerald-700 px-4 py-2 rounded-full text-sm font-semibold border border-emerald-200/50">
                            {blog.blogCategory?.name}
                          </span>
                        </div>

                        <div className="absolute top-4 right-4">
                          <div className="bg-black/20 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm font-medium flex items-center">
                            <Clock className="w-3 h-3 mr-1" />
                            {Math.ceil(blog.content.length / 1000)}m read
                          </div>
                        </div>
                      </div>

                      <div className="p-8">
                        <div className="flex items-center mb-4">
                          <Image
                            src={blog.author?.avatar || "/placeholder.svg"}
                            alt={blog.author?.username}
                            width={40}
                            height={40}
                            className="rounded-full mr-3"
                          />
                          <div>
                            <div className="font-semibold text-gray-900 text-sm">
                              {blog.author?.username}
                            </div>
                            <div className="text-gray-500 text-xs flex items-center">
                              <Calendar className="w-3 h-3 mr-1" />
                              {formatDate(blog.createdAt)}
                            </div>
                          </div>
                        </div>

                        <h2 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-emerald-700 transition-colors line-clamp-2">
                          {blog.title}
                        </h2>

                        <p className="text-gray-600 leading-relaxed mb-6 line-clamp-3">
                          {blog.content.slice(0, 150)}...
                        </p>

                        {formattedTags.length > 0 && (
                          <div className="flex flex-wrap gap-2 mb-4">
                            {formattedTags.slice(0, 3).map((tag, index) => (
                              <span
                                key={index}
                                className="bg-gradient-to-r from-emerald-100 to-teal-100 text-emerald-700 px-3 py-1 rounded-full text-xs font-semibold"
                              >
                                #{tag}
                              </span>
                            ))}
                            {formattedTags.length > 3 && (
                              <span className="text-xs text-gray-500">
                                +{formattedTags.length - 3} more
                              </span>
                            )}
                          </div>
                        )}

                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4 text-sm text-gray-500">
                            <div className="flex items-center">
                              <Heart className="w-4 h-4 mr-1" />
                              {formatNumber(blog.likes || 0)}
                            </div>
                            <div className="flex items-center">
                              <MessageCircle className="w-4 h-4 mr-1" />
                              {formatNumber(blog.comments || 0)}
                            </div>
                            <div className="flex items-center">
                              <Eye className="w-4 h-4 mr-1" />
                              {formatNumber(blog.views || 0)}
                            </div>
                          </div>

                          <Link
                            href={`/blogs/${blog.slug || blog.id}`}
                            className="flex items-center text-emerald-600 font-semibold group-hover:translate-x-1 transition-transform"
                          >
                            Read More
                            <ArrowRight className="w-4 h-4 ml-1" />
                          </Link>
                        </div>
                      </div>
                    </article>
                  </Link>
                </div>
              );
            })}
          </div>
        )}

        {!isLoading && blogs.length === 0 && (
          <div className="text-center py-20">
            <div className="w-24 h-24 bg-gradient-to-r from-emerald-100 to-teal-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <BookOpen className="w-12 h-12 text-emerald-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              No stories found
            </h3>
            <p className="text-gray-600 mb-8">
              Try adjusting your search or browse all categories.
            </p>
            <button
              onClick={() => {
                setSearch("");
                setCategory("");
                setPage(1);
              }}
              className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-8 py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-300"
            >
              Show All Stories
            </button>
          </div>
        )}

        {!isLoading && totalPages > 1 && (
          <div className="flex items-center justify-center space-x-2">
            <button
              onClick={() => setPage(Math.max(1, page - 1))}
              disabled={page === 1}
              className="flex items-center px-4 py-2 bg-white/80 backdrop-blur-sm border border-gray-200 rounded-xl text-gray-600 hover:bg-emerald-50 hover:border-emerald-300 hover:text-emerald-700 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-4 h-4 mr-1" />
              Previous
            </button>

            <div className="flex space-x-1">
              {Array.from({ length: totalPages }, (_, i) => (
                <button
                  key={i}
                  onClick={() => setPage(i + 1)}
                  className={`w-12 h-12 rounded-xl font-semibold transition-all duration-300 ${
                    page === i + 1
                      ? "bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-lg"
                      : "bg-white/80 backdrop-blur-sm border border-gray-200 text-gray-600 hover:bg-emerald-50 hover:border-emerald-300 hover:text-emerald-700"
                  }`}
                >
                  {i + 1}
                </button>
              ))}
            </div>

            <button
              onClick={() => setPage(Math.min(totalPages, page + 1))}
              disabled={page === totalPages}
              className="flex items-center px-4 py-2 bg-white/80 backdrop-blur-sm border border-gray-200 rounded-xl text-gray-600 hover:bg-emerald-50 hover:border-emerald-300 hover:text-emerald-700 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next
              <ChevronRight className="w-4 h-4 ml-1" />
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
