"use client";
import { FaLocationArrow } from "react-icons/fa6";
import { projects } from "@/data";
import { PinContainer } from "./ui/Pin";

const RecentProjects = () => {
  return (
    <div id="projects" className="py-20">
      <h1 className="heading">
        A small selection of{" "}
        <span className="text-purple">recent projects</span>
      </h1>
      {/* التعديل الأول: كبرنا الـ gap في الموبايل لـ gap-16 عشان ندي مساحة كافية */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-6 p-4 mt-16">
        {projects.map((item) => (
          <div
            // 2. قللنا الطول هنا لـ h-[22rem] بدل h-[25rem] عشان يلم على الكارت
            className="flex items-center justify-center w-full h-[22rem] sm:h-[28rem] lg:h-[30rem]"
            key={item.id}
          >
           <PinContainer title={item.link} href={item.link}>
              <div className="relative flex items-center justify-center w-full max-w-[18rem] overflow-hidden aspect-square mb-4">
                <div
                  className="relative w-full h-full overflow-hidden lg:rounded-3xl"
                  style={{ backgroundColor: "#13162D" }}
                >
                  <img src="/bg.png" alt="bgimg" />
                </div>
                <img
                  src={item.img}
                  alt="cover"
                  className="z-10 absolute bottom-0"
                />
              </div>

              <h1 className="font-bold lg:text-lg md:text-base text-sm line-clamp-1 mt-2">
                {item.title}
              </h1>

              <p
                className="lg:text-sm md:text-xs text-[11px] font-light line-clamp-2"
                style={{
                  color: "#BEC1DD",
                  margin: "1vh 0",
                }}
              >
                {item.des}
              </p>

              <div className="flex items-center justify-between mt-5 mb-3">
                <div className="flex items-center">
                  {item.iconLists.map((icon, index) => (
                    <div
                      key={index}
                      className="border border-white/[.2] rounded-full bg-black lg:w-10 lg:h-10 w-8 h-8 flex justify-center items-center"
                      style={{
                        transform: `translateX(-${5 * index + 2}px)`,
                      }}
                    >
                      <img src={icon} alt="icon5" className="p-2" />
                    </div>
                  ))}
                </div>

                <div className="flex justify-center items-center">
                  {/* التعديل التالت: ضفنا whitespace-nowrap وصغرنا الخط سنة عشان الكلمة ماتتكسرش */}
                  <p className="flex text-[10px] md:text-xs text-purple whitespace-nowrap">
                    Check Live Site
                  </p>
                  <FaLocationArrow className="ms-2" color="#CBACF9" />
                </div>
              </div>
            </PinContainer>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentProjects;