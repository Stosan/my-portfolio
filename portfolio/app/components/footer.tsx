"use client";

import React from "react";
import Link from "next/link";
import {
  Mail,
  Linkedin,
  Github,
  Globe,
  Twitter,
} from "lucide-react";

type SocialLink = {
  id: number;
  icon: React.ElementType;
  href: string;
};

const socialLinks: SocialLink[] = [
  { id: 1, icon: Mail, href: "mailto:your@email.com" },
  { id: 2, icon: Linkedin, href: "https://linkedin.com/in/sam-ayo" },
  { id: 3, icon: Github, href: "https://github.com/Stosan" },
  { id: 4, icon: Twitter, href: "https://x.com/officialsamayo" },
  { id: 5, icon: Globe, href: "https://yourwebsite.com" },
];

const ContactSection: React.FC = () => {
  return (
    <section className="py-16">
      <div className="max-w-3xl mx-auto px-6">
        {/* Subtitle */}
        <p className="text-sm uppercase tracking-widest text-gray-500 mb-3 text-left">
          Reach out and get in touch
        </p>

        {/* Main heading */}
        <h2 className="text-3xl md:text-4xl font-semibold text-[#4b525f] leading-snug mb-8 text-left">
          Contact me, and let's create magical projects together!
        </h2>

        {/* Social header */}
        <p className="text-sm uppercase tracking-widest text-gray-500 mb-4 text-left">
          Or catchup with what I'm doing on
        </p>

        {/* Social icons */}
        <div className="flex items-center gap-4">
          {socialLinks.map(({ id, icon: Icon, href }) => (
            <Link
              key={id}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 flex items-center justify-center rounded-full border border-gray-300 text-gray-600 hover:bg-gray-800 hover:text-white transition-colors"
            >
              <Icon size={18} />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
