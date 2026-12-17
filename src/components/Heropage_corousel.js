import { useState, useEffect } from "react";

const slides = [
  {
    title: "The Canterville Ghost",
    tag: "Newly Added",
    year: "2023",
    certificate: "U/A 7+",
    duration: "1h 28m",
    language: "Hindi",
    description:
      "300 years of terror meets modern defiance. An American family moves into a haunted mansion, but Sir Simon De Canterville finds they aren’t so easily spooked.",
    genres: ["Kids", "Animation", "Comedy", "Family"],
    image: "https://picsum.photos/id/1018/1600/900",
  },
  {
    title: "Interstellar",
    tag: "Top Rated",
    year: "2014",
    certificate: "U/A 13+",
    duration: "2h 49m",
    language: "English",
    description:
      "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
    genres: ["Sci-Fi", "Adventure", "Drama"],
    image: "https://picsum.photos/id/1011/1600/900",
  },
  {
    title: "The Witcher",
    tag: "Trending",
    year: "2019",
    certificate: "A",
    duration: "3 Seasons",
    language: "English",
    description:
      "Geralt of Rivia, a solitary monster hunter, struggles to find his place in a world full of evil.",
    genres: ["Fantasy", "Action", "Adventure"],
    image: "https://picsum.photos/id/1016/1600/900",
  },
  {
    title: "Dune",
    tag: "New Release",
    year: "2021",
    certificate: "U/A 13+",
    duration: "2h 35m",
    language: "English",
    description:
      "Paul Atreides leads nomadic tribes in a battle to control the desert planet Arrakis.",
    genres: ["Sci-Fi", "Adventure", "Drama"],
    image: "https://picsum.photos/id/1043/1600/900",
  },
  {
    title: "Money Heist",
    tag: "Trending",
    year: "2017",
    certificate: "A",
    duration: "5 Seasons",
    language: "Spanish",
    description:
      "A criminal mastermind known as The Professor plans the biggest heist in history.",
    genres: ["Crime", "Thriller", "Drama"],
    image: "https://picsum.photos/id/1050/1600/900",
  },
];

export default function HeroCarousel() {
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
      setCurrent((prev) =>
        prev === slides.length - 1 ? 0 : prev + 1
      );
    }, 6000);

    return () => clearInterval(interval);
  }, []);

  const slide = slides[current];

  return (
    <div className="relative w-full h-[75vh] md:h-[85vh] lg:h-[90vh] overflow-hidden bg-[#0f1014] text-white">

      {/* Background */}
      <img
        src={slide.image}
        alt={slide.title}
        className="absolute inset-0 w-full h-full object-cover scale-105 transition-all duration-[6000ms]"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/90 to-black/20" />

      {/* LEFT CONTENT */}
      <div className="absolute left-4 md:left-12 lg:left-24 bottom-16 md:bottom-20 max-w-sm md:max-w-xl space-y-3 z-10">

        <h1 className="text-2xl md:text-4xl font-serif tracking-wide">
          {slide.title}
        </h1>

        <p className="text-blue-400 text-sm md:text-base font-semibold">
          {slide.tag}
        </p>

        <div className="flex flex-wrap items-center gap-2 text-gray-300 font-semibold text-xs md:text-sm">
          <span>{slide.year}</span>
          <span>•</span>
          <span>{slide.certificate}</span>
          <span>•</span>
          <span>{slide.duration}</span>
          <span>•</span>
          <span>{slide.language}</span>
        </div>

        <p className="text-gray-300 text-xs md:text-sm leading-relaxed max-w-[420px]">
          {slide.description}
        </p>

        <div className="flex flex-wrap gap-2 text-gray-300 text-xs md:text-sm font-semibold">
          {slide.genres.map((genre, i) => (
            <span key={i}>
              {genre}
              {i !== slide.genres.length - 1 && " |"}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-3 md:gap-6 pt-4">

          <button className="px-6 md:px-10 py-2 md:py-3 rounded-xl text-white font-semibold text-sm md:text-lg
            bg-gradient-to-r from-blue-800 to-pink-500
            hover:scale-105 transition duration-300 shadow-xl">
            ▶ Watch Now
          </button>

          <button className="w-10 h-10 md:w-14 md:h-14 rounded-xl bg-white/10 backdrop-blur-md
            flex items-center justify-center text-xl md:text-3xl
            hover:bg-white/20 transition">
            +
          </button>

        </div>
      </div>

      {/* THUMBNAIL CAROUSEL */}
      <div className="absolute bottom-4 md:bottom-10 right-4 md:right-12 flex items-center gap-2 md:gap-4 z-20">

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
                  className={`relative w-[60px] h-[40px] md:w-[80px] md:h-[50px] rounded-sm overflow-hidden cursor-pointer transition-all duration-300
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