import Image from "next/image";
import Link from "next/link";
import ProjectsSection from "./components/projects";
import ExperienceSection from "./components/experience";
import TechStackSection from "./components/techstack";
import TestimonialsSection from "./components/testimonial";
import ContactSection from "./components/footer";
import Header from "./components/header";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#eaecee] relative overflow-hidden font-figtree tracking-tighter md:flex md:flex-row md:justify-center md:items-center md:px-8">
      {/* Background decorative elements */}
      <div className="absolute top-20 right-20 w-32 h-32 bg-white rounded-full opacity-50 blur-sm"></div>
      <div className="absolute top-40 right-80 w-16 h-16 bg-gray-300 rounded-lg opacity-60"></div>
      <div className="absolute bottom-40 left-20 w-20 h-20 bg-gray-200 rounded-full opacity-40"></div>

      {/* Main content container */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-8">
       
<Header highlight={false}/>
        {/* Main content */}
        <div className="max-w-6xl border-l-2 border-dashed border-[#dddddd] px-28">
          <div className="max-w-7xl border-l-2 border-b-2 border-dashed border-[#dddddd] md:pr-28 pl-0">
            <div className="text-center pt-36">
              <div className="pl-18 md:pl-12 px-12 md:px-0">
                <div className="mb-4">
                  <Image
                    src="/sa.jpeg"
                    alt="profile"
                    width={100}
                    height={100}
                    className="object-cover rounded-full"
                  />
                </div>

                {/* Main heading */}
                <div className="mb-12 font-bold">
                  <h4 className="font-bold text-left text-xl md:text-2xl lg:text-[40px] mb-1 leading-tight text-[#6f747e]">
                    Hello there! I'm{" "}
                    <span className="text-[#363b45] font-bold">Sam Ayo,</span>
                  </h4>
                  <div className="text-left text-xl md:text-2xl lg:text-3xl leading-[1.475] text-[#707482]">
                    a{" "}
                    <span className="text-[#363b45] text-xl md:text-2xl lg:text-3xl">
                      Machine Learning & AI Engineer
                    </span>{" "}
                    <span className="text-[#707482]">with a</span> <br />
                    <span className="text-[#363b45] text-xl md:text-2xl lg:text-3xl">
                      Strong background in Software Engineering
                    </span>{" "}
                    <span className="text-[#707482]">who's creating new</span>{" "}
                    <span className="text-[#363b45]">experiences</span>{" "}
                    <span className="text-[#707482]">and pushing</span>{" "}
                    <span className="text-[#363b45]">innovation</span>{" "}
                    <span className="text-[#707482]">in</span>{" "}
                    <span className="text-xl md:text-2xl lg:text-[36px] text-[#363b45] font-bold">
                      Lagos, Nigeria & everywhere.
                    </span>
                  </div>
                </div>

                {/* Action buttons */}
                <div className="flex items-center justify-cleft space-x-4 mb-4">
                  <button className="bg-gray-800 text-white px-5 py-3 rounded-xl hover:bg-gray-700 transition-colors font-medium inset-shadow-sm inset-shadow-[#717171]">
                    Reach Out
                  </button>
                  <button className="border border-gray-300 text-gray-700 px-5 py-3 rounded-xl hover:bg-gray-50 transition-colors font-medium">
                    Check Resume
                  </button>
                </div>

                {/* Social links */}
                <div id="craft"  className="flex items-center justify-left space-x-8 font-semibold text-[#8d8e92] text-lg md:text-xl lg:text-2xl">
                  <Link
                    target="_blank"
                    href="https://www.linkedin.com/in/sam-ayo"
                    className="hover:text-gray-900 transition-colors"
                  >
                    Linkedin
                  </Link>
                  <Link
                    target="_blank"
                    href="https://www.github.com/Stosan"
                    className="hover:text-gray-900 transition-colors"
                  >
                    Github
                  </Link>
                  <Link
                    target="_blank"
                    href="https://www.sessionize.com/sam-ayo"
                    className="hover:text-gray-900 transition-colors"
                  >
                    Sessionize
                  </Link>
                </div>
              </div>

              {/* My Craft section */}
              <div className=" border-t-2 border-b-2 border-dashed border-[#dddddd] py-6 mb-6 mt-12 ">
                <div className="pl-12">
                  <div className="text-[#363b45] text-left text-sm tracking-wider mb-4 uppercase">
                    MY CRAFT
                  </div>
                  <div className="flex items-center justify-between">
                    <h4 className="text-2xl md:text-3xl lg:text-4xl font-semibold text-[#707484]">
                      Projects
                    </h4>
                    <div className="relative mr-102">
                      <div className="absolute -bottom-[12px] -left-[222px] bg-[#707484] rounded-full h-[6px] w-[6px]"></div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="pl-12 pr-12 lg:pr-1">
                <ProjectsSection />
              </div>

              <div id="experience" className=" border-t-2 border-b-2 border-dashed border-[#dddddd] py-6 mb-6 mt-12 ">
              <div className="pl-12">
                <div className="text-[#363b45] text-left text-sm tracking-wider mb-4 uppercase">
                  Where I have put in value recently{" "}
                </div>
           
                <div className="flex items-center justify-between">
                  <h4 className="text-2xl md:text-3xl lg:text-4xl font-semibold text-[#707484]">
                    My recent experience
                  </h4>
                  <div className="relative mr-50">
                      <div className="absolute -bottom-[12px] -left-[222px] bg-[#707484] rounded-full h-[6px] w-[6px]"></div>
                    </div>
                </div>
             
                </div>
              </div>
              <div className="pl-12 pr-12 lg:pr-1">
                <ExperienceSection />
              </div>
              <div className=" border-t-2 border-b-2 border-dashed border-[#dddddd] py-6 mb-6 mt-12 ">
              <div className="pl-12">
                <div className="text-[#363b45] text-left text-sm tracking-wider mb-4 uppercase">
                  My Tech Stack {" "}
                </div>
           
                <div className="flex items-center justify-between">
                  <h4 className="text-2xl md:text-3xl lg:text-4xl font-semibold text-[#707484]">
                  What technology skills do I have
                  </h4>
                  <div className="relative mr-8">
                      <div className="absolute -bottom-[12px] -left-[222px] bg-[#707484] rounded-full h-[6px] w-[6px]"></div>
                    </div>
                </div>
                </div>
              </div>
              <div className="pl-12 pr-12 lg:pr-1">
                <TechStackSection />
              </div>  
              <div className=" border-t-2 border-b-2 border-dashed border-[#dddddd] py-6 mb-6 mt-12 ">
              <div className="pl-12">
             
                
                </div>
              </div>
              <div className="pl-12">
                <TestimonialsSection />
              </div> 
              <div id="contact" className=" border-t-2 border-b-2 border-dashed border-[#dddddd] py-6 mb-6 mt-12 ">
              <div className="pl-12">
             
                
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
