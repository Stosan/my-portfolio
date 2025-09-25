import Image from "next/image";
import Link from "next/link";
import "../app/globals.css";
import ContactSection from "@/app/components/footer";
import Header from "@/app/components/header";

export default function About() {
  return (
    <div className="min-h-screen bg-[#eaecee] relative overflow-hidden font-figtree tracking-tighter">
      {/* Background decorative elements */}
      <div className="absolute top-20 right-20 w-32 h-32 bg-white rounded-full opacity-50 blur-sm"></div>
      <div className="absolute top-40 right-80 w-16 h-16 bg-gray-300 rounded-lg opacity-60"></div>
      <div className="absolute bottom-40 left-20 w-20 h-20 bg-gray-200 rounded-full opacity-40"></div>

      {/* Main content container */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-8">
        <Header highlight={true} />
        {/* Main content */}
        <div className="max-w-6xl border-l-2 border-dashed border-[#dddddd] px-1 lg:px-28">
          <div className="max-w-7xl border-l-2 border-b-2 border-dashed border-[#dddddd] pr-6 lg:pr-28 pl-0">
            <div className="text-center pt-36">
              <section className="flex items-center text-left">
                <div className="max-w-4xl mx-auto pl-12 lg:pl-24">
                  <h1 className="text-7xl font-extrabold text-[#363b45]">
                    Samuel
                  </h1>
                  <h1 className="text-7xl font-extrabold text-[#363b45]">
                    Kehinde Ayo
                  </h1>

                  <h2 className="mt-8 text-sm tracking-widest text-gray-500 uppercase">
                    Who is Sam Ayo?
                  </h2>
                  <div className="mt-4 text-[#707484] space-y-6 leading-relaxed text-lg">
                    <p>
                    Machine Learning & Artificial Intelligence Engineer, Data Scientist, and Senior Software Engineer with over a 7+ years of experience architecting and deploying enterprise-scale production machine learning systems, data products, and multi-agent AI solutions. Skilled in integrating advanced LLMs, causal modeling, and intelligent automation into business processes, delivering measurable impact across industries such as Media & Advertising, IoT, Retail, and Energy.

                    </p>
                    <p>
                    Owing to my career traction beginning from software engineering, I have proficiency in Python, Golang, C++, and NodeJS, with a proven track record of designing scalable APIs, multi-layered architectures, and high-performance backend systems. Recognized as a 3-time AI hackathon winner, leading cross-functional teams to build solutions under tight timelines while achieving top results.
                    </p>
                    <p>
                    

Delivered over 40 major projects, including custom transformer models, predictive analytics pipelines, and data-driven decision platforms, consistently improving efficiency, reducing operational costs, and creating new revenue opportunities.

Invited speaker at the Nigeria Computer Society and the Microsoft Student Learn Community, where I shared insights on AI-driven business transformation and practical adoption strategies. Guided by values of excellence, impact, and adaptability, I focus on building systems that don’t just scale—but shape the future of intelligent technology.
                    </p>
                  </div>
                </div>
              </section>
              <div
                id="contact"
                className=" border-t-2 border-b-2 border-dashed border-[#dddddd] py-6 mb-6 mt-12 "
              >
                <div className="pl-12">
                <div className="text-[#363b45] text-left text-sm tracking-wider mb-4 uppercase">
                  My Strongest Traits{" "}
                </div>
           
                <div className="flex items-center justify-between">
                  <h4 className="text-md md:text-md lg:text-lg text-[#898d95]">
                  My strongest trait is in translating business value into intelligent systems 🤖 that inturn drives measurable impact. I combine business vision, technical mastery, and leadership clarity to design multi-agent platforms that streamline operations, prevent fraud, and drive measurable impact. From orchestrating AI agents, predictive risk models, and scalable backends 🛠️ to aligning teams around innovation and customer value 🎯, I unify complexity into one seamless, intelligent ecosystem ⚡.
                  </h4>
                  <div className="relative mr-50">
                      <div className="absolute -bottom-[12px] -left-[222px] bg-[#707484] rounded-full h-[6px] w-[6px]"></div>
                    </div>
                </div>
                </div>
              </div>
              <div className="pl-12">
                <ContactSection />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
