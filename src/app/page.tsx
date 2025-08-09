import Image from "next/image";
import Link from "next/link";
import {
  BookOpen,
  Users,
  MessageCircle,
  Bell,
  Shield,
  Edit3,
  Bookmark,
  Star,
  ArrowRight,
  Sparkles,
  Heart,
  Zap,
} from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-gray-800 overflow-x-hidden">
      {/* Header */}
      <header className="fixed top-0 w-full bg-white/80 backdrop-blur-xl border-b border-gray-100/50 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg">
                  <BookOpen className="h-5 w-5 text-white" />
                </div>
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-gradient-to-r from-pink-500 to-rose-500 rounded-full flex items-center justify-center">
                  <Sparkles className="h-2 w-2 text-white" />
                </div>
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                Bloggini
              </h1>
            </div>

            <nav className="hidden md:flex items-center space-x-8">
              <Link
                href="#features"
                className="text-gray-600 hover:text-emerald-600 transition-all duration-300 font-medium"
              >
                Features
              </Link>
              <Link
                href="#testimonials"
                className="text-gray-600 hover:text-emerald-600 transition-all duration-300 font-medium"
              >
                Stories
              </Link>
              <Link
                href="#cta"
                className="text-gray-600 hover:text-emerald-600 transition-all duration-300 font-medium"
              >
                Community
              </Link>
            </nav>

            <div className="flex items-center space-x-4">
              <Link
                href="/auth/login"
                className="text-gray-600 hover:text-emerald-600 transition-all duration-300 font-medium"
              >
                Sign In
              </Link>
              <Link
                href="/auth/register"
                className="group bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-6 py-2.5 rounded-xl font-medium hover:shadow-lg hover:shadow-emerald-500/25 transition-all duration-300 transform hover:-translate-y-0.5"
              >
                <span className="flex items-center">
                  Start Free
                  <ArrowRight className="ml-1 h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-white to-emerald-50 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-96 h-96 bg-gradient-to-r from-emerald-400/20 to-teal-400/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-80 h-80 bg-gradient-to-r from-purple-400/20 to-pink-400/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-gradient-to-r from-emerald-100/10 to-teal-100/10 rounded-full blur-3xl"></div>

          {/* Floating Elements */}
          <div className="absolute top-32 right-1/4 w-4 h-4 bg-emerald-400 rounded-full opacity-60 animate-bounce delay-300"></div>
          <div className="absolute bottom-32 left-1/4 w-3 h-3 bg-teal-400 rounded-full opacity-60 animate-bounce delay-700"></div>
          <div className="absolute top-1/2 right-20 w-2 h-2 bg-purple-400 rounded-full opacity-60 animate-bounce delay-1000"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 py-32 relative z-10">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="text-left space-y-10">
              {/* Badge */}
              <div className="inline-flex items-center bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200/50 text-emerald-800 px-6 py-3 rounded-full text-sm font-semibold shadow-sm backdrop-blur-sm">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-3 animate-pulse"></div>
                Free Forever • No Limits • No Ads • No BS
              </div>

              {/* Main Headline */}
              <div className="space-y-6">
                <h1 className="text-7xl md:text-8xl font-black leading-none">
                  <span className="block text-gray-900">Write</span>
                  <span className="block text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 animate-gradient">
                    Stories
                  </span>
                  <span className="block text-gray-900">That</span>
                  <span className="block text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-pink-600 to-rose-600">
                    Matter
                  </span>
                </h1>

                <p className="text-2xl md:text-3xl text-gray-600 leading-relaxed max-w-2xl font-light">
                  The most beautiful writing platform on the internet. Where
                  your thoughts become{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-600 font-semibold">
                    unforgettable stories
                  </span>
                  .
                </p>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-6">
                <Link
                  href="/auth/register"
                  className="group relative bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 text-white px-10 py-5 rounded-2xl text-xl font-bold hover:shadow-2xl hover:shadow-emerald-500/30 transition-all duration-500 transform hover:-translate-y-2 overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-emerald-700 via-teal-700 to-cyan-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <span className="relative flex items-center justify-center">
                    <Sparkles className="mr-3 h-6 w-6 group-hover:rotate-12 transition-transform" />
                    Start Your Journey
                    <ArrowRight className="ml-3 h-6 w-6 group-hover:translate-x-2 transition-transform" />
                  </span>
                </Link>

                <Link
                  href="/blogs"
                  className="group bg-white/90 backdrop-blur-sm text-gray-700 border-2 border-gray-200/50 px-10 py-5 rounded-2xl text-xl font-bold hover:bg-white hover:shadow-2xl hover:border-emerald-300 transition-all duration-300 transform hover:-translate-y-1"
                >
                  <span className="flex items-center justify-center">
                    <BookOpen className="mr-3 h-6 w-6 group-hover:scale-110 transition-transform" />
                    Explore Magic
                  </span>
                </Link>
              </div>

              {/* Trust Indicators */}
              <div className="flex flex-wrap items-center gap-8 text-sm text-gray-500">
                <div className="flex items-center">
                  <Heart className="w-4 h-4 text-red-500 mr-2" />
                  Loved by creators
                </div>
                <div className="flex items-center">
                  <Zap className="w-4 h-4 text-yellow-500 mr-2" />
                  Lightning fast
                </div>
                <div className="flex items-center">
                  <Shield className="w-4 h-4 text-green-500 mr-2" />
                  Privacy first
                </div>
              </div>
            </div>

            {/* Hero Visual */}
            <div className="relative">
              <div className="relative z-10">
                {/* Main Card */}
                <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-gray-100/50 transform rotate-2 hover:rotate-0 transition-all duration-700 hover:scale-105">
                  <div className="space-y-6">
                    {/* Header */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-2xl flex items-center justify-center shadow-lg">
                          <Edit3 className="h-6 w-6 text-white" />
                        </div>
                        <div>
                          <div className="font-bold text-gray-900 text-lg">
                            Beautiful Editor
                          </div>
                          <div className="text-sm text-gray-500">
                            Write without limits
                          </div>
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                        <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                        <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                      </div>
                    </div>

                    {/* Content Preview */}
                    <div className="space-y-4">
                      <div className="h-6 bg-gradient-to-r from-gray-200 to-gray-100 rounded-lg animate-pulse"></div>
                      <div className="h-6 bg-gradient-to-r from-gray-200 to-gray-100 rounded-lg w-4/5 animate-pulse delay-100"></div>
                      <div className="h-6 bg-gradient-to-r from-emerald-200 to-teal-200 rounded-lg w-3/5 animate-pulse delay-200"></div>

                      {/* Image Placeholder */}
                      <div className="h-32 bg-gradient-to-br from-purple-100 to-pink-100 rounded-xl flex items-center justify-center">
                        <div className="text-purple-400 text-sm font-medium">
                          Your amazing image here
                        </div>
                      </div>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2">
                      <div className="px-4 py-2 bg-gradient-to-r from-emerald-100 to-teal-100 text-emerald-700 rounded-full text-sm font-semibold">
                        #inspiration
                      </div>
                      <div className="px-4 py-2 bg-gradient-to-r from-purple-100 to-pink-100 text-purple-700 rounded-full text-sm font-semibold">
                        #creativity
                      </div>
                      <div className="px-4 py-2 bg-gradient-to-r from-orange-100 to-red-100 text-orange-700 rounded-full text-sm font-semibold">
                        #storytelling
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full"></div>
                        <div className="text-sm font-medium text-gray-700">
                          Your story awaits
                        </div>
                      </div>
                      <div className="flex space-x-3">
                        <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center hover:bg-emerald-50 transition-colors cursor-pointer">
                          <MessageCircle className="h-5 w-5 text-gray-400 hover:text-emerald-500 transition-colors" />
                        </div>
                        <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center hover:bg-purple-50 transition-colors cursor-pointer">
                          <Bookmark className="h-5 w-5 text-gray-400 hover:text-purple-500 transition-colors" />
                        </div>
                        <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center hover:bg-pink-50 transition-colors cursor-pointer">
                          <Heart className="h-5 w-5 text-gray-400 hover:text-pink-500 transition-colors" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating Cards */}
                <div className="absolute -top-6 -right-6 bg-white/95 backdrop-blur-xl rounded-2xl shadow-xl p-4 border border-gray-100/50 transform rotate-12 hover:rotate-6 transition-transform duration-500">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                      <Users className="h-4 w-4 text-white" />
                    </div>
                    <div className="text-sm font-semibold text-gray-700">
                      Growing Community
                    </div>
                  </div>
                </div>

                <div className="absolute -bottom-6 -left-6 bg-white/95 backdrop-blur-xl rounded-2xl shadow-xl p-4 border border-gray-100/50 transform -rotate-12 hover:-rotate-6 transition-transform duration-500">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-lg flex items-center justify-center">
                      <Sparkles className="h-4 w-4 text-white" />
                    </div>
                    <div className="text-sm font-semibold text-gray-700">
                      AI-Powered
                    </div>
                  </div>
                </div>
              </div>

              {/* Background Decorations */}
              <div className="absolute -top-12 -right-12 w-40 h-40 bg-gradient-to-r from-purple-400/20 to-pink-400/20 rounded-full blur-2xl"></div>
              <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-gradient-to-r from-emerald-400/20 to-teal-400/20 rounded-full blur-2xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section
        id="features"
        className="py-32 px-6 bg-gradient-to-b from-white via-gray-50/50 to-white relative overflow-hidden"
      >
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 left-20 w-64 h-64 bg-emerald-500 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-80 h-80 bg-purple-500 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          {/* Section Header */}
          <div className="text-center mb-24">
            <div className="inline-flex items-center bg-gradient-to-r from-emerald-100 to-teal-100 border border-emerald-200/50 text-emerald-800 px-6 py-3 rounded-full text-sm font-semibold mb-8">
              <Sparkles className="w-4 h-4 mr-2" />
              Crafted for creators, built for everyone
            </div>

            <h2 className="text-6xl md:text-7xl font-black text-gray-900 mb-8 leading-tight">
              Everything You
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600">
                Dream Of
              </span>
            </h2>

            <p className="text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed font-light">
              Every pixel, every interaction, every feature designed to make
              your writing experience{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600 font-semibold">
                absolutely magical
              </span>
              .
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid lg:grid-cols-3 gap-8">
            {[
              {
                icon: Edit3,
                title: "Distraction-Free Writing",
                desc: "A zen-like editor that disappears, leaving only you and your thoughts. Rich formatting, smart auto-save, and beautiful typography that makes every word shine.",
                gradient: "from-emerald-500 via-teal-500 to-cyan-500",
                bgGradient: "from-emerald-50 to-teal-50",
                borderGradient: "from-emerald-200 to-teal-200",
              },
              {
                icon: Users,
                title: "Authentic Connections",
                desc: "Build genuine relationships with readers who truly appreciate your voice. Smart following system and personalized feeds that bring the right people together.",
                gradient: "from-purple-500 via-violet-500 to-indigo-500",
                bgGradient: "from-purple-50 to-violet-50",
                borderGradient: "from-purple-200 to-violet-200",
              },
              {
                icon: MessageCircle,
                title: "Meaningful Conversations",
                desc: "Transform comments into rich discussions. Threaded conversations, real-time interactions, and community-driven moderation create spaces for deep connection.",
                gradient: "from-orange-500 via-red-500 to-pink-500",
                bgGradient: "from-orange-50 to-red-50",
                borderGradient: "from-orange-200 to-red-200",
              },
              {
                icon: Bookmark,
                title: "Intelligent Organization",
                desc: "Never lose a great story again. Smart collections, AI-powered recommendations, and intuitive search that understands what you're looking for.",
                gradient: "from-blue-500 via-cyan-500 to-teal-500",
                bgGradient: "from-blue-50 to-cyan-50",
                borderGradient: "from-blue-200 to-cyan-200",
              },
              {
                icon: Shield,
                title: "Safe Creative Space",
                desc: "A respectful community where creativity thrives. Advanced moderation tools, transparent reporting, and zero tolerance for harassment or spam.",
                gradient: "from-green-500 via-emerald-500 to-teal-500",
                bgGradient: "from-green-50 to-emerald-50",
                borderGradient: "from-green-200 to-emerald-200",
              },
              {
                icon: Bell,
                title: "Smart Notifications",
                desc: "Stay connected without overwhelm. Intelligent alerts that learn your preferences and deliver only the updates that truly matter to you.",
                gradient: "from-indigo-500 via-purple-500 to-pink-500",
                bgGradient: "from-indigo-50 to-purple-50",
                borderGradient: "from-indigo-200 to-purple-200",
              },
            ].map((feature, i) => (
              <div
                key={i}
                className={`group relative p-10 bg-gradient-to-br ${feature.bgGradient} rounded-3xl border border-transparent bg-clip-padding hover:shadow-2xl transition-all duration-700 hover:-translate-y-3 overflow-hidden`}
                style={{
                  backgroundImage: `linear-gradient(to bottom right, var(--tw-gradient-stops)), linear-gradient(135deg, transparent 0%, rgba(255,255,255,0.1) 50%, transparent 100%)`,
                }}
              >
                {/* Hover Gradient Border */}
                <div
                  className={`absolute inset-0 bg-gradient-to-r ${feature.borderGradient} rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10`}
                ></div>
                <div
                  className={`absolute inset-[1px] bg-gradient-to-br ${feature.bgGradient} rounded-3xl -z-10`}
                ></div>

                {/* Content */}
                <div className="relative z-10">
                  <div
                    className={`inline-flex p-4 rounded-2xl bg-gradient-to-r ${feature.gradient} mb-8 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg`}
                  >
                    <feature.icon className="h-8 w-8 text-white" />
                  </div>

                  <h3 className="text-2xl font-bold text-gray-900 mb-6 group-hover:text-gray-800 transition-colors">
                    {feature.title}
                  </h3>

                  <p className="text-gray-600 leading-relaxed text-lg group-hover:text-gray-700 transition-colors">
                    {feature.desc}
                  </p>
                </div>

                {/* Decorative Elements */}
                <div className="absolute top-4 right-4 w-20 h-20 bg-white/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="absolute bottom-4 left-4 w-16 h-16 bg-white/10 rounded-full blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section
        id="testimonials"
        className="py-32 px-6 bg-gradient-to-br from-gray-50 to-white relative overflow-hidden"
      >
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-32 left-32 w-96 h-96 bg-gradient-to-r from-emerald-200 to-teal-200 rounded-full blur-3xl"></div>
          <div className="absolute bottom-32 right-32 w-80 h-80 bg-gradient-to-r from-purple-200 to-pink-200 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-20">
            <h3 className="text-5xl font-black text-gray-900 mb-6">
              Stories From Our
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-600">
                Amazing Community
              </span>
            </h3>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Real writers, real stories, real impact. See how Bloggini is
              changing lives one story at a time.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Sarah Mitchell",
                role: "Travel & Lifestyle Writer",
                quote:
                  "Bloggini didn't just give me a platform—it gave me a home. The community here is unlike anything I've experienced. My stories have found their perfect audience.",
                avatar: "/placeholder.svg?height=80&width=80",
                gradient: "from-emerald-500 to-teal-500",
              },
              {
                name: "Ahmed Hassan",
                role: "Technology & Innovation",
                quote:
                  "As a technical writer, I need precision and beauty. Bloggini delivers both flawlessly. The editor is intuitive, the community is engaged, and my reach has grown exponentially.",
                avatar: "/placeholder.svg?height=80&width=80",
                gradient: "from-purple-500 to-indigo-500",
              },
              {
                name: "Julia Rodriguez",
                role: "Creative & Personal Stories",
                quote:
                  "I've tried every platform out there. Nothing comes close to the elegance and simplicity of Bloggini. It's where my creativity truly comes alive.",
                avatar: "/placeholder.svg?height=80&width=80",
                gradient: "from-pink-500 to-rose-500",
              },
            ].map((testimonial, i) => (
              <div
                key={i}
                className="group bg-white/80 backdrop-blur-xl p-8 rounded-3xl shadow-lg border border-gray-100/50 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 relative overflow-hidden"
              >
                {/* Background Gradient */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${testimonial.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}
                ></div>

                <div className="relative z-10">
                  <div className="flex items-center mb-8">
                    <div className="relative">
                      <Image
                        src={testimonial.avatar || "/placeholder.svg"}
                        alt={testimonial.name}
                        width={80}
                        height={80}
                        className="rounded-2xl shadow-lg"
                      />
                      <div
                        className={`absolute -bottom-2 -right-2 w-6 h-6 bg-gradient-to-r ${testimonial.gradient} rounded-full flex items-center justify-center`}
                      >
                        <Star className="h-3 w-3 text-white fill-current" />
                      </div>
                    </div>
                    <div className="ml-6">
                      <div className="font-bold text-gray-900 text-lg">
                        {testimonial.name}
                      </div>
                      <div className="text-gray-600 text-sm font-medium">
                        {testimonial.role}
                      </div>
                    </div>
                  </div>

                  <blockquote className="text-gray-700 text-lg leading-relaxed italic mb-6">
                    "{testimonial.quote}"
                  </blockquote>

                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-current" />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section
        id="cta"
        className="py-32 bg-gradient-to-br from-gray-900 via-emerald-900 to-teal-900 text-white text-center px-6 relative overflow-hidden"
      >
        {/* Animated Background */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-20 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-emerald-500/5 to-teal-500/5 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="inline-flex items-center bg-white/10 backdrop-blur-sm border border-white/20 text-emerald-300 px-8 py-4 rounded-full text-sm font-bold mb-12">
            <div className="w-3 h-3 bg-green-400 rounded-full mr-3 animate-pulse"></div>
            100% Free Forever • No Credit Card • No Catch • Just Pure Magic
          </div>

          <h3 className="text-6xl md:text-7xl font-black mb-8 leading-tight">
            Your Story
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400">
              Starts Now
            </span>
          </h3>

          <p className="text-2xl md:text-3xl mb-16 opacity-90 max-w-4xl mx-auto leading-relaxed font-light">
            Join thousands of writers who've discovered the joy of storytelling
            without limits.{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400 font-semibold">
              Your audience is waiting.
            </span>
          </p>

          <div className="flex flex-col sm:flex-row gap-8 justify-center mb-12">
            <Link
              href="/auth/register"
              className="group relative bg-white text-gray-900 font-black px-12 py-6 rounded-2xl text-2xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-50 to-teal-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <span className="relative flex items-center justify-center">
                <Sparkles className="mr-4 h-7 w-7 group-hover:rotate-12 transition-transform" />
                Create Your Account
                <ArrowRight className="ml-4 h-7 w-7 group-hover:translate-x-2 transition-transform" />
              </span>
            </Link>

            <Link
              href="/blogs"
              className="group border-2 border-white/30 text-white font-black px-12 py-6 rounded-2xl text-2xl hover:bg-white/10 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1"
            >
              <span className="flex items-center justify-center">
                <BookOpen className="mr-4 h-7 w-7 group-hover:scale-110 transition-transform" />
                Explore Stories
              </span>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl mx-auto text-sm opacity-75">
            <div className="flex items-center justify-center">
              <div className="w-2 h-2 bg-green-400 rounded-full mr-3"></div>
              Setup in 30 seconds
            </div>
            <div className="flex items-center justify-center">
              <div className="w-2 h-2 bg-green-400 rounded-full mr-3"></div>
              No technical skills needed
            </div>
            <div className="flex items-center justify-center">
              <div className="w-2 h-2 bg-green-400 rounded-full mr-3"></div>
              Start writing immediately
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="space-y-6">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-xl flex items-center justify-center">
                  <BookOpen className="h-5 w-5 text-white" />
                </div>
                <span className="text-2xl font-bold">Bloggini</span>
              </div>
              <p className="text-gray-400 leading-relaxed">
                The most beautiful writing platform on the internet. Where
                stories come to life and communities thrive.
              </p>
              <div className="flex space-x-4">
                <div className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-emerald-600 transition-colors cursor-pointer">
                  <Heart className="h-5 w-5" />
                </div>
                <div className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-emerald-600 transition-colors cursor-pointer">
                  <Users className="h-5 w-5" />
                </div>
                <div className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-emerald-600 transition-colors cursor-pointer">
                  <Sparkles className="h-5 w-5" />
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-bold mb-6 text-lg">Platform</h4>
              <ul className="space-y-3 text-gray-400">
                <li>
                  <Link
                    href="/features"
                    className="hover:text-white transition-colors hover:translate-x-1 inline-block"
                  >
                    Features
                  </Link>
                </li>
                <li>
                  <Link
                    href="/editor"
                    className="hover:text-white transition-colors hover:translate-x-1 inline-block"
                  >
                    Editor
                  </Link>
                </li>
                <li>
                  <Link
                    href="/help"
                    className="hover:text-white transition-colors hover:translate-x-1 inline-block"
                  >
                    Help Center
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-6 text-lg">Community</h4>
              <ul className="space-y-3 text-gray-400">
                <li>
                  <Link
                    href="/blogs"
                    className="hover:text-white transition-colors hover:translate-x-1 inline-block"
                  >
                    Discover
                  </Link>
                </li>
                <li>
                  <Link
                    href="/writers"
                    className="hover:text-white transition-colors hover:translate-x-1 inline-block"
                  >
                    Top Writers
                  </Link>
                </li>
                <li>
                  <Link
                    href="/guidelines"
                    className="hover:text-white transition-colors hover:translate-x-1 inline-block"
                  >
                    Guidelines
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-6 text-lg">Company</h4>
              <ul className="space-y-3 text-gray-400">
                <li>
                  <Link
                    href="/about"
                    className="hover:text-white transition-colors hover:translate-x-1 inline-block"
                  >
                    About Us
                  </Link>
                </li>
                <li>
                  <Link
                    href="/privacy"
                    className="hover:text-white transition-colors hover:translate-x-1 inline-block"
                  >
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link
                    href="/terms"
                    className="hover:text-white transition-colors hover:translate-x-1 inline-block"
                  >
                    Terms of Service
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 mb-4 md:mb-0">
              © {new Date().getFullYear()} Bloggini. Crafted with ❤️ for
              storytellers everywhere.
            </p>
            <div className="flex items-center space-x-2 text-gray-400">
              <span>Made with</span>
              <Heart className="h-4 w-4 text-red-500 animate-pulse" />
              <span>and lots of</span>
              <Sparkles className="h-4 w-4 text-yellow-500" />
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
