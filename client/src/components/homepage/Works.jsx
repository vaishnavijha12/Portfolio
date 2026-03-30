import { Link } from "react-router-dom";
import { projects } from "../../data";
import Projects from "../ui/Projects";
import Heading from "../ui/Heading";

export default function Works({ forwardedRef }) {
  return (
    <section
      ref={forwardedRef}
      id="works"
      className="nav-change py-16 flex flex-col items-center"
      aria-label="projects"
    >
      <Heading title="PROJECT" />
      <div className="max-w-6xl w-full px-4 mt-10">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
        {/* Featured Project - Full Width */}
        {projects[0] && (
          <div className="col-span-1 md:col-span-12">
            <Link to={`/projects/${projects[0].slug}`} aria-label={`View project: ${projects[0].name}`}>
              <Projects
                link={projects[0].link}
                img={projects[0].image}
                alt={projects[0].name}
                name={projects[0].name}
                type={projects[0].type}
                year={projects[0].year}
                tools={projects[0].tools.join(" • ")}
                priority={true}
              />
            </Link>
          </div>
        )}
        
        {/* Project Grid - Tight & Balanced */}
        {projects[1] && (
          <div className="col-span-1 md:col-span-6">
            <Link to={`/projects/${projects[1].slug}`} aria-label={`View project: ${projects[1].name}`}>
              <Projects
                link={projects[1].link}
                img={projects[1].image}
                alt={projects[1].name}
                name={projects[1].name}
                type={projects[1].type}
                year={projects[1].year}
                tools={projects[1].tools.join(" • ")}
              />
            </Link>
          </div>
        )}
        
        {projects[2] && (
          <div className="col-span-1 md:col-span-6">
            <Link to={`/projects/${projects[2].slug}`} aria-label={`View project: ${projects[2].name}`}>
              <Projects
                link={projects[2].link}
                img={projects[2].image}
                alt={projects[2].name}
                name={projects[2].name}
                type={projects[2].type}
                year={projects[2].year}
                tools={projects[2].tools.join(" • ")}
              />
            </Link>
          </div>
        )}
        
        {projects[3] && (
          <div className="col-span-1 md:col-span-6">
            <Link to={`/projects/${projects[3].slug}`} aria-label={`View project: ${projects[3].name}`}>
              <Projects
                link={projects[3].link}
                img={projects[3].image}
                alt={projects[3].name}
                name={projects[3].name}
                type={projects[3].type}
                year={projects[3].year}
                tools={projects[3].tools.join(" • ")}
              />
            </Link>
          </div>
        )}
        
        {projects[4] && (
          <div className="col-span-1 md:col-span-6">
            <Link to={`/projects/${projects[4].slug}`} aria-label={`View project: ${projects[4].name}`}>
              <Projects
                link={projects[4].link}
                img={projects[4].image}
                alt={projects[4].name}
                name={projects[4].name}
                type={projects[4].type}
                year={projects[4].year}
                tools={projects[4].tools.join(" • ")}
              />
            </Link>
          </div>
        )}
      </div>
    </div>
  </section>
  );
}
