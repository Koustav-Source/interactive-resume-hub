import React, { useState } from "react";
import { Calendar, Clock, ArrowLeft, Search, Eye, Share2 } from "lucide-react";
import { BLOG_DATA, BlogPost } from "../utils/data";

export const BlogJournal: React.FC = () => {
  const [activePost, setActiveProject] = useState<BlogPost | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");

  const categories = ["ALL", "System Design", "Frontend Architecture", "Computer Science"];

  const filteredPosts = BLOG_DATA.filter((post) => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          post.summary.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "ALL" || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleShare = (title: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(`${window.location.href}#blog-${title.toLowerCase().replace(/\s+/g, "-")}`);
      alert("Article link copied to clipboard!");
    }
  };

  return (
    <div className="w-full">
      {activePost ? (
        /* Full Article Slate Reader Mode */
        <div className="bg-[#151922] border border-[#202634] rounded-xl p-6 md:p-8 space-y-6 shadow-2xl animate-fade-in">
          
          {/* Header row */}
          <div className="flex flex-wrap gap-4 justify-between items-center border-b border-[#202634]/60 pb-5">
            <button
              onClick={() => setActiveProject(null)}
              className="px-3.5 py-1.5 rounded-lg border border-[#202634] bg-[#0B0E14] text-[#A3A9B8] hover:text-white hover:border-[#1FA4D3] transition-colors flex items-center gap-1.5 text-xs font-heading font-semibold"
            >
              <ArrowLeft className="w-4 h-4" />
              Journal Index
            </button>

            <div className="flex gap-2">
              <span className="px-2.5 py-1 rounded bg-[#1FA4D3]/10 border border-[#1FA4D3]/20 text-[10px] font-mono-custom text-[#1FA4D3] uppercase font-bold">
                {activePost.category}
              </span>
              <button
                onClick={() => handleShare(activePost.title)}
                className="p-1.5 rounded-lg border border-[#202634] bg-[#0B0E14] text-[#A3A9B8] hover:text-[#1FA4D3] transition-colors"
                title="Copy Link"
              >
                <Share2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Article Title and Metadata */}
          <div className="space-y-3">
            <h3 className="font-heading font-extrabold text-2xl md:text-3xl text-white leading-snug">
              {activePost.title}
            </h3>

            <div className="flex flex-wrap items-center gap-4 text-xs text-[#A3A9B8] font-mono-custom">
              <div className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-[#C38A3A]" />
                <span>{activePost.date}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-[#1FA4D3]" />
                <span>{activePost.readTime}</span>
              </div>
              <div className="text-[#C38A3A]">BY KOUSTAV DEY</div>
            </div>
          </div>

          {/* Raw Text Simulated Markdown Container */}
          <div className="prose prose-invert max-w-none text-sm text-[#A3A9B8] leading-relaxed space-y-4 pt-3 select-text">
            {activePost.content.split("\n\n").map((paragraph, index) => {
              // Simulating Headers
              if (paragraph.startsWith("## ")) {
                return (
                  <h4 key={index} className="font-heading font-bold text-lg text-white pt-4 pb-1 border-b border-[#202634]/40">
                    {paragraph.replace("## ", "")}
                  </h4>
                );
              }
              if (paragraph.startsWith("### ")) {
                return (
                  <h5 key={index} className="font-heading font-semibold text-sm text-[#1FA4D3] pt-3">
                    {paragraph.replace("### ", "")}
                  </h5>
                );
              }

              // Simulating Bullet lists
              if (paragraph.startsWith("1. ") || paragraph.startsWith("* ") || paragraph.startsWith("• ")) {
                const listItems = paragraph.split("\n");
                return (
                  <ul key={index} className="list-disc pl-5 space-y-1.5 my-3 text-xs">
                    {listItems.map((item, i) => (
                      <li key={i}>{item.replace(/^\d+\.\s+|^[*•]\s+/, "")}</li>
                    ))}
                  </ul>
                );
              }

              // Simulating Code Blocks
              if (paragraph.startsWith("```")) {
                const lines = paragraph.split("\n");
                const codeLines = lines.slice(1, -1).join("\n");
                return (
                  <div key={index} className="bg-[#050608] border border-[#202634] rounded-xl p-4 overflow-x-auto my-4 font-mono-custom text-[11px] text-emerald-400">
                    <pre><code>{codeLines}</code></pre>
                  </div>
                );
              }

              return <p key={index}>{paragraph}</p>;
            })}
          </div>

          {/* Slate Footer */}
          <div className="border-t border-[#202634] pt-6 flex justify-between items-center text-xs text-[#A3A9B8] font-mono-custom">
            <span>JOURNAL RE_ID // BLOG_{activePost.id.toUpperCase()}</span>
            <button
              onClick={() => setActiveProject(null)}
              className="text-[#1FA4D3] hover:underline"
            >
              Back to Index
            </button>
          </div>

        </div>
      ) : (
        /* Journal Grid Index List */
        <div className="space-y-5">
          {/* Header Toolbar */}
          <div className="flex flex-col md:flex-row gap-3 items-center justify-between bg-[#151922] border border-[#202634] p-4 rounded-xl">
            {/* Search */}
            <div className="relative w-full md:w-[280px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" />
              <input
                type="text"
                placeholder="Search technical topics..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-1.5 rounded bg-[#0B0E14] border border-[#202634] text-xs font-mono-custom text-white placeholder-neutral-600 outline-none focus:border-[#1FA4D3] transition-colors"
              />
            </div>

            {/* Category selection filters */}
            <div className="flex flex-wrap gap-1.5 justify-end w-full md:w-auto">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-2.5 py-1 text-[10px] font-mono-custom uppercase rounded border transition-all ${
                    selectedCategory === cat
                      ? "bg-[#1FA4D3]/10 border-[#1FA4D3] text-[#1FA4D3]"
                      : "bg-[#0B0E14]/50 border-[#202634] text-[#A3A9B8] hover:border-[#1FA4D3]/30 hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* List of articles */}
          {filteredPosts.length > 0 ? (
            <div className="space-y-4">
              {filteredPosts.map((post) => (
                <div
                  key={post.id}
                  onClick={() => setActiveProject(post)}
                  className="bg-[#151922] border border-[#202634] hover:border-[#1FA4D3] hover:shadow-[0_0_15px_rgba(31,164,211,0.05)] p-5 rounded-xl transition-all duration-300 cursor-pointer group flex flex-col md:flex-row gap-4 justify-between"
                >
                  {/* Article Info */}
                  <div className="space-y-2 flex-1">
                    <div className="flex items-center gap-3">
                      <span className="px-2 py-0.5 rounded bg-[#0B0E14] border border-[#202634]/60 text-[9px] font-mono-custom text-[#C38A3A] uppercase font-bold">
                        {post.category}
                      </span>
                      <div className="text-[10px] font-mono-custom text-[#A3A9B8] flex items-center gap-1">
                        <Clock className="w-3 h-3 text-[#1FA4D3]" />
                        <span>{post.readTime}</span>
                      </div>
                    </div>

                    <h4 className="font-heading font-bold text-base text-[#F5F7FA] group-hover:text-[#1FA4D3] transition-colors leading-tight">
                      {post.title}
                    </h4>

                    <p className="text-xs text-[#A3A9B8] leading-relaxed line-clamp-2">
                      {post.summary}
                    </p>
                  </div>

                  {/* Right: Actions */}
                  <div className="flex md:flex-col justify-between items-end md:items-end border-t md:border-t-0 border-[#202634]/60 pt-3 md:pt-0 shrink-0">
                    <div className="text-[10px] font-mono-custom text-[#A3A9B8]">
                      {post.date}
                    </div>

                    <div className="text-xs font-mono-custom text-[#1FA4D3] group-hover:text-white font-bold flex items-center gap-1 mt-2.5 transition-colors">
                      <Eye className="w-3.5 h-3.5" />
                      <span>Read System Log</span>
                    </div>
                  </div>

                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 font-mono-custom text-xs text-[#A3A9B8]">
              No posts found matching the filter terms.
            </div>
          )}
        </div>
      )}
    </div>
  );
};
