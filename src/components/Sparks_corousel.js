import { useState, useEffect } from "react";

const slides = [
  {
    title: "Teen Do Paanch",
    tag: "Sparks Original",
    year: "2021",
    certificate: "UA",
    episodes: "8 Episodes",
    language: "Hindi",
    description:
      "A light-hearted comedy about two fathers raising their kids in a chaotic world.",
    genres: ["Comedy", "Family"],
    image:
      "https://image.tmdb.org/t/p/w500/8QVDXDiOGHRcAD4oM6MXjE0zKpB.jpg",
    type: "sparks",
  },
  {
    title: "Thukra Ke Mera Pyaar",
    tag: "Sparks Original",
    year: "2022",
    certificate: "UA",
    episodes: "10 Episodes",
    language: "Hindi",
    description:
      "A romantic drama exploring heartbreak, ego, and second chances.",
    genres: ["Romance", "Drama"],
    image:
      "https://image.tmdb.org/t/p/w500/7sH6QxFq8dMZkT0yUeR9z1A5kLp.jpg",
    type: "sparks",
  },
  {
    title: "Love in Lockdown",
    tag: "Youth Special",
    year: "2020",
    certificate: "UA",
    episodes: "6 Episodes",
    language: "Hindi",
    description:
      "A young couple struggles to keep their relationship alive during lockdown.",
    genres: ["Romance", "Comedy"],
    image:
      "https://image.tmdb.org/t/p/w500/6m8fR5YcZ0kT1QpW2eL9xV3aBnC.jpg",
    type: "sparks",
  }
];

export default function SparksCarousel() {

  const [current, setCurrent] = useState(0);
  const [thumbStart, setThumbStart] = useState(0);

  const visibleCount = 4;

  const nextThumb = () => {
    if (thumbStart + visibleCount < slides.length) {
      setThumbStart(thumbStart + 1);
    }
  };

  const prevThumb = () => {
    if (thumbStart > 0) {
      setThumbStart(thumbStart - 1);
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent(prev =>
        prev === slides.length - 1 ? 0 : prev + 1
      );
    }, 6000);

    return () => clearInterval(interval);
  }, []);

  const slide = slides[current];

  return (
    <div className="relative w-full h-[70vh] md:h-[85vh] overflow-hidden bg-[#0f1014] text-white">

      {/* Background */}
      <img
        src={slide.image}
        alt={slide.title}
        className="absolute inset-0 w-full h-full object-cover scale-105 transition-all duration-[6000ms]"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/90 to-black/20" />

      {/* LEFT CONTENT */}
      <div className="absolute left-6 md:left-16 lg:left-24 bottom-16 md:bottom-28 max-w-[90%] md:max-w-xl space-y-3 z-10">

        <h1 className="text-2xl md:text-4xl font-serif tracking-wide">
          {slide.title}
        </h1>

        <p className="text-blue-400 text-sm md:text-[16px] font-semibold">
          {slide.tag}
        </p>

        <div className="flex flex-wrap items-center gap-2 text-gray-300 font-semibold text-xs md:text-[15px]">
          <span>{slide.year}</span>
          <span>•</span>
          <span>{slide.certificate}</span>
          <span>•</span>
          <span>{slide.episodes}</span>
          <span>•</span>
          <span>{slide.language}</span>
        </div>

        <p className="text-gray-300 text-sm md:text-[15px] font-[500] leading-relaxed my-4 md:my-6 max-w-[420px]">
          {slide.description}
        </p>

        <div className="flex flex-wrap gap-2 text-gray-300 text-sm md:text-[15px] font-semibold">
          {slide.genres.map((genre, i) => (
            <span key={i}>
              {genre}
              {i !== slide.genres.length - 1 && " |"}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-4 md:gap-6 pt-4">

          <button
            className="
            px-8 md:px-10 py-2 md:py-3
            rounded-xl text-white font-semibold text-sm md:text-lg
            bg-gradient-to-r from-blue-800 to-pink-500
            hover:scale-105 transition duration-300 shadow-xl"
          >
            ▶ Watch Now
          </button>

          <button
            className="
            w-10 h-10 md:w-14 md:h-14
            rounded-xl bg-white/10 backdrop-blur-md
            flex items-center justify-center
            text-xl md:text-3xl
            hover:bg-white/20 transition"
          >
            +
          </button>

        </div>
      </div>

      {/* THUMBNAILS */}
      <div className="absolute bottom-4 md:bottom-10 right-4 md:right-16 flex items-center gap-3 z-20">

        <button
          onClick={prevThumb}
          className="text-white w-8 h-8 md:w-10 md:h-10 flex items-center justify-center"
        >
          ❮
        </button>

        <div className="flex gap-2 p-2 md:p-3">

          {slides
            .slice(thumbStart, thumbStart + visibleCount)
            .map((item, index) => {

              const realIndex = thumbStart + index;

              return (
                <div
                  key={realIndex}
                  onClick={() => setCurrent(realIndex)}
                  className={`relative
                  w-[60px] md:w-[80px]
                  h-[40px] md:h-[50px]
                  rounded-sm overflow-hidden cursor-pointer
                  transition-all duration-300
                  ${
                    realIndex === current
                      ? "scale-110 border-2 border-white"
                      : "opacity-60 hover:opacity-100"
                  }`}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              );

            })}
        </div>

        <button
          onClick={nextThumb}
          className="text-white w-8 h-8 md:w-10 md:h-10 flex items-center justify-center"
        >
          ❯
        </button>

      </div>

    </div>
  );
}