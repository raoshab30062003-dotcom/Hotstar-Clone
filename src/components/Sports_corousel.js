import { useState, useEffect } from "react";

const slides = [
  {
    title: "India vs Australia - World Cup Final",
    tag: "Live Now",
    year: "2026",
    certificate: "U",
    duration: "3h 45m",
    language: "English",
    description:
      "The ultimate showdown between cricket giants India and Australia in the ICC World Cup Final. Witness history being made.",
    genres: ["Cricket", "International", "World Cup"],
    image:
      "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?q=80&w=1600&auto=format&fit=crop",
  },
  {
    title: "Champions League Final Night",
    tag: "Top Event",
    year: "2026",
    certificate: "U",
    duration: "2h 10m",
    language: "English",
    description:
      "Europe’s biggest football night. Two elite clubs battle under the lights for ultimate glory.",
    genres: ["Football", "UEFA", "Final"],
    image:
      "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?q=80&w=1600&auto=format&fit=crop",
  },
  {
    title: "NBA Playoffs: Game 7 Thriller",
    tag: "Trending",
    year: "2026",
    certificate: "U/A 7+",
    duration: "2h 30m",
    language: "English",
    description:
      "Everything on the line in Game 7. Intensity, buzzer-beaters and playoff drama at its peak.",
    genres: ["Basketball", "NBA", "Playoffs"],
    image:
      "https://images.unsplash.com/photo-1517649763962-0c623066013b?q=80&w=1600&auto=format&fit=crop",
  },
  {
    title: "Wimbledon Finals 2026",
    tag: "Grand Slam",
    year: "2026",
    certificate: "U",
    duration: "3h 05m",
    language: "English",
    description:
      "The world's finest tennis players compete on the legendary grass courts of Wimbledon.",
    genres: ["Tennis", "Grand Slam", "International"],
    image:
      "https://images.unsplash.com/photo-1595433562696-70f15c6a2d06?q=80&w=1600&auto=format&fit=crop",
  },
  {
    title: "Formula 1: Monaco Grand Prix",
    tag: "High Speed",
    year: "2026",
    certificate: "U",
    duration: "1h 50m",
    language: "English",
    description:
      "Precision driving meets luxury streets. Experience the thrill of the Monaco Grand Prix.",
    genres: ["Formula 1", "Racing", "Motorsport"],
    image:
      "https://images.unsplash.com/photo-1502877338535-766e1452684a?q=80&w=1600&auto=format&fit=crop",
  },
];

export default function Sports_Carousel() {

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
          <span>{slide.duration}</span>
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

          <button className="
            px-8 md:px-10 py-2 md:py-3
            rounded-xl text-white font-semibold text-sm md:text-lg
            bg-gradient-to-r from-blue-800 to-pink-500
            hover:scale-105 transition duration-300 shadow-xl">
            ▶ Watch Now
          </button>

          <button className="
            w-10 h-10 md:w-14 md:h-14
            rounded-xl bg-white/10 backdrop-blur-md
            flex items-center justify-center
            text-xl md:text-3xl
            hover:bg-white/20 transition">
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