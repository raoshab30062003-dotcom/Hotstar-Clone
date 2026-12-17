import React from "react";

const trendingData = [
  { id: 1, image: "https://images.unsplash.com/photo-1608889175123-8ee362201f81?w=500&q=80" },
  { id: 2, image: "https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?w=500&q=80" },
  { id: 3, image: "https://images.unsplash.com/photo-1581905764498-97d6c7a16b3c?w=500&q=80" },
  { id: 4, image: "https://images.unsplash.com/photo-1616531770192-6eaea74c2456?w=500&q=80" },
  { id: 5, image: "https://images.unsplash.com/photo-1603190287605-e6ade32fa852?w=500&q=80" },
  { id: 6, image: "https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=500&q=80" },
  { id: 7, image: "https://images.unsplash.com/photo-1611605698335-8b1569810432?w=500&q=80" },
  { id: 8, image: "https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?w=500&q=80" },
  { id: 9, image: "https://images.unsplash.com/photo-1542204165-65bf26472b9b?w=500&q=80" },
  { id: 10, image: "https://images.unsplash.com/photo-1517602302552-471fe67acf66?w=500&q=80" },
  { id: 11, image: "https://images.unsplash.com/photo-1497032628192-86f99bcd76bc?w=500&q=80" },
  { id: 12, image: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=500&q=80" },
  { id: 13, image: "https://images.unsplash.com/photo-1594909122845-11baa439b7bf?w=500&q=80" },
  { id: 14, image: "https://images.unsplash.com/photo-1585647347483-22b66260dfff?w=500&q=80" },
];

const SearchPage = () => {
  return (
    <div className="pl-20 pt-8 md:pt-10 pb-20 pr-4 md:pr-10 bg-[#0f1014] min-h-screen">

      {/* Search Bar */}
      <div className="bg-[#252833] px-4 md:px-5 h-[50px] md:h-[60px] rounded-lg flex items-center">

        <i className="fa-solid fa-magnifying-glass text-gray-200 text-lg md:text-[22px] pr-4 md:pr-5"></i>

        <input
          type="text"
          placeholder="Movies, shows and more"
          className="w-full h-full bg-transparent outline-none placeholder-gray-400 text-white text-sm md:text-lg font-[500]"
        />

      </div>

      {/* Trending Section */}
      <div className="mt-8 md:mt-10">

        <h3 className="text-white text-lg md:text-2xl font-semibold mb-4 md:mb-6">
          Trending in India
        </h3>

        <div
          className="grid
          grid-cols-2
          sm:grid-cols-3
          md:grid-cols-4
          lg:grid-cols-6
          xl:grid-cols-7
          gap-3"
        >
          {trendingData.map((item) => (
            <div
              key={item.id}
              className="rounded-lg overflow-hidden cursor-pointer transform transition duration-300 hover:scale-105"
            >
              <img
                src={item.image}
                alt="poster"
                className="w-full h-[180px] sm:h-[200px] md:h-[220px] lg:h-[260px] object-cover"
              />
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default SearchPage;