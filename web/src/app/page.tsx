import Link from "next/link";
import { BookOpen, Users, PenTool, ChevronRight, Star, ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen font-sans bg-[#F9F9FC]">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        {/* Abstract Background Shapes */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
          <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] rounded-full bg-indigo-50/50 blur-3xl" />
          <div className="absolute bottom-[10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-blue-50/50 blur-3xl" />
        </div>

        <div className="container relative z-10 px-4 md:px-6">
          <div className="flex flex-col lg:flex-row items-center gap-16">

            {/* Text Content */}
            <div className="flex-1 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-indigo-50 border border-indigo-100 text-indigo-600 text-xs font-bold uppercase tracking-wide mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
                </span>
                New: Audio Discussion Rooms
              </div>

              <h1 className="text-5xl lg:text-6xl font-bold tracking-tight text-gray-900 mb-6 leading-[1.1]">
                Master the Art of <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-blue-500">
                  Literary Connection
                </span>
              </h1>

              <p className="text-lg text-gray-500 mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                A professional platform for readers, writers, and book clubs.
                Experience a new standard of literary engagement with real-time discussions, structured reading plans, and seamless community management.
              </p>

              <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
                <Link
                  href="/signup"
                  className="inline-flex items-center justify-center h-12 px-8 rounded-lg bg-indigo-600 text-white font-semibold shadow-lg shadow-indigo-200 transition-all hover:bg-indigo-700 hover:shadow-indigo-300 hover:-translate-y-1"
                >
                  Start Your Journey
                  <ChevronRight className="ml-2 h-4 w-4" />
                </Link>
                <Link
                  href="/login"
                  className="inline-flex items-center justify-center h-12 px-8 rounded-lg bg-white border border-gray-200 text-gray-700 font-semibold shadow-sm transition-all hover:bg-gray-50 hover:border-gray-300"
                >
                  Explore Features
                </Link>
              </div>

              <div className="mt-10 flex items-center justify-center lg:justify-start gap-4 text-sm text-gray-500">
                <div className="flex -space-x-2">
                  <div className="h-8 w-8 rounded-full border-2 border-white bg-gray-200" />
                  <div className="h-8 w-8 rounded-full border-2 border-white bg-gray-300" />
                  <div className="h-8 w-8 rounded-full border-2 border-white bg-gray-400" />
                </div>
                <p>Join <span className="font-semibold text-gray-900">2,000+</span> writers & readers</p>
              </div>
            </div>

            {/* Visual/Dashboard Preview */}
            <div className="flex-1 w-full max-w-[600px] lg:max-w-none relative">
              <div className="relative rounded-2xl bg-white p-2 shadow-2xl border border-gray-200/60 backdrop-blur-sm">
                <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-blue-500 rounded-3xl blur opacity-20 group-hover:opacity-40 transition duration-200"></div>
                <div className="relative rounded-xl bg-gray-50 overflow-hidden aspect-[4/3] flex items-center justify-center border border-gray-100">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-white rounded-xl shadow-sm mx-auto mb-4 flex items-center justify-center">
                      <BookOpen className="w-8 h-8 text-indigo-600" />
                    </div>
                    <h3 className="text-gray-900 font-semibold text-lg">Dashboard Preview</h3>
                    <p className="text-gray-500 text-sm mt-1">Interactive Community Analytics</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-10 border-y border-gray-200 bg-white">
        <div className="container px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-gray-900">10k+</div>
              <div className="text-sm font-medium text-gray-500 mt-1 uppercase tracking-wide">Active Readers</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-gray-900">500+</div>
              <div className="text-sm font-medium text-gray-500 mt-1 uppercase tracking-wide">Book Clubs</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-gray-900">1.2k</div>
              <div className="text-sm font-medium text-gray-500 mt-1 uppercase tracking-wide">Stories Published</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-gray-900">99%</div>
              <div className="text-sm font-medium text-gray-500 mt-1 uppercase tracking-wide">Satisfaction</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Cards */}
      <section className="py-24 bg-[#F9F9FC]">
        <div className="container px-4 md:px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl mb-4">
              Premium Tools for <br />
              <span className="text-indigo-600">Serious Literature Enthusiasts</span>
            </h2>
            <p className="text-lg text-gray-500">
              We provide a sophisticated suite of tools designed to elevate your reading and writing experience.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 group">
              <div className="w-14 h-14 rounded-xl bg-orange-50 flex items-center justify-center text-orange-600 mb-6 group-hover:bg-orange-600 group-hover:text-white transition-colors">
                <Users className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Community Hubs</h3>
              <p className="text-gray-500 leading-relaxed mb-6">
                Create and manage exclusive book clubs with advanced scheduling, member roles, and private discussion forums.
              </p>
              <Link href="#" className="flex items-center text-sm font-bold text-gray-900 group-hover:text-orange-600 transition-colors">
                Learn more <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </div>

            {/* Card 2 */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 group">
              <div className="w-14 h-14 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <PenTool className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Writer's Studio</h3>
              <p className="text-gray-500 leading-relaxed mb-6">
                A distraction-free publishing environment with rich formatting, draft management, and audience analytics.
              </p>
              <Link href="#" className="flex items-center text-sm font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                Learn more <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </div>

            {/* Card 3 */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 group">
              <div className="w-14 h-14 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600 mb-6 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                <Star className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Curated Discovery</h3>
              <p className="text-gray-500 leading-relaxed mb-6">
                AI-driven recommendations ensuring you always find high-quality content that matches your literary taste.
              </p>
              <Link href="#" className="flex items-center text-sm font-bold text-gray-900 group-hover:text-emerald-600 transition-colors">
                Learn more <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-indigo-900 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-12 opacity-10">
          <svg width="404" height="404" fill="none" viewBox="0 0 404 404"><defs><pattern id="85737c0e-0916-41d7-917f-596dc7edfa27" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse"><rect x="0" y="0" width="4" height="4" className="text-white" fill="currentColor"></rect></pattern></defs><rect width="404" height="404" fill="url(#85737c0e-0916-41d7-917f-596dc7edfa27)"></rect></svg>
        </div>
        <div className="container px-4 md:px-6 relative z-10 text-center">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-6">
            Ready to elevate your reading experience?
          </h2>
          <p className="text-indigo-200 text-lg max-w-2xl mx-auto mb-10">
            Join thousands of users who are already discovering the power of Berana Connect.
            Get started today for free.
          </p>
          <Link
            href="/signup"
            className="inline-flex items-center justify-center h-12 px-8 rounded-lg bg-white text-indigo-900 font-bold shadow-lg transition-all hover:bg-indigo-50 hover:-translate-y-1"
          >
            Create Free Account
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-12">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center gap-2 mb-4 md:mb-0">
              <div className="h-8 w-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white">
                <span className="font-bold">B</span>
              </div>
              <span className="text-lg font-bold text-gray-900">Berana Connect</span>
            </div>
            <div className="text-sm text-gray-500">
              &copy; 2024 Berana Connect Inc.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
