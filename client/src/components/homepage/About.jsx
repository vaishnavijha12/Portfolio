import { useEffect, useRef } from "react";
import { ScrollTrigger } from "gsap/all";
import { gsap } from "gsap";
import Heading from "../ui/Heading";
import { siteConfig } from "../../data";

export default function About() {
  const profile = useRef(null);
  const aboutSection = useRef(null);
  const heading = useRef(null);
  const body = useRef(null);

  useEffect(() => {
    ScrollTrigger.create({
      trigger: aboutSection.current,
      start: "top 20%",
      // markers: true,
      animation: gsap
        .timeline()
        .to(
          heading.current,
          { opacity: 1, y: 0, ease: "power4.out", duration: 1.25 },
          0
        )
        .to(
          body.current,
          { opacity: 1, y: 0, ease: "power4.out", duration: 1.25 },
          0.2
        ),

      toggleActions: "play none none none",
    });
    ScrollTrigger.refresh();
  }, [aboutSection]);

  return (
    <section ref={aboutSection} aria-label="about me">
      <Heading title="about me" />
      <div className="mt-10 flex flex-col items-start gap-8 md:flex-row lg:gap-10 ">
        <div className="top-28 overflow-hidden rounded-md md:sticky md:w-1/2">
          <img
            ref={profile}
            loading="lazy"
            className="aspect-square h-auto w-full rounded-md object-cover object-center md:aspect-auto"
            src={siteConfig.profileImage} 
            width="600"
            height="800"
            alt="portrait image of Kumari Vaishnavi posing at an event"
          />
        </div>
        <div className="top-20 sm:sticky md:top-28 lg:top-32 md:w-1/2">
          <div className="w-full space-y-4 2xl:space-y-10">
            <h3
              ref={heading}
              className="translate-y-10 text-heading-3 2xl:text-7xl font-semibold leading-tight opacity-0 whitespace-nowrap"
            >
              Meet The Developer
            </h3>
            <p ref={body} className=" translate-y-10 text-body-2 2xl:text-2xl opacity-0">
              I am Kumari Vaishnavi, a passionate Full Stack Web Developer and a B.Tech Computer Science Engineering student.
              <br />
              I specialize in building responsive and scalable web applications using modern technologies like React.js, Node.js, Express, and MongoDB. I have hands-on experience in developing user-friendly interfaces and robust backend systems.
              <br />
              I am also interested in open-source contributions and leveraging AI to build smarter and more efficient solutions.
              <br />
              I am always eager to learn new technologies, solve real-world problems, and contribute to impactful projects.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
