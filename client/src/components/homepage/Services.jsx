import Heading from "../ui/Heading";
import { skills } from "../../data";

export default function Services() {
  const row1 = skills.skillsList.slice(0, 10);
  const row2 = skills.skillsList.slice(10);

  return (
    <section id="services" className="relative my-[10%] flex flex-col overflow-hidden py-5" aria-label="skills">
      {/* Radial Glow for Depth */}
      <div className="absolute top-0 right-0 h-96 w-96 rounded-full bg-accent-100/5 blur-[120px] pointer-events-none"></div>

      <div className="relative z-10 space-y-10">
        {/* Top Level Heading - Outside Containers */}
        <div className="flex items-center justify-center gap-4 md:gap-8">
          <span className="h-2 w-2 rounded-full bg-[#8a866c]/40"></span>
          <h2 className="text-5xl md:text-[80px] font-medium tracking-[0.2em] text-[#8a866c] uppercase text-center leading-none select-none">
            Skills
          </h2>
          <span className="h-2 w-2 rounded-full bg-[#8a866c]/40"></span>
        </div>

        {/* Outer Container (#ede9dc) */}
        <div className="bg-[#ede9dc] border border-[#d6d2c4]/40 p-4 md:p-8 rounded-[32px] shadow-[0_10px_40px_rgba(0,0,0,0.04)] mx-auto max-w-7xl">
          <div className="space-y-8">
            <div className="space-y-3 px-2 md:px-0">
              <p className="max-w-md xl:max-w-xl text-body-2 2xl:text-2xl text-accent-400 font-medium leading-relaxed">
                Technologies and tools I use to build efficient and scalable applications.
              </p>
              <div className="flex items-center gap-2">
                <div className="relative flex items-center justify-center">
                  <span className="absolute h-3 w-3 rounded-full bg-accent-100/40 blur-[2px] animate-pulse"></span>
                  <span className="relative h-1.5 w-1.5 rounded-full bg-accent-100 shadow-[0_0_8px_rgba(110,110,95,0.4)]"></span>
                </div>
                <p className="text-body-4 2xl:text-xl text-secondary-600 font-semibold tracking-wide">
                  Technologies I work with
                </p>
              </div>
            </div>

            {/* Inner Container for Chips (#e3dfd2) */}
            <div className="bg-[#e3dfd2] border border-[#d6d2c4]/60 p-6 md:p-10 rounded-[24px] shadow-inner space-y-8">
              <div className="pause-on-hover mask-fade relative flex flex-col gap-6">
                {/* Row 1: Scrolling Left */}
                <div className="flex overflow-hidden">
                  <div className="animate-marquee flex gap-4 pr-4">
                    {row1.concat(row1).map((skill, index) => (
                      <div
                        key={index}
                        className="bg-[#f8f6ef] border border-[#d6d2c4] px-6 py-2 rounded-full text-body-3 2xl:text-xl font-medium text-accent-400 shadow-sm hover:scale-105 hover:bg-white hover:border-accent-100/30 transition-all duration-300 cursor-default whitespace-nowrap"
                      >
                        {skill}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Row 2: Scrolling Right */}
                <div className="flex overflow-hidden">
                  <div className="animate-marquee-reverse flex gap-4 pr-4">
                    {row2.concat(row2).map((skill, index) => (
                      <div
                        key={index}
                        className="bg-[#f8f6ef] border border-[#d6d2c4] px-6 py-2 rounded-full text-body-3 2xl:text-xl font-medium text-accent-400 shadow-sm hover:scale-105 hover:bg-white hover:border-accent-100/30 transition-all duration-300 cursor-default whitespace-nowrap"
                      >
                        {skill}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-center pt-2">
          <p className="text-[10px] md:text-sm text-secondary-500 font-bold tracking-[0.3em] uppercase opacity-50">
            Clean UI • Scalable Systems • Modern Stack
          </p>
        </div>
      </div>
    </section>
  );
}
