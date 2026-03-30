import React from 'react';
import { certificates } from '../../data';
import Heading from '../ui/Heading';

export default function Certificates({ forwardedRef }) {
  return (
    <section
      ref={forwardedRef}
      id="certificates"
      className="nav-change py-16 flex flex-col items-center w-full"
      aria-label="certificates"
    >
      <Heading title="CERTIFICATES" />
      
      <div className="max-w-6xl w-full px-4 mt-12">
        {/* Horizontal grid layout for certificates */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {certificates.map((cert, index) => (
            <a 
              key={index}
              href={cert.link}
              target="_blank"
              rel="noreferrer"
              className="group flex flex-col border border-secondary-600/30 rounded-xl overflow-hidden bg-white hover:shadow-lg transition-all duration-300 hover:-translate-y-1 text-left"
              aria-label={`View certificate: ${cert.title}`}
            >
              {/* Image Container */}
              <div className="w-full aspect-[4/3] overflow-hidden bg-[#050505]">
                <img 
                  src={cert.image} 
                  alt={cert.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100"
                  loading="lazy"
                />
              </div>

              {/* Content Container */}
              <div className="flex flex-col flex-grow p-6">
                
                {/* Title */}
                <h3 className="text-xl font-semibold text-secondary-900 tracking-tight mb-1 line-clamp-2">
                  {cert.title}
                </h3>
                
                {/* Organization */}
                <h4 className="text-sm font-medium text-secondary-600 mb-3">
                  {cert.organization}
                </h4>
                
                {/* Description */}
                <p className="text-secondary-600 font-light text-sm line-clamp-2 mb-6">
                  {cert.description}
                </p>
                
                {/* Spacer to push year to bottom if content heights differ */}
                <div className="flex-grow"></div>

                {/* Year Pill */}
                <div className="flex items-center">
                  <span className="px-3 py-1 bg-secondary-100 border border-secondary-600/30 rounded-full text-secondary-800 text-xs tracking-wide font-medium">
                    {cert.year}
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
