import React from "react";
import { LuTerminal, LuBox, LuCloud, LuLayers, LuRepeat, LuDatabase, LuMonitor, LuServer } from "react-icons/lu";
import { technicalSkills } from "@/data";
import { Button } from "./ui/MovingBorders";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  "System Operations": LuTerminal,
  "Containerization": LuBox,
  "Cloud Providers/Platforms": LuCloud,
  IaC: LuLayers,
  "CI/CD": LuRepeat,
  "Database systems": LuDatabase,
  Monitoring: LuMonitor,
  "Backend Frameworks": LuServer,
};

const TechnicalSkills = () => {
return (
    <div className="py-20 w-full" id="skills">
      <h1 className="heading">
        My <span className="text-purple">Technical Skills</span>
      </h1>

      {/* التعديل هنا: grid-cols-1 للموبايل، sm:grid-cols-2 للتابلت، و lg:grid-cols-4 للديسكتوب */}
      <div className="w-full mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 max-w-5xl mx-auto px-5">
        {technicalSkills.map((card) => {
          const Icon = iconMap[card.title] || LuTerminal;
          return (
            <Button
              key={card.id}
              duration={Math.floor(Math.random() * 10000) + 10000}
              borderRadius="1rem"
              className="flex-1 text-white border-neutral-200 dark:border-slate-800 w-full lg:aspect-square min-h-[160px]"
            >
              <div className="flex flex-col items-center justify-center p-4 w-full h-full text-center">
                <span className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-full bg-slate-900/70 text-purple shadow-[0_0_15px_rgba(203,172,249,0.2)]">
                  <Icon className="h-7 w-7" />
                </span>
                
                <div className="flex flex-col">
                  <h1 className="text-base md:text-lg font-bold text-white">
                    {card.title}
                  </h1>
                  <p className="text-[#bec1dd] mt-2 text-xs md:text-sm font-normal leading-relaxed">
                    {card.desc}
                  </p>
                </div>
              </div>
            </Button>
          );
        })}
      </div>
    </div>
  );
};
export default TechnicalSkills;