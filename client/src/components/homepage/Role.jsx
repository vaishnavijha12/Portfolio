
export default function Role({forwardedRef}) {
  return (
    <section ref={forwardedRef} id="about" className="select-none flex my-20 md:my-[12%] py-10 flex-col items-center justify-center overflow-hidden nav-change" aria-label="">
      <div className="flex w-full items-center space-x-20">
        <h2 className="text-5xl md:text-6xl lg:text-7xl font-medium text-secondary-400 leading-[1.25em] md:leading-[1.08em]">
        Building cool stuff, breaking things, fixing them — and learning along the way.
        </h2>
      </div>
    </section>
  );
}
