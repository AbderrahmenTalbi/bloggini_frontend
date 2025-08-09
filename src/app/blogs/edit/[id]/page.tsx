"use client";

import type React from "react";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import {
  BookOpen,
  Sparkles,
  ArrowRight,
  Upload,
  X,
  Eye,
  Save,
  ImageIcon,
  Tag,
  FileText,
  Layers,
  Clock,
  Check,
  Edit3,
  ArrowLeft,
  Trash2,
} from "lucide-react";

// Mock categories for demonstration
const mockCategories = [
  { id: 1, name: "Writing" },
  { id: 2, name: "Productivity" },
  { id: 3, name: "Community" },
  { id: 4, name: "Technology" },
  { id: 5, name: "Business" },
  { id: 6, name: "Lifestyle" },
  { id: 7, name: "Travel" },
  { id: 8, name: "Food" },
];

// Mock blog data for demonstration
const mockBlog = {
  id: 1,
  title: "The Art of Storytelling in the Digital Age",
  content: `In an era where attention spans are measured in seconds and content floods our screens every moment, the ancient art of storytelling has never been more crucial—or more challenging. How do we capture hearts and minds in a world of infinite scroll?

Storytelling has evolved from cave paintings to campfire tales, from printed books to silver screens, and now to the palm-sized devices we carry everywhere. Each medium has shaped how we tell stories, and digital platforms are no exception.

Today's storytellers must master not just the craft of narrative, but also the nuances of digital engagement. We're not just writers; we're curators of experience, architects of attention, and builders of community.`,
  images: [
    "/placeholder.svg?height=300&width=400",
    "/placeholder.svg?height=300&width=400",
  ],
  category: { id: 1, name: "Writing" },
  tags: [
    { name: "storytelling" },
    { name: "digital-writing" },
    { name: "content-creation" },
  ],
  status: "published",
};

export default function EditBlogPage() {
  const { id } = useParams();
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [images, setImages] = useState<FileList | null>(null);
  const [imagePreview, setImagePreview] = useState<string[]>([]);
  const [existingImages, setExistingImages] = useState<string[]>([]);
  const [categories, setCategories] = useState<any[]>(mockCategories);
  const [selectedCategoryId, setSelectedCategoryId] = useState("");
  const [tags, setTags] = useState("");
  const [tagArray, setTagArray] = useState<string[]>([]);
  const [status, setStatus] = useState<"draft" | "published">("published");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [showPreview, setShowPreview] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      try {
        // Simulate API call with mock data
        await new Promise((resolve) => setTimeout(resolve, 1000));

        const blog = mockBlog;
        setTitle(blog.title);
        setContent(blog.content);
        setTags(blog.tags?.map((t: any) => t.name).join(",") || "");
        setSelectedCategoryId(blog.category?.id?.toString() || "");
        setExistingImages(blog.images || []);
        setStatus(blog.status);
        setCategories(mockCategories);

        // Set initial tag array
        const initialTags = blog.tags?.map((t: any) => t.name) || [];
        setTagArray(initialTags);
      } catch (err) {
        console.error("Failed to fetch blog", err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, [id]);

  // Handle image upload and preview
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      setImages(files);
      const previews: string[] = [];
      Array.from(files).forEach((file) => {
        const reader = new FileReader();
        reader.onload = (e) => {
          if (e.target?.result) {
            previews.push(e.target.result as string);
            if (previews.length === files.length) {
              setImagePreview(previews);
            }
          }
        };
        reader.readAsDataURL(file);
      });
    }
  };

  // Handle tag input
  const handleTagsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setTags(value);
    const tagsArray = value
      .split(",")
      .map((tag) => tag.trim())
      .filter((tag) => tag.length > 0);
    setTagArray(tagsArray);
  };

  // Remove existing image
  const removeExistingImage = (index: number) => {
    const newImages = existingImages.filter((_, i) => i !== index);
    setExistingImages(newImages);
  };

  // Remove new image preview
  const removeNewImage = (index: number) => {
    const newPreviews = imagePreview.filter((_, i) => i !== index);
    setImagePreview(newPreviews);

    if (images) {
      const dt = new DataTransfer();
      Array.from(images).forEach((file, i) => {
        if (i !== index) dt.items.add(file);
      });
      setImages(dt.files);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000));

      const form = new FormData();
      form.append("title", title);
      form.append("content", content);
      form.append("categoryId", selectedCategoryId);
      form.append("tags", tags);
      form.append("status", status);

      if (images) {
        Array.from(images).forEach((img) => form.append("images", img));
      }

      // In real implementation, uncomment this:
      // const token = localStorage.getItem("token")
      // await axios.put(`${process.env.NEXT_PUBLIC_API_BASE}/blogs/${id}`, form, {
      //   headers: {
      //     Authorization: `Bearer ${token}`,
      //     "Content-Type": "multipart/form-data",
      //   },
      // })

      router.push(`/blogs/${id}`);
    } catch (err: any) {
      alert(
        "Failed to update blog: " + (err.response?.data?.message || err.message)
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const estimatedReadTime = Math.max(
    1,
    Math.ceil(content.split(" ").length / 200)
  );

  if (isLoading) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-emerald-50 flex items-center justify-center">
        <div className="flex items-center space-x-3">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-600"></div>
          <span className="text-lg text-gray-600">Loading your story...</span>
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

      <div className="max-w-4xl mx-auto py-16 px-6 relative z-10">
        {/* Back Button */}
        <div className="mb-8">
          <button
            onClick={() => router.back()}
            className="flex items-center text-gray-600 hover:text-emerald-600 transition-colors font-medium"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to story
          </button>
        </div>

        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center bg-gradient-to-r from-emerald-100 to-teal-100 border border-emerald-200/50 text-emerald-800 px-6 py-3 rounded-full text-sm font-semibold mb-8">
            <Edit3 className="w-4 h-4 mr-2" />
            Polish Your Masterpiece
          </div>

          <h1 className="text-5xl md:text-6xl font-black text-gray-900 mb-6 leading-tight">
            Edit Your
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600">
              Story
            </span>
          </h1>

          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed font-light">
            Every great story deserves to be refined. Make your words shine even
            brighter.
          </p>
        </div>

        {/* Main Form */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Form Section */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-xl border border-gray-100/50 p-8">
                {/* Title */}
                <div className="mb-8">
                  <label className="flex items-center text-lg font-semibold text-gray-900 mb-4">
                    <FileText className="w-5 h-5 mr-2 text-emerald-600" />
                    Story Title
                  </label>
                  <input
                    type="text"
                    className="w-full bg-gray-50/50 border border-gray-200 rounded-2xl px-6 py-4 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-300 hover:border-emerald-300 text-lg"
                    placeholder="Give your story an amazing title..."
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                  />
                  <div className="mt-2 text-sm text-gray-500">
                    {title.length}/100 characters
                  </div>
                </div>

                {/* Content */}
                <div className="mb-8">
                  <label className="flex items-center text-lg font-semibold text-gray-900 mb-4">
                    <BookOpen className="w-5 h-5 mr-2 text-emerald-600" />
                    Your Story
                  </label>
                  <textarea
                    className="w-full bg-gray-50/50 border border-gray-200 rounded-2xl px-6 py-4 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-300 hover:border-emerald-300 text-lg resize-none"
                    placeholder="Continue crafting your amazing story..."
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    rows={12}
                    required
                  />
                  <div className="mt-2 flex justify-between text-sm text-gray-500">
                    <span>{content.split(" ").length} words</span>
                    <span className="flex items-center">
                      <Clock className="w-3 h-3 mr-1" />~{estimatedReadTime}m
                      read
                    </span>
                  </div>
                </div>

                {/* Category */}
                <div className="mb-8">
                  <label className="flex items-center text-lg font-semibold text-gray-900 mb-4">
                    <Layers className="w-5 h-5 mr-2 text-emerald-600" />
                    Category
                  </label>
                  <select
                    value={selectedCategoryId}
                    onChange={(e) => setSelectedCategoryId(e.target.value)}
                    className="w-full bg-gray-50/50 border border-gray-200 rounded-2xl px-6 py-4 text-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-300 hover:border-emerald-300 text-lg appearance-none cursor-pointer"
                    required
                  >
                    <option value="">Choose a category for your story</option>
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Tags */}
                <div className="mb-8">
                  <label className="flex items-center text-lg font-semibold text-gray-900 mb-4">
                    <Tag className="w-5 h-5 mr-2 text-emerald-600" />
                    Tags
                  </label>
                  <input
                    type="text"
                    className="w-full bg-gray-50/50 border border-gray-200 rounded-2xl px-6 py-4 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-300 hover:border-emerald-300 text-lg"
                    placeholder="storytelling, inspiration, creativity (comma separated)"
                    value={tags}
                    onChange={handleTagsChange}
                  />
                  {tagArray.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {tagArray.map((tag, index) => (
                        <span
                          key={index}
                          className="bg-gradient-to-r from-emerald-100 to-teal-100 text-emerald-700 px-3 py-1 rounded-full text-sm font-semibold border border-emerald-200/50"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Current Images */}
                {existingImages.length > 0 && (
                  <div className="mb-8">
                    <label className="flex items-center text-lg font-semibold text-gray-900 mb-4">
                      <ImageIcon className="w-5 h-5 mr-2 text-emerald-600" />
                      Current Images
                    </label>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {existingImages.map((url, index) => (
                        <div key={index} className="relative group">
                          <Image
                            src={url || "/placeholder.svg"}
                            alt={`Current image ${index + 1}`}
                            width={200}
                            height={150}
                            className="w-full h-32 object-cover rounded-xl"
                          />
                          <button
                            type="button"
                            onClick={() => removeExistingImage(index)}
                            className="absolute top-2 right-2 w-8 h-8 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* New Images */}
                <div className="mb-8">
                  <label className="flex items-center text-lg font-semibold text-gray-900 mb-4">
                    <Upload className="w-5 h-5 mr-2 text-emerald-600" />
                    Add New Images
                  </label>

                  {/* Upload Area */}
                  <div className="border-2 border-dashed border-gray-300 rounded-2xl p-8 text-center hover:border-emerald-400 transition-colors">
                    <input
                      type="file"
                      multiple
                      accept="image/*"
                      onChange={handleImageChange}
                      className="hidden"
                      id="image-upload"
                    />
                    <label htmlFor="image-upload" className="cursor-pointer">
                      <div className="w-16 h-16 bg-gradient-to-r from-emerald-100 to-teal-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                        <Upload className="w-8 h-8 text-emerald-600" />
                      </div>
                      <div className="text-lg font-semibold text-gray-900 mb-2">
                        Upload New Images
                      </div>
                      <div className="text-gray-500">
                        Drag and drop or click to browse
                      </div>
                      <div className="text-sm text-gray-400 mt-2">
                        PNG, JPG, GIF up to 10MB each
                      </div>
                    </label>
                  </div>

                  {/* New Image Previews */}
                  {imagePreview.length > 0 && (
                    <div className="mt-6 grid grid-cols-2 md:grid-cols-3 gap-4">
                      {imagePreview.map((preview, index) => (
                        <div key={index} className="relative group">
                          <Image
                            src={preview || "/placeholder.svg"}
                            alt={`New preview ${index + 1}`}
                            width={200}
                            height={150}
                            className="w-full h-32 object-cover rounded-xl"
                          />
                          <button
                            type="button"
                            onClick={() => removeNewImage(index)}
                            className="absolute top-2 right-2 w-8 h-8 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Status */}
                <div>
                  <label className="flex items-center text-lg font-semibold text-gray-900 mb-4">
                    <Eye className="w-5 h-5 mr-2 text-emerald-600" />
                    Publish Status
                  </label>
                  <div className="flex space-x-4">
                    <label className="flex items-center cursor-pointer">
                      <input
                        type="radio"
                        name="status"
                        value="published"
                        checked={status === "published"}
                        onChange={(e) =>
                          setStatus(e.target.value as "draft" | "published")
                        }
                        className="sr-only"
                      />
                      <div
                        className={`w-6 h-6 rounded-full border-2 mr-3 flex items-center justify-center transition-all duration-300 ${
                          status === "published"
                            ? "border-emerald-500 bg-emerald-500"
                            : "border-gray-300 hover:border-emerald-400"
                        }`}
                      >
                        {status === "published" && (
                          <div className="w-2 h-2 bg-white rounded-full"></div>
                        )}
                      </div>
                      <span className="text-gray-700 font-medium">
                        Keep published
                      </span>
                    </label>
                    <label className="flex items-center cursor-pointer">
                      <input
                        type="radio"
                        name="status"
                        value="draft"
                        checked={status === "draft"}
                        onChange={(e) =>
                          setStatus(e.target.value as "draft" | "published")
                        }
                        className="sr-only"
                      />
                      <div
                        className={`w-6 h-6 rounded-full border-2 mr-3 flex items-center justify-center transition-all duration-300 ${
                          status === "draft"
                            ? "border-emerald-500 bg-emerald-500"
                            : "border-gray-300 hover:border-emerald-400"
                        }`}
                      >
                        {status === "draft" && (
                          <div className="w-2 h-2 bg-white rounded-full"></div>
                        )}
                      </div>
                      <span className="text-gray-700 font-medium">
                        Save as draft
                      </span>
                    </label>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  type="button"
                  onClick={() => setShowPreview(!showPreview)}
                  className="flex-1 bg-white/80 backdrop-blur-sm border-2 border-gray-200 text-gray-700 py-4 rounded-2xl text-lg font-bold hover:bg-gray-50 hover:border-emerald-300 transition-all duration-300 flex items-center justify-center"
                >
                  <Eye className="mr-3 h-5 w-5" />
                  {showPreview ? "Hide Preview" : "Preview Changes"}
                </button>

                <button
                  type="submit"
                  disabled={
                    isSubmitting || !title || !content || !selectedCategoryId
                  }
                  className="flex-1 group relative bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 text-white py-4 rounded-2xl text-lg font-bold hover:shadow-2xl hover:shadow-emerald-500/25 transition-all duration-500 transform hover:-translate-y-1 overflow-hidden disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-emerald-700 via-teal-700 to-cyan-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <span className="relative flex items-center justify-center">
                    {isSubmitting ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
                        Updating Story...
                      </>
                    ) : (
                      <>
                        <Save className="mr-3 h-5 w-5 group-hover:scale-110 transition-transform" />
                        Update Story
                        <ArrowRight className="ml-3 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                      </>
                    )}
                  </span>
                </button>
              </div>
            </form>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Editing Tips */}
            <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-xl border border-gray-100/50 p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                <Sparkles className="w-5 h-5 mr-2 text-emerald-600" />
                Editing Tips
              </h3>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-start">
                  <Check className="w-4 h-4 text-emerald-500 mr-2 mt-0.5 flex-shrink-0" />
                  Read your story aloud to catch awkward phrasing
                </li>
                <li className="flex items-start">
                  <Check className="w-4 h-4 text-emerald-500 mr-2 mt-0.5 flex-shrink-0" />
                  Check for consistency in tone and voice
                </li>
                <li className="flex items-start">
                  <Check className="w-4 h-4 text-emerald-500 mr-2 mt-0.5 flex-shrink-0" />
                  Remove unnecessary words and tighten sentences
                </li>
                <li className="flex items-start">
                  <Check className="w-4 h-4 text-emerald-500 mr-2 mt-0.5 flex-shrink-0" />
                  Ensure your conclusion ties back to the opening
                </li>
              </ul>
            </div>

            {/* Story Stats */}
            <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-xl border border-gray-100/50 p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Updated Stats
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Words:</span>
                  <span className="font-semibold text-gray-900">
                    {content.split(" ").length}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Characters:</span>
                  <span className="font-semibold text-gray-900">
                    {content.length}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Read time:</span>
                  <span className="font-semibold text-gray-900">
                    ~{estimatedReadTime}m
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Total images:</span>
                  <span className="font-semibold text-gray-900">
                    {existingImages.length + imagePreview.length}
                  </span>
                </div>
              </div>
            </div>

            {/* Preview Toggle */}
            {showPreview && (
              <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-xl border border-gray-100/50 p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  Preview
                </h3>
                <div className="space-y-4">
                  {title && (
                    <h4 className="text-lg font-bold text-gray-900 line-clamp-2">
                      {title}
                    </h4>
                  )}
                  {content && (
                    <p className="text-gray-600 text-sm line-clamp-4">
                      {content.slice(0, 200)}...
                    </p>
                  )}
                  {selectedCategoryId && (
                    <span className="inline-block bg-gradient-to-r from-emerald-100 to-teal-100 text-emerald-700 px-3 py-1 rounded-full text-xs font-semibold">
                      {
                        categories.find(
                          (c) => c.id.toString() === selectedCategoryId
                        )?.name
                      }
                    </span>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
