"use client";

import { useState } from "react";
import Link from "next/link";

export default function DashboardPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const tools = [
    {
      id: 1,
      name: "Claude AI",
      description: "Advanced conversational AI from Anthropic",
      category: "chat",
      provider: "Anthropic",
      tier: "free",
      icon: "🤖",
      color: "from-purple-500 to-purple-700",
      url: "https://claude.ai",
    },
    {
      id: 2,
      name: "Gemini",
      description: "Google's multimodal AI model",
      category: "chat",
      provider: "Google",
      tier: "free",
      icon: "✨",
      color: "from-blue-500 to-blue-700",
      url: "https://gemini.google.com",
    },
    {
      id: 3,
      name: "Grok",
      description: "Real-time information AI by xAI",
      category: "chat",
      provider: "xAI",
      tier: "free",
      icon: "⚡",
      color: "from-yellow-500 to-orange-600",
      url: "https://grok.x.ai",
    },
    {
      id: 4,
      name: "ChatGPT",
      description: "OpenAI's advanced conversational AI",
      category: "chat",
      provider: "OpenAI",
      tier: "free",
      icon: "💬",
      color: "from-green-500 to-green-700",
      url: "https://chatgpt.com",
    },
    {
      id: 5,
      name: "Copilot",
      description: "Microsoft's AI assistant",
      category: "chat",
      provider: "Microsoft",
      tier: "free",
      icon: "🦾",
      color: "from-cyan-500 to-cyan-700",
      url: "https://copilot.microsoft.com",
    },
    {
      id: 6,
      name: "Perplexity",
      description: "AI-powered search and research",
      category: "search",
      provider: "Perplexity",
      tier: "free",
      icon: "🔍",
      color: "from-indigo-500 to-indigo-700",
      url: "https://perplexity.ai",
    },
    {
      id: 7,
      name: "DALL-E 3",
      description: "AI image generation by OpenAI",
      category: "image",
      provider: "OpenAI",
      tier: "pro",
      icon: "🎨",
      color: "from-pink-500 to-rose-600",
      url: "https://openai.com/dall-e-3",
    },
    {
      id: 8,
      name: "Midjourney",
      description: "Professional AI art generation",
      category: "image",
      provider: "Midjourney",
      tier: "pro",
      icon: "🖼️",
      color: "from-violet-500 to-violet-700",
      url: "https://midjourney.com",
    },
    {
      id: 9,
      name: "Stable Diffusion",
      description: "Open-source image generation AI",
      category: "image",
      provider: "Stability AI",
      tier: "free",
      icon: "🌈",
      color: "from-orange-500 to-red-600",
      url: "https://stablediffusionweb.com",
    },
    {
      id: 10,
      name: "Eleven Labs",
      description: "AI voice generation and synthesis",
      category: "audio",
      provider: "Eleven Labs",
      tier: "pro",
      icon: "🎙️",
      color: "from-red-500 to-pink-600",
      url: "https://elevenlabs.io",
    },
    {
      id: 11,
      name: "Runway",
      description: "AI video generation and editing",
      category: "video",
      provider: "Runway",
      tier: "premium",
      icon: "🎬",
      color: "from-teal-500 to-cyan-600",
      url: "https://runwayml.com",
    },
    {
      id: 12,
      name: "LLaMA",
      description: "Meta's open-source language model",
      category: "chat",
      provider: "Meta",
      tier: "free",
      icon: "🦙",
      color: "from-slate-500 to-slate-700",
      url: "https://llama.meta.com",
    },
  ];

  const categories = [
    { id: "all", name: "All Tools", icon: "🎯" },
    { id: "chat", name: "Chat AI", icon: "💬" },
    { id: "image", name: "Image Gen", icon: "🎨" },
    { id: "audio", name: "Audio", icon: "🎙️" },
    { id: "video", name: "Video", icon: "🎬" },
    { id: "search", name: "Search", icon: "🔍" },
  ];

  const filteredTools = tools.filter(tool => {
    const matchesSearch = tool.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "all" || tool.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      {/* Animated Background */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      {/* Header */}
      <div className="sticky top-0 z-40 backdrop-blur-md bg-slate-900/80 border-b border-slate-700/50">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              AI Hub
            </h1>
            <div className="flex gap-4 items-center">
              <span className="text-slate-300 animate-fade-in">Welcome, seth!</span>
              <Link
                href="/profile"
                className="px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105"
              >
                Profile
              </Link>
              <button className="px-4 py-2 bg-red-600 rounded-lg hover:bg-red-700 transition-all duration-300 transform hover:scale-105">
                Logout
              </button>
            </div>
          </div>

          {/* Subscription Banner */}
          <div className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 border border-blue-500/50 rounded-xl p-4 mb-6 animate-pulse-slow">
            <p className="text-sm">
              <span className="font-bold text-blue-400">Your Subscription:</span>
              <span className="ml-2">You are on the <span className="font-bold">FREE</span> plan. Access to 8 AI tools.</span>
              <Link href="/pricing" className="ml-4 text-blue-400 hover:text-blue-300 underline">
                Upgrade to Pro
              </Link>
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Search Bar */}
        <div className="mb-8 animate-fade-in">
          <input
            type="text"
            placeholder="Search AI tools..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-6 py-4 bg-slate-800 border-2 border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-all duration-300 shadow-lg"
          />
        </div>

        {/* Category Filter */}
        <div className="flex gap-3 mb-8 overflow-x-auto pb-2 animate-slide-in-left">
          {categories.map(category => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-4 py-2 rounded-full font-semibold whitespace-nowrap transition-all duration-300 transform hover:scale-110 ${
                selectedCategory === category.id
                  ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg"
                  : "bg-slate-800 text-slate-300 hover:bg-slate-700"
              }`}
            >
              {category.icon} {category.name}
            </button>
          ))}
        </div>

        {/* Tools Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTools.map((tool, idx) => (
            <a
              key={tool.id}
              href={tool.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative animate-fade-in-up"
              style={{ animationDelay: `${idx * 50}ms` }}
            >
              {/* Card Background Gradient */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${tool.color} rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl`}
              ></div>

              {/* Card Content */}
              <div className="relative bg-slate-800 border-2 border-slate-700 rounded-2xl p-6 h-full hover:border-slate-500 transition-all duration-300 transform hover:scale-105 hover:-translate-y-2 cursor-pointer">
                {/* Top Section */}
                <div className="flex justify-between items-start mb-4">
                  <div className="text-5xl animate-bounce-slow">{tool.icon}</div>
                  {tool.tier === "pro" && (
                    <span className="px-3 py-1 bg-yellow-500/20 text-yellow-400 text-xs font-bold rounded-full border border-yellow-500/50">
                      PRO
                    </span>
                  )}
                  {tool.tier === "premium" && (
                    <span className="px-3 py-1 bg-purple-500/20 text-purple-400 text-xs font-bold rounded-full border border-purple-500/50">
                      PREMIUM
                    </span>
                  )}
                </div>

                {/* Title & Description */}
                <h3 className="text-xl font-bold mb-2 group-hover:text-blue-400 transition-colors">
                  {tool.name}
                </h3>
                <p className="text-slate-400 text-sm mb-4">{tool.description}</p>

                {/* Footer */}
                <div className="flex justify-between items-center pt-4 border-t border-slate-700">
                  <span className="text-xs px-3 py-1 bg-slate-700 text-slate-300 rounded-full">
                    {tool.provider}
                  </span>
                  <span className="text-blue-400 font-semibold group-hover:translate-x-2 transition-transform duration-300">
                    Access →
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* No Results */}
        {filteredTools.length === 0 && (
          <div className="text-center py-16">
            <p className="text-2xl font-bold text-slate-400 mb-2">No tools found</p>
            <p className="text-slate-500">Try adjusting your search or filters</p>
          </div>
        )}
      </div>
    </div>
  );
}
