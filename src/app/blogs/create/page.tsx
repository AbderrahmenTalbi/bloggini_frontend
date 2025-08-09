"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import {
  BookOpen,
  Sparkles,
  ArrowRight,
  Upload,
  X,
  Eye,
  Save,
  Send,
  ImageIcon,
  Tag,
  FileText,
  Layers,
  Clock,
  Check,
  CheckCircle,
  AlertCircle,
  Plus,
} from "lucide-react";
import axios from "axios";

interface PopupProps {
  show: boolean;
  type: "success" | "error";
  title: string;
  message: string;
  onClose: () => void;
}

const Popup: React.FC<PopupProps> = ({ show, type, title, message, onClose }) => {
  if (!show) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl border border-gray-100/50 p-8 max-w-md w-full transform animate-in zoom-in-95 duration-300">
        <div className="text-center">
          <div
            className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 ${
              type === "success"
                ? "bg-gradient-to-r from-emerald-100 to-teal-100"
                : "bg-gradient-to-r from-red-100 to-pink-100"
            }`}
          >
            {type === "success" ? (
              <CheckCircle className="w-8 h-8 text-emerald-600" />
            ) : (
              <AlertCircle className="w-8 h-8 text-red-600" />
            )}
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-2">{title}</h3>
          <p className="text-gray-600 mb-6">{message}</p>
          <button
            onClick={onClose}
            className={`px-8 py-3 rounded-xl font-semibold transition-all duration-300 ${
              type === "success"
                ? "bg-gradient-to-r from-emerald-600 to-teal-600 text-white hover:shadow-lg"
                : "bg-gradient-to-r from-red-600 to-pink-600 text-white hover:shadow-lg"
            }`}
          >
            {type === "success" ? "Continue" : "Try Again"}
          </button>
        </div>
      </div>
    </div>
  );
};

const LoadingOverlay: React.FC<{ show: boolean; status: string; progress?: number }> = ({
  show,
  status,
  progress = 0,
}) => {
  if (!show) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl border border-gray-100/50 p-8 max-w-sm w-full">
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-r from-emerald-100 to-teal-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-600"></div>
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">
            Creating Your Story
          </h3>
          <p className="text-gray-600 mb-4">{status}</p>
          <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
            <div
              className="bg-gradient-to-r from-emerald-600 to-teal-600 h-2 rounded-full"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <div className="text-sm text-gray-500">{progress}% complete</div>
        </div>
      </div>
    </div>
  );
};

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

export default function CreateBlogPage() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [images, setImages] = useState<FileList | null>(null);
  const [imagePreview, setImagePreview] = useState<string[]>([]);
  const [categories, setCategories] = useState(mockCategories);
  const [selectedCategoryId, setSelectedCategoryId] = useState("");
  const [tags, setTags] = useState("");
  const [tagArray, setTagArray] = useState<string[]>([]);
  const [currentTag, setCurrentTag] = useState("");
  const [status, setStatus] = useState<"draft" | "published">("published");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [loadingStatus, setLoadingStatus] = useState("");
  const [uploadProgress, setUploadProgress] = useState(0);
  const [popup, setPopup] = useState({
    show: false,
    type: "success" as "success" | "error",
    title: "",
    message: "",
  });
  const router = useRouter();

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        // In a real app, you would fetch from your API:
        // const res = await axios.get('/api/categories');
        // setCategories(res.data);
        setCategories(mockCategories);
      } catch (err) {
        console.error("Failed to fetch categories:", err);
      }
    };
    fetchCategories();
  }, []);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    // Validate file sizes
    for (let i = 0; i < files.length; i++) {
      if (files[i].size > 5 * 1024 * 1024) {
        setPopup({
          show: true,
          type: "error",
          title: "File Too Large",
          message: "Each image must be less than 5MB",
        });
        return;
      }
    }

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
  };

  const handleTagKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      addTag();
    }
  };

  const addTag = () => {
    const trimmedTag = currentTag.trim();
    if (trimmedTag && !tagArray.includes(trimmedTag)) {
      if (tagArray.length >= 10) {
        setPopup({
          show: true,
          type: "error",
          title: "Too Many Tags",
          message: "Maximum 10 tags allowed",
        });
        return;
      }
      setTagArray([...tagArray, trimmedTag]);
      setCurrentTag("");
    }
  };

  const removeTag = (indexToRemove: number) => {
    setTagArray(tagArray.filter((_, index) => index !== indexToRemove));
  };

  const removeImage = (index: number) => {
    const newPreviews = imagePreview.filter((_, i) => i !== index);
    setImagePreview(newPreviews);

    if (images) {
      const dt = new DataTransfer();
      Array.from(images).forEach((file, i) => {
        if (i !== index) dt.items.add(file);
      });
      setImages(dt.files.length > 0 ? dt.files : null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate required fields
    if (!title || !content || !selectedCategoryId) {
      setPopup({
        show: true,
        type: "error",
        title: "Missing Information",
        message: "Please fill in all required fields",
      });
      return;
    }

    setIsSubmitting(true);
    setUploadProgress(0);

    try {
      setLoadingStatus("Preparing your story...");
      setUploadProgress(10);

      const formData = new FormData();
      formData.append("title", title);
      formData.append("content", content);
      formData.append("status", status);
      formData.append("categoryId", selectedCategoryId);
      formData.append("isPublic", "true");
      formData.append("allowComments", "true");

      if (tagArray.length > 0) {
        formData.append("tags", JSON.stringify(tagArray));
      }

      if (images) {
        Array.from(images).forEach((file) => {
          formData.append("images", file);
        });
      }

      setLoadingStatus("Uploading images...");
      setUploadProgress(30);

      const token = localStorage.getItem("token");
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_BASE}/blogs`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          onUploadProgress: (progressEvent) => {
            const percentCompleted = Math.round(
              (progressEvent.loaded * 100) / (progressEvent.total || 1)
            );
            setUploadProgress(30 + Math.floor(percentCompleted * 0.7));
          },
        }
      );

      setUploadProgress(100);
      setLoadingStatus("Finalizing your story...");
      await new Promise((resolve) => setTimeout(resolve, 500));

      setPopup({
        show: true,
        type: "success",
        title: "Story Created Successfully! 🎉",
        message: `Your ${
          status === "published"
            ? "story has been published"
            : "draft has been saved"
        } and is ready to inspire readers around the world.`,
      });

      // Reset form
      setTitle("");
      setContent("");
      setImages(null);
      setImagePreview([]);
      setSelectedCategoryId("");
      setTagArray([]);
      setCurrentTag("");
      
    } catch (err: any) {
      console.error("Error creating blog:", err);
      setPopup({
        show: true,
        type: "error",
        title: "Oops! Something went wrong",
        message:
          err.response?.data?.message ||
          "Failed to create your story. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
      setLoadingStatus("");
      setUploadProgress(0);
    }
  };

  const handlePopupClose = () => {
    setPopup({ ...popup, show: false });
    if (popup.type === "success") {
      router.push("/blogs");
    }
  };

  const estimatedReadTime = Math.max(1, Math.ceil(content.split(" ").length / 200));

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-emerald-50 relative overflow-hidden">
      <LoadingOverlay show={isSubmitting} status={loadingStatus} progress={uploadProgress} />
      <Popup show={popup.show} type={popup.type} title={popup.title} message={popup.message} onClose={handlePopupClose} />

      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-96 h-96 bg-gradient-to-r from-emerald-400/10 to-teal-400/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-gradient-to-r from-purple-400/10 to-pink-400/10 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-4xl mx-auto py-16 px-6 relative z-10">
        <div className="text-center mb-12">
          <div className="inline-flex items-center bg-gradient-to-r from-emerald-100 to-teal-100 border border-emerald-200/50 text-emerald-800 px-6 py-3 rounded-full text-sm font-semibold mb-8">
            <Sparkles className="w-4 h-4 mr-2" />
            Share Your Story with the World
          </div>

          <h1 className="text-5xl md:text-6xl font-black text-gray-900 mb-6 leading-tight">
            Create Your
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600">
              Masterpiece
            </span>
          </h1>

          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed font-light">
            Every great story starts with a single word. What's yours going to be?
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-xl border border-gray-100/50 p-8">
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
                    maxLength={100}
                    required
                  />
                  <div className="mt-2 text-sm text-gray-500">
                    {title.length}/100 characters
                  </div>
                </div>

                <div className="mb-8">
                  <label className="flex items-center text-lg font-semibold text-gray-900 mb-4">
                    <BookOpen className="w-5 h-5 mr-2 text-emerald-600" />
                    Your Story
                  </label>
                  <textarea
                    className="w-full bg-gray-50/50 border border-gray-200 rounded-2xl px-6 py-4 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-300 hover:border-emerald-300 text-lg resize-none"
                    placeholder="Start writing your amazing story here..."
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    rows={12}
                    required
                  />
                  <div className="mt-2 flex justify-between text-sm text-gray-500">
                    <span>{content.split(" ").length} words</span>
                    <span className="flex items-center">
                      <Clock className="w-3 h-3 mr-1" />~{estimatedReadTime}m read
                    </span>
                  </div>
                </div>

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

                <div className="mb-8">
                  <label className="flex items-center text-lg font-semibold text-gray-900 mb-4">
                    <Tag className="w-5 h-5 mr-2 text-emerald-600" />
                    Tags ({tagArray.length}/10)
                  </label>

                  <div className="flex gap-2 mb-4">
                    <input
                      type="text"
                      className="flex-1 bg-gray-50/50 border border-gray-200 rounded-2xl px-6 py-3 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-300 hover:border-emerald-300"
                      placeholder="Add a tag and press Enter..."
                      value={currentTag}
                      onChange={(e) => setCurrentTag(e.target.value)}
                      onKeyPress={handleTagKeyPress}
                      disabled={tagArray.length >= 10}
                    />
                    <button
                      type="button"
                      onClick={addTag}
                      disabled={!currentTag.trim() || tagArray.length >= 10}
                      className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-6 py-3 rounded-2xl font-semibold hover:shadow-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>

                  {tagArray.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {tagArray.map((tag, index) => (
                        <span
                          key={index}
                          className="group bg-gradient-to-r from-emerald-100 to-teal-100 text-emerald-700 px-4 py-2 rounded-full text-sm font-semibold border border-emerald-200/50 flex items-center"
                        >
                          #{tag}
                          <button
                            type="button"
                            onClick={() => removeTag(index)}
                            className="ml-2 w-4 h-4 bg-emerald-200 hover:bg-red-200 text-emerald-700 hover:text-red-700 rounded-full flex items-center justify-center transition-colors opacity-0 group-hover:opacity-100"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="mt-2 text-sm text-gray-500">
                    Press Enter or comma to add tags. Maximum 10 tags allowed.
                  </div>
                </div>

                <div className="mb-8">
                  <label className="flex items-center text-lg font-semibold text-gray-900 mb-4">
                    <ImageIcon className="w-5 h-5 mr-2 text-emerald-600" />
                    Images ({imagePreview.length}/5)
                  </label>

                  <div className="border-2 border-dashed border-gray-300 rounded-2xl p-8 text-center hover:border-emerald-400 transition-colors">
                    <input
                      type="file"
                      multiple
                      accept="image/*"
                      onChange={handleImageChange}
                      className="hidden"
                      id="image-upload"
                      disabled={imagePreview.length >= 5}
                    />
                    <label htmlFor="image-upload" className="cursor-pointer">
                      <div className="w-16 h-16 bg-gradient-to-r from-emerald-100 to-teal-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                        <Upload className="w-8 h-8 text-emerald-600" />
                      </div>
                      <div className="text-lg font-semibold text-gray-900 mb-2">
                        Upload Images
                      </div>
                      <div className="text-gray-500">
                        Drag and drop or click to browse
                      </div>
                      <div className="text-sm text-gray-400 mt-2">
                        PNG, JPG, GIF up to 5MB each
                      </div>
                    </label>
                  </div>

                  {imagePreview.length > 0 && (
                    <div className="mt-6 grid grid-cols-2 md:grid-cols-3 gap-4">
                      {imagePreview.map((preview, index) => (
                        <div key={index} className="relative group">
                          <Image
                            src={preview}
                            alt={`Preview ${index + 1}`}
                            width={200}
                            height={150}
                            className="w-full h-32 object-cover rounded-xl"
                          />
                          <button
                            type="button"
                            onClick={() => removeImage(index)}
                            className="absolute top-2 right-2 w-8 h-8 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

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
                        onChange={(e) => setStatus(e.target.value as "draft" | "published")}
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
                        Publish immediately
                      </span>
                    </label>
                    <label className="flex items-center cursor-pointer">
                      <input
                        type="radio"
                        name="status"
                        value="draft"
                        checked={status === "draft"}
                        onChange={(e) => setStatus(e.target.value as "draft" | "published")}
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

              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  type="button"
                  onClick={() => setShowPreview(!showPreview)}
                  className="flex-1 bg-white/80 backdrop-blur-sm border-2 border-gray-200 text-gray-700 py-4 rounded-2xl text-lg font-bold hover:bg-gray-50 hover:border-emerald-300 transition-all duration-300 flex items-center justify-center cursor-pointer"
                >
                  <Eye className="mr-3 h-5 w-5" />
                  {showPreview ? "Hide Preview" : "Preview Story"}
                </button>

                <button
                  type="submit"
                  disabled={isSubmitting || !title || !content || !selectedCategoryId}
                  className="flex-1 group relative bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 text-white py-4 rounded-2xl text-lg font-bold hover:shadow-2xl hover:shadow-emerald-500/25 transition-all duration-500 transform hover:-translate-y-1 overflow-hidden disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-emerald-700 via-teal-700 to-cyan-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <span className="relative flex items-center justify-center cursor-pointer">
                    {status === "published" ? (
                      <>
                        <Send className="mr-3 h-5 w-5 group-hover:rotate-12 transition-transform" />
                        Publish Story
                        <ArrowRight className="ml-3 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                      </>
                    ) : (
                      <>
                        <Save className="mr-3 h-5 w-5" />
                        Save Draft
                      </>
                    )}
                  </span>
                </button>
              </div>
            </form>
          </div>

          <div className="space-y-6">
            <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-xl border border-gray-100/50 p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                <Sparkles className="w-5 h-5 mr-2 text-emerald-600" />
                Writing Tips
              </h3>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-start">
                  <Check className="w-4 h-4 text-emerald-500 mr-2 mt-0.5 flex-shrink-0" />
                  Start with a compelling hook to grab attention
                </li>
                <li className="flex items-start">
                  <Check className="w-4 h-4 text-emerald-500 mr-2 mt-0.5 flex-shrink-0" />
                  Use clear, concise language and short paragraphs
                </li>
                <li className="flex items-start">
                  <Check className="w-4 h-4 text-emerald-500 mr-2 mt-0.5 flex-shrink-0" />
                  Include personal experiences and examples
                </li>
                <li className="flex items-start">
                  <Check className="w-4 h-4 text-emerald-500 mr-2 mt-0.5 flex-shrink-0" />
                  End with a call-to-action or thought-provoking question
                </li>
              </ul>
            </div>

            <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-xl border border-gray-100/50 p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Story Stats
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
                  <span className="text-gray-600">Images:</span>
                  <span className="font-semibold text-gray-900">
                    {imagePreview.length}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Tags:</span>
                  <span className="font-semibold text-gray-900">
                    {tagArray.length}
                  </span>
                </div>
              </div>
            </div>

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
                      {categories.find((c) => c.id.toString() === selectedCategoryId)?.name}
                    </span>
                  )}
                  {tagArray.length > 0 && (
                    <div className="flex flex-wrap gap-1">
                      {tagArray.slice(0, 3).map((tag, index) => (
                        <span
                          key={index}
                          className="bg-gradient-to-r from-emerald-100 to-teal-100 text-emerald-700 px-2 py-1 rounded-full text-xs font-semibold"
                        >
                          #{tag}
                        </span>
                      ))}
                      {tagArray.length > 3 && (
                        <span className="text-xs text-gray-500">
                          +{tagArray.length - 3} more
                        </span>
                      )}
                    </div>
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