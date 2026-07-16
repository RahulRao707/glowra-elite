export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">

      <div className="absolute inset-0 bg-gradient-to-b from-black via-zinc-950 to-black"></div>

      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-yellow-500/10 blur-[140px] rounded-full"></div>

      <div className="relative z-10 max-w-5xl mx-auto text-center px-6">

        <p className="uppercase tracking-[8px] text-yellow-400 font-semibold">
          Premium Acrylic Neon Posters
        </p>

        <h1 className="mt-6 text-6xl md:text-8xl font-black text-white leading-none">
          LIGHT UP
          <br />
          <span className="text-yellow-400">
            YOUR SPACE
          </span>
        </h1>

        <p className="mt-8 text-zinc-400 text-xl max-w-3xl mx-auto leading-9">
          Anime. Gaming. Movies. Custom Designs.
          Crafted with premium acrylic and brilliant neon lighting for the ultimate room aesthetic.
        </p>

       <div className="flex flex-col sm:flex-row justify-center gap-5 mt-12">

  <a
    href="#products"
    className="bg-yellow-400 text-black px-8 py-4 rounded-xl font-bold hover:scale-105 hover:shadow-2xl hover:shadow-yellow-500/40 transition-all duration-300"
  >
    Shop Collection
  </a>

  <a
    href="https://wa.me/923224204334"
    target="_blank"
    rel="noreferrer"
    className="border-2 border-yellow-400 text-yellow-400 px-8 py-4 rounded-xl font-bold hover:bg-yellow-400 hover:text-black hover:shadow-2xl hover:shadow-yellow-500/30 transition-all duration-300"
  >
    Custom Order
  </a>

</div>
      </div>

    </section>
  );
}