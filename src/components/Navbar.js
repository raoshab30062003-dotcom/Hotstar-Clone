import logo from "../Images/logo.png";
import { Link } from "react-router-dom";
export default function Navbar() {
  return (
    <div
      className="group fixed left-0 top-0 h-screen 
                 w-20 hover:w-56 
                 bg-transparent
                 transition-all duration-300 ease-in-out 
                 flex flex-col items-start
                 py-6 z-100"
    >
      {/* Logo */}
      <div className="w-20  h-10 mb-10 pl-0 overflow-hidden">
        <img
          src={logo}
          alt="Hotstar_logo"
          className="w-full h-full object-contain"
        />
      </div>

      {/* Menu */}
      <ul className="flex flex-col gap-8 text-gray-400 w-full">
        {[
          { icon: "fa-house", label: "Home",Link:"/" },
          { icon: "fa-magnifying-glass", label: "Search",Link:"/search" },
          { icon: "fa-tv", label: "TV",Link:"/tv" },
          { icon: "fa-film", label: "Movies", Link:"/movies" },
          { icon: "fa-person-running", label: "Sports", Link:"/sports" },
          { icon: "fa-video", label: "Sparks", Link:"/sparks" },
          { icon: "fa-circle-user", label: "My Space",Link:"/myspace" },
        ].map((item, index) => (
          <Link to={item.Link} key={index} className="w-full">
          <li

            className="flex items-center gap-4 px-6 cursor-pointer 
                       hover:text-white transition-colors duration-200 font-semibold"
          >
            <i
              className={`fa-solid ${item.icon} text-[16px] min-w-[20px]`}
            ></i>

            {/* Text (Hidden until hover) */}
            <span
              className="opacity-0 group-hover:opacity-100 
                         transition-opacity duration-300 whitespace-nowrap"
            >
              {item.label}
            </span>
          </li>
</Link>
        ))}
      </ul>
    </div>
  );
}