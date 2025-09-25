"use client";

import React from "react";
import Link from "next/link";

interface HeaderProps {
  highlight: boolean;
}

export default function Header({ highlight }: HeaderProps) {
  return (
    <>
 <div className="fixed top-0 left-0 w-full h-16 bg-[#eaeceeee] z-[9] blur-xs font-figtree tracking-tighter">
          {" "}
        </div>
        {/* Navigation */}
        <nav className="fixed top-4 bg-white rounded-full px-6 py-4 shadow-sm shadow-[#ebedef]/5 z-[9]">
          <ul className="flex items-center space-x-6 text-sm">
            <li>
              <a
                href="/"
                className={` ${highlight ? 'text-[#898d95]' : 'text-[#363b45]'} text-sm md:text-md lg:text-lg font-bold hover:text-[#707482] transition-colors`}
              >
                SamAyo.
              </a>
            </li>
            <li>
              <a
                href="/#craft"
                className="text-[#898d95] font-semibold text-sm md:text-md lg:text-lg hover:text-[#363b45] transition-colors"
              >
                Craft
              </a>
            </li>
            <li>
              <a
                href="/#experience"
                className="text-[#898d95] font-semibold text-sm md:text-md lg:text-lg hover:text-[#363b45] transition-colors"
              >
                Experience
              </a>
            </li>
            <li>
              <a
                href="/aboutme"
                className={`${highlight ? 'text-[#363b45]' : 'text-[#898d95]'} font-semibold text-sm md:text-md lg:text-lg hover:text-[#363b45] transition-colors`}
              >
                About
              </a>
            </li>
            <li>
              <a
                href="/#contact"
                className="text-[#898d95] font-semibold text-sm md:text-md lg:text-lg hover:text-[#363b45] transition-colors"
              >
                Contact
              </a>
            </li>
          </ul>
        </nav>
        </>
  );
};


