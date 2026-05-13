"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function Terminal() {
  const lines = [
    "mjwebdev@system:~$ boot services",
    "Initializing core modules...",
    "",
    "const mjWebDevServices = () => {",
    "  return {",
    "    services: [",
    "      'Website Support',",
    "      'Web Development',",
    "      'Technical Support',",
    "      'Networking & IoT Devices',",
    "      'Cloud & Cybersecurity',",
    "      'Academic Support'",
    "    ],",
    "    status: 'initializing...'",
    "  };",
    "};",
    "",
    "system check: COMPLETE ✔",
    "services loaded: 6 modules active",
    "status: READY ✔",
  ];

  const [visibleLines, setVisibleLines] = useState<string[]>([]);

  // typing effect
  useEffect(() => {
    let i = 0;

    const interval = setInterval(() => {
      setVisibleLines((prev) => [...prev, lines[i]]);
      i++;

      if (i >= lines.length) clearInterval(interval);
    }, 200);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full max-w-xl">
      {/* glow */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 blur-3xl rounded-3xl" />

      {/* terminal window */}
      <div className="relative bg-black/70 border border-white/10 rounded-2xl p-6 shadow-xl backdrop-blur font-mono text-sm">
        {/* top bar */}
        <div className="flex items-center gap-2 mb-4">
          <span className="w-3 h-3 rounded-full bg-red-500" />
          <span className="w-3 h-3 rounded-full bg-yellow-500" />
          <span className="w-3 h-3 rounded-full bg-green-500" />
          <span className="text-gray-500 text-xs ml-2">mjwebdev terminal</span>
        </div>

        {/* content */}
        <div className="text-gray-300 space-y-1 leading-relaxed whitespace-pre">
          {visibleLines.map((line, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className="font-mono"
            >
              {line}
            </motion.div>
          ))}

          <span className="text-blue-400 animate-pulse">▍</span>
        </div>
      </div>
    </div>
  );
}
