import { Icon } from "@iconify/react";
import { useEffect, useState, useRef } from "react";
import { ScrollTrigger } from "gsap/all";
import { gsap } from "gsap";
import { siteConfig } from "../../data";

export default function Contact({ forwardedRef }) {
  const [buttonText, setButtonText] = useState("SEND MESSAGE");
  const contactSection = useRef(null)
  const apiURL = import.meta.env.VITE_APP_API_URL;

  const sendEmail = async (e) => {
    e.preventDefault();
    setButtonText("SENDING...");

    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());
    const timeoutController = new AbortController();
    const timeout = setTimeout(() => timeoutController.abort(), 15000);

    try {
      if (!apiURL) {
        throw new Error("VITE_APP_API_URL is not configured");
      }

      const res = await fetch(`${apiURL}/send`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: timeoutController.signal,
        body: JSON.stringify(data),
      });
      clearTimeout(timeout);

      if (res.ok) {
        setButtonText("MESSAGE SENT!");
        e.target.reset();
      } else {
        const errorData = await res.json().catch(() => ({}));
        setButtonText(errorData.error || "FAILED");
      }
    } catch (err) {
      clearTimeout(timeout);
      setButtonText("ERROR");
    }

    setTimeout(() => {
      setButtonText("SEND MESSAGE");
    }, 4000);
  };

  return (
    <section
      ref={forwardedRef}
      id="contact"
      className="nav-change py-24 flex flex-col items-center w-screen relative left-[50%] right-[50%] -ml-[50vw] -mr-[50vw] bg-[#0a0a0a] text-white"
      aria-label="contact section"
    >
      <div className="max-w-6xl w-full px-5 md:px-10 lg:px-20">
        
        {/* Header Section */}
        <div className="flex flex-col items-center text-center mb-16 px-4">
          <div className="relative group mb-8">
            <div className="absolute -inset-1 bg-secondary-600 rounded-full blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
            <div className="relative w-32 h-32 md:w-40 md:h-40 overflow-hidden rounded-full border-2 border-secondary-600/30">
              <img 
                src={siteConfig.profileImage} 
                alt={siteConfig.name} 
                className="w-full h-full object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-500 hover:scale-110"
              />
            </div>
          </div>

          <div className="flex items-center gap-2 px-4 py-1.5 bg-secondary-900/40 border border-secondary-600/30 rounded-full mb-6 relative">
            <Icon icon="lucide:message-square" className="text-secondary-600 w-4 h-4" />
            <span className="text-secondary-600 text-xs font-semibold uppercase tracking-widest">Communication</span>
          </div>
          
          <h2 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
            Let's <span className="text-secondary-600 italic">Connect</span>
          </h2>
          
          <p className="max-w-2xl text-secondary-400 font-light text-lg leading-relaxed">
            Have a project in mind or just want to say hi? I'm always open to discussing new opportunities and creative ideas.
          </p>
        </div>

        {/* Content Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          
          {/* Left: Message Form */}
          <div className="lg:col-span-7 border border-secondary-600/20 rounded-3xl p-8 md:p-12 bg-secondary-900/10 backdrop-blur-sm">
            <div className="mb-10">
              <h3 className="text-2xl font-semibold mb-2">Send a Message</h3>
              <p className="text-secondary-500 text-sm">I'll get back to you within 24 hours.</p>
            </div>

            <form onSubmit={sendEmail} className="space-y-8">
              <div className="space-y-2">
                <label htmlFor="name" className="text-[10px] uppercase font-bold tracking-[0.2em] text-secondary-600 flex items-center gap-2">
                   <Icon icon="lucide:user" className="w-3 h-3" />
                   Your Name
                </label>
                <input 
                  type="text" id="name" name="name" required
                  className="w-full bg-[#111] border border-secondary-600/20 rounded-xl px-5 py-4 focus:outline-none focus:border-secondary-600/50 transition-colors text-white placeholder-secondary-700" 
                  placeholder="your name"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="email" className="text-[10px] uppercase font-bold tracking-[0.2em] text-secondary-600 flex items-center gap-2">
                   <Icon icon="lucide:mail" className="w-3 h-3" />
                   Your Email
                </label>
                <input 
                  type="email" id="email" name="email" required
                  className="w-full bg-[#111] border border-secondary-600/20 rounded-xl px-5 py-4 focus:outline-none focus:border-secondary-600/50 transition-colors text-white placeholder-secondary-700" 
                  placeholder="yourname@gmail.com"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-[10px] uppercase font-bold tracking-[0.2em] text-secondary-600 flex items-center gap-2">
                   <Icon icon="lucide:message-circle" className="w-3 h-3" />
                   Your Message
                </label>
                <textarea 
                  id="message" name="message" rows="5" required
                  className="w-full bg-[#111] border border-secondary-600/20 rounded-xl px-5 py-4 focus:outline-none focus:border-secondary-600/50 transition-colors text-white placeholder-secondary-700 resize-none" 
                  placeholder="Tell me about your project..."
                />
              </div>

              <button 
                type="submit"
                className="w-full bg-[#0a0a0a] border border-secondary-600/30 rounded-full py-4 text-xs font-bold tracking-[0.3em] uppercase hover:bg-secondary-600 hover:text-white transition-all duration-300 flex items-center justify-center gap-2 group shadow-lg"
              >
                {buttonText} 
                <Icon icon="lucide:send" className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </div>

          {/* Right: Direct Contact */}
          <div className="lg:col-span-5 flex flex-col space-y-12 py-6">
            
            <div className="space-y-6">
              <h3 className="text-secondary-600 text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                <Icon icon="lucide:navigation" className="w-4 h-4" />
                Direct Contact
              </h3>
              
              <div className="space-y-4">
                <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-5 p-5 bg-secondary-900/10 border border-secondary-600/10 rounded-2xl hover:border-secondary-600/30 transition-all group">
                  <div className="w-12 h-12 rounded-xl bg-secondary-600/10 flex items-center justify-center text-secondary-600 group-hover:bg-secondary-600 group-hover:text-white transition-colors">
                    <Icon icon="lucide:mail" className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase text-secondary-600 tracking-widest font-bold mb-1">Email</p>
                    <p className="font-medium text-white">{siteConfig.email}</p>
                  </div>
                </a>

                <a href={`tel:${siteConfig.phone}`} className="flex items-center gap-5 p-5 bg-secondary-900/10 border border-secondary-600/10 rounded-2xl hover:border-secondary-600/30 transition-all group">
                  <div className="w-12 h-12 rounded-xl bg-secondary-600/10 flex items-center justify-center text-secondary-600 group-hover:bg-secondary-600 group-hover:text-white transition-colors">
                    <Icon icon="lucide:phone" className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase text-secondary-600 tracking-widest font-bold mb-1">Phone</p>
                    <p className="font-medium text-white">+{siteConfig.phone}</p>
                  </div>
                </a>

                <div className="flex items-center gap-5 p-5 bg-secondary-900/10 border border-secondary-600/10 rounded-2xl">
                  <div className="w-12 h-12 rounded-xl bg-secondary-600/10 flex items-center justify-center text-secondary-600">
                    <Icon icon="lucide:map-pin" className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase text-secondary-600 tracking-widest font-bold mb-1">Location</p>
                    <p className="font-medium text-white">{siteConfig.location}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-secondary-600 text-xs font-bold uppercase tracking-widest flex items-center gap-2 text-[10px]">
                Social Presence
              </h3>
              
              <div className="flex gap-4">
                <a href={siteConfig.social.github} target="_blank" rel="noreferrer" className="w-14 h-14 rounded-2xl bg-secondary-900/20 border border-secondary-600/20 flex items-center justify-center text-white hover:bg-secondary-600 hover:border-secondary-600 transition-all duration-300">
                  <Icon icon="lucide:github" className="w-6 h-6" />
                </a>
                <a href={siteConfig.social.linkedin} target="_blank" rel="noreferrer" className="w-14 h-14 rounded-2xl bg-secondary-900/20 border border-secondary-600/20 flex items-center justify-center text-white hover:bg-secondary-600 hover:border-secondary-600 transition-all duration-300">
                  <Icon icon="lucide:linkedin" className="w-6 h-6" />
                </a>
                <a href={`mailto:${siteConfig.email}`} target="_blank" rel="noreferrer" className="w-14 h-14 rounded-2xl bg-secondary-900/20 border border-secondary-600/20 flex items-center justify-center text-white hover:bg-secondary-600 hover:border-secondary-600 transition-all duration-300">
                  <Icon icon="lucide:mail" className="w-6 h-6" />
                </a>
              </div>
            </div>

            <div className="pt-4">
              <a 
                href={siteConfig.resume} 
                download="Vaishnavi_Resume.pdf"
                rel="noreferrer"
                className="inline-flex items-center gap-3 px-8 py-4 bg-secondary-900/10 border border-secondary-600/30 rounded-2xl text-secondary-600 font-bold uppercase tracking-widest text-[10px] hover:bg-secondary-600 hover:text-white transition-all group"
              >
                <Icon icon="lucide:download" className="w-4 h-4 group-hover:animate-bounce" />
                Download Resume
              </a>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
