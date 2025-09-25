"use client";

import React from "react";
import Image from "next/image";

type Testimonial = {
  id: number;
  text: string;
  name: string;
  role: string;
  company: string;
  image: string;
};

const testimonials: Testimonial[] = [
  {
    id: 1,
    text: "Samuel is a brilliant machine learning and software engineer with vast knowledge of algorithms and their implementation. A team player with willingness to assist and a servant leader.",
    name: "Rosemary Nwosu-Ihueze",
    role: "Machine Learning and UX",
    company: "",
    image: "https://media.licdn.com/dms/image/v2/C4E03AQHpjMGy3mtWHg/profile-displayphoto-shrink_800_800/profile-displayphoto-shrink_800_800/0/1658363584502?e=1761782400&v=beta&t=PgmE49TFZB8DiZ57W_AOuIrqx4kKkTo3dB15jepZEP4", // place inside public/ folder
  },
  {
    id: 2,
    text: "Working with Ayo is always amazing. He takes his time to break the problem down and develop a concrete problem statement before trying to solve. When he's present his solution, you can be sure the problem has been solved and the course of the solution is transparent. He's made the DS workflow a lot more interesting than before we met...",
    name: "Temitayo Adejuyigbe",
    role: "Senior Data Scientist/Senior AI Engineer",
    company: "Periculum",
    image: "https://media.licdn.com/dms/image/v2/C4D03AQHNFOmKr_IINA/profile-displayphoto-shrink_400_400/profile-displayphoto-shrink_400_400/0/1575313094399?e=1761782400&v=beta&t=WU0R90dv43ZygymuyaVI8yc0WlcfBqZ7ye9NzBCcfJA",
  },
  {
    id: 3,
    text: "Mr. Ayo Samuel is mannered and rightly organized Data professional and Economist. Throughout the times I've worked with Mr. Ayo, he has constantly expounded strong leadership capabilities with no fringes at all. Mr. Ayo is straight from the shoulder and definitely makes a great team player.",
    name: "Anosike Chimobi Nice",
    role: "Co-Founder @ Dora",
    company: "UseDora",
    image: "https://media.licdn.com/dms/image/v2/D4D03AQHVqIhYD9yOCQ/profile-displayphoto-scale_400_400/B4DZlKrx8FGsAg-/0/1757894619496?e=1761782400&v=beta&t=d9Rmhx7qs3RJsQAHFHic9xqtFUr1KIZoExI-eKEYTWI",
  },
];

const TestimonialsSection: React.FC = () => {
  return (
    <section className="">
      <div className="flex flex-col md:flex-row justify-center gap-6 px-4 text-left">
        {testimonials.map((t, idx) => (
          <div
            key={t.id}
            className={`
              max-w-sm p-6 bg-white rounded-2xl shadow-md 
              transition-transform duration-300
              ${idx === 0 ? "-rotate-3" : idx === 2 ? "rotate-3" : ""}
            `}
          >
            <p className="text-gray-700 text-sm leading-relaxed mb-4">{t.text}</p>

            <div className="flex items-center gap-3">
              <Image
                src={t.image}
                alt={t.name}
                width={40}
                height={40}
                className="rounded-full object-cover"
              />
              <div>
                <p className="font-semibold text-gray-900 text-sm">{t.name}</p>
                <p className="text-xs text-gray-500">
                  {t.role} • {t.company}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TestimonialsSection;
