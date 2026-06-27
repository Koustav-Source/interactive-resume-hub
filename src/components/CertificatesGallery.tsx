import React, { useState } from "react";
import { Search, ExternalLink, Award, ShieldCheck } from "lucide-react";
import { CERTIFICATES_DATA } from "../utils/data";

export const CertificatesGallery: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedIssuer, setSelectedIssuer] = useState<string>("ALL");

  const issuers = ["ALL", "GeeksforGeeks", "Coursera", "Udemy", "HackerRank"];

  const filteredCerts = CERTIFICATES_DATA.filter((cert) => {
    const matchesSearch = cert.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          cert.credentialId?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesIssuer = selectedIssuer === "ALL" || cert.issuer === selectedIssuer;
    return matchesSearch && matchesIssuer;
  });

  return (
    <div className="w-full bg-[#151922] border border-[#202634] rounded-xl p-5 md:p-6 shadow-xl space-y-5">
      
      {/* Search and Filters Header */}
      <div className="flex flex-col md:flex-row gap-3 items-center justify-between border-b border-[#202634]/60 pb-4">
        {/* Search */}
        <div className="relative w-full md:w-[280px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" />
          <input
            type="text"
            placeholder="Search credential or ID..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-1.5 rounded bg-[#0B0E14] border border-[#202634] text-xs font-mono-custom text-white placeholder-neutral-600 outline-none focus:border-[#1FA4D3] transition-colors"
          />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-1.5 justify-end w-full md:w-auto">
          {issuers.map((issuer) => (
            <button
              key={issuer}
              onClick={() => setSelectedIssuer(issuer)}
              className={`px-2.5 py-1 text-[10px] font-mono-custom uppercase rounded border transition-all ${
                selectedIssuer === issuer
                  ? "bg-[#1FA4D3]/10 border-[#1FA4D3] text-[#1FA4D3] font-bold"
                  : "bg-[#0B0E14]/50 border-[#202634] text-[#A3A9B8] hover:border-[#1FA4D3]/30 hover:text-white"
              }`}
            >
              {issuer}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Certificates */}
      {filteredCerts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {filteredCerts.map((cert) => (
            <div
              key={cert.id}
              className="bg-[#0B0E14] border border-[#202634] hover:border-[#1FA4D3] p-4 rounded-xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div className="space-y-3">
                <div className="flex justify-between items-start">
                  <span className="text-[9px] font-mono-custom text-[#C38A3A] bg-[#C38A3A]/5 px-2 py-0.5 rounded border border-[#C38A3A]/20">
                    VERIFIED CREDENTIAL
                  </span>
                  <Award className="w-4 h-4 text-[#C38A3A]" />
                </div>

                <div>
                  <h4 className="font-heading font-bold text-sm text-white group-hover:text-[#1FA4D3] transition-colors">
                    {cert.title}
                  </h4>
                  <div className="text-xs text-[#A3A9B8] mt-1 flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                    <span>{cert.issuer} ({cert.date})</span>
                  </div>
                </div>
              </div>

              {/* ID & Link Row */}
              <div className="mt-4 pt-3 border-t border-[#202634]/60 flex justify-between items-center">
                <div>
                  <div className="text-[8px] font-mono-custom text-[#A3A9B8] uppercase">CREDENTIAL ID</div>
                  <div className="text-[10px] font-mono-custom text-white font-semibold">
                    {cert.credentialId || "N/A"}
                  </div>
                </div>

                {cert.verificationUrl && (
                  <a
                    href={cert.verificationUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="p-1.5 rounded-lg border border-[#202634] text-[#A3A9B8] hover:border-[#1FA4D3] hover:text-[#1FA4D3] transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-8 font-mono-custom text-xs text-[#A3A9B8]">
          No credentials found matching the criteria.
        </div>
      )}

    </div>
  );
};
