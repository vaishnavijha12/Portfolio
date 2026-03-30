export default function Projects({ name, img, alt, type, link, year, tools, priority = false }) {
  return (
    <div className="flex flex-col gap-6">
      {/* Image Container with strict height control */}
      <div className="group overflow-hidden rounded-2xl bg-secondary-900/10 w-full max-h-[500px]">
        <img
          src={img}
          alt={alt}
          className="w-full h-auto block object-cover transition-transform duration-700 group-hover:scale-105"
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
        />
      </div>

      {/* Content Container */}
      <div>
      <div className="flex gap-3 mb-4 flex-wrap">
          <span className="px-4 py-1.5 border border-secondary-600/40 rounded-full text-secondary-500 text-sm font-light">
            {year}
          </span>
          <span className="px-4 py-1.5 border border-secondary-600/40 rounded-full text-secondary-500 text-sm font-light">
            {tools}
          </span>
        </div>

        <h3 className="text-[26px] leading-tight font-medium uppercase text-white tracking-tight mb-1">
          {name}
        </h3>
        <p className="text-secondary-400 font-light text-lg">
          {type}
        </p>
      </div>
    </div>
  );
}
