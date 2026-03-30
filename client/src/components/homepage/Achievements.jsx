import React from 'react';
import { achievements } from '../../data';
import Heading from '../ui/Heading';

export default function Achievements({ forwardedRef }) {
  return (
    <section
      ref={forwardedRef}
      id="achievements"
      className="nav-change py-24 flex flex-col items-center w-screen relative left-[50%] right-[50%] -ml-[50vw] -mr-[50vw] bg-[#0a0a0a] text-white"
      aria-label="achievements"
    >
      <Heading title="ACHIEVEMENTS" />
      
      <div className="max-w-5xl w-full px-4 mt-20 relative">
        {/* Timeline Center Line */}
        <div className="absolute left-1/2 top-0 bottom-0 w-[2px] bg-secondary-600/20 transform -translate-x-1/2 hidden md:block" />
        <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-secondary-600/0 via-secondary-600 to-secondary-600/0 transform -translate-x-1/2 hidden md:block" />

        <div className="flex flex-col gap-12 md:gap-24">
          {achievements.map((achievement, index) => {
            const isEven = index % 2 === 0;

            return (
              <div key={index} className={`relative flex flex-col md:flex-row items-center w-full ${isEven ? 'md:justify-end' : 'md:justify-start'}`}>
                
                {/* Date Pill (Desktop) - Appears on opposite side */}
                <div className={`hidden md:flex absolute top-6 ${isEven ? 'right-[55%]' : 'left-[55%]'} items-center`}>
                  <div className="px-4 py-2 border border-secondary-600/30 rounded-full flex items-center gap-2 bg-secondary-900/20 backdrop-blur-sm">
                    <svg className="w-4 h-4 text-secondary-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <span className="text-secondary-400 text-xs tracking-wider">{achievement.date}</span>
                  </div>
                </div>

                {/* Timeline Node (Icon) */}
                <div className="absolute left-1/2 transform -translate-x-1/2 top-6 flex items-center justify-center hidden md:flex">
                  <div className="w-10 h-10 rounded-full border border-secondary-600/50 bg-[#0a0a0a] z-10 flex items-center justify-center shadow-[0_0_15px] shadow-secondary-600/50">
                    <svg className="w-5 h-5 text-secondary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 6h8M8 6V4m8 2V4m-8 2H5.5a2.5 2.5 0 000 5H8m8-7h2.5a2.5 2.5 0 010 5H16M12 14v4m-3 0h6" />
                    </svg>
                  </div>
                </div>

                {/* Achievement Card */}
                <div className={`w-full md:w-[45%] border border-secondary-600/30 rounded-2xl p-8 bg-secondary-900/10 hover:bg-secondary-900/20 transition-colors duration-300 relative group`}>
                  
                  {/* Date Pill (Mobile only) */}
                  <div className="flex md:hidden px-3 py-1 border border-secondary-600/30 rounded-full w-fit items-center gap-2 bg-secondary-900/20 mb-4 tracking-wider">
                    <span className="text-secondary-400 text-[10px]">{achievement.date}</span>
                  </div>

                  <h3 className="text-2xl font-bold text-white tracking-tight mb-2">
                    {achievement.title}
                  </h3>
                  
                  <div className="flex items-center gap-2 mb-6">
                    <svg className="w-5 h-5 text-secondary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      {/* Organization Icon */}
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                    <h4 className="text-secondary-600 font-medium">
                      {achievement.organization}
                    </h4>
                  </div>

                  <ul className="space-y-4">
                    {achievement.details.map((detail, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <svg className="w-4 h-4 text-secondary-600 mt-1 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                        <p className="text-secondary-400 font-light leading-relaxed text-sm">
                          {detail}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>

              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
