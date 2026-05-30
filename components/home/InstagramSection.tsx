export default function InstagramSection() {
  return (
    <section className="py-24 bg-[#FAF7F2]">

      <div className="max-w-4xl mx-auto px-6 text-center">

        <p className="uppercase tracking-[3px] text-[#D4AF37] text-sm mb-3">
          Social Gallery
        </p>

        <h2 className="text-4xl md:text-5xl font-serif text-gray-900 mb-5">
          Follow Our Events
        </h2>

        <p className="text-gray-600 max-w-2xl mx-auto mb-10">
          Explore our latest decoration setups, wedding highlights,
          birthday celebrations and DJ events.
        </p>

       <a
  href="https://www.instagram.com/mk_events_wgl/"
  target="_blank"
  rel="noopener noreferrer"
  className="
    inline-flex
    items-center
    justify-center
    px-10
    py-4
    bg-[#D4AF37]
    text-white
    rounded-2xl
    font-medium
    hover:opacity-90
    transition
  "
>
  Visit Instagram
</a>

      </div>

    </section>
  );
}