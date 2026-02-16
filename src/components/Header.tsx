

import Link from "next/link";
import React from "react";

export default function Header(): React.ReactNode {
  return (
    <header className="bg-black border-b border-gray-800">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* Logo / Title */}
        <h1 className="text-white text-xl font-semibold tracking-wide">
          Next App
        </h1>

        {/* Navigation */}
        <nav className="flex items-center gap-6">
          <Link
            href="/"
            className="text-gray-300 hover:text-amber-400 transition-colors duration-200"
          >
            Home
          </Link>

          <Link
            href="/posts"
            className="text-gray-300 hover:text-amber-400 transition-colors duration-200"
          >
            Posts
          </Link>
        </nav>

      </div>
    </header>
  );
}
