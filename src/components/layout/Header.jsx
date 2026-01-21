import { NavLink } from "react-router-dom";
import LanguageDropdown from "../ui/LanguageDropdown";

import logo from "../../assets/img/logo.svg";
import location from "../../assets/img/location.svg";
import search from "../../assets/img/search.svg";
import bookmark from "../../assets/img/bookmark.svg";
import cart from "../../assets/img/cart.svg";
import user from "../../assets/img/user.svg";

const menu = [
  { name: "Materiallar va buyumlar", path: "/materials" },
  { name: "Mashina mexanizmlar", path: "/machines" },
  { name: "Qurilish ishlari", path: "/construction" },
  { name: "Kichik mexanizatsiya", path: "/mechanization" },
  { name: "Uskuna va qurilmalar", path: "/equipment" },
  { name: "Klassifikator", path: "/classifier" },
  { name: "Bo'limlar", path: "/sections" },
];

export default function Header() {
  return (
    <header className="w-full text-white">
      <div className="w-full bg-[#1e2959]" data-aos="fade-down">
        <div className="max-w-[1440px] mx-auto px-6 py-2 flex items-center justify-between text-[13px]">
          <div className="flex items-center gap-2 opacity-90">
            <img src={location} alt="location" className="w-4 h-4" />
            <span>Toshkent</span>
          </div>

          <div className="flex items-center gap-6">
            <span className="opacity-80 hover:opacity-100 cursor-pointer transition">
              Yo'riqnoma
            </span>

            <LanguageDropdown />

            <div className="flex items-center gap-4">
              <img src={search} alt="search" className="w-5 h-5 cursor-pointer opacity-80 hover:opacity-100 transition" />

              <div className="relative">
                <img src={bookmark} alt="bookmark" className="w-5 h-5 cursor-pointer opacity-80 hover:opacity-100 transition" />
                <span className="absolute -top-1 -right-1 w-4 h-4 text-[10px] bg-[#4a9eff] rounded-full flex items-center justify-center font-medium">
                  3
                </span>
              </div>

              <div className="relative">
                <img src={cart} alt="cart" className="w-5 h-5 cursor-pointer opacity-80 hover:opacity-100 transition" />
                <span className="absolute -top-1 -right-1 w-4 h-4 text-[10px] bg-[#4a9eff] rounded-full flex items-center justify-center font-medium">
                  4
                </span>
              </div>

              <div className="flex items-center gap-1 cursor-pointer hover:opacity-80 transition">
                <img src={user} alt="user" className="w-4 h-4" />
                <span className="text-sm">Kirish</span>
              </div>

              <span className="text-sm opacity-80">Ro'yhatdan</span>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full bg-[#23306a]" data-aos="fade-right">
        <div className="max-w-[1440px] mx-auto px-6 py-4 flex items-center gap-4">
          <img src={logo} alt="logo" className="w-12 h-12" />

          <h1 className="text-[15px] leading-[20px] font-medium">
            Qurilishda texnik me'yorlash <br />
            va standartlashtirish <br />
            ilmiy-tadqiqot instituti
          </h1>
        </div>
      </div>

      <nav className="w-full bg-[#2b3a78]" data-aos="fade-up">
        <div className="max-w-[1440px] mx-auto px-6">
          <ul className="flex gap-6 py-3 text-[13px]">
            {menu.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    isActive
                      ? "text-white font-medium border-b-2 border-white pb-1"
                      : "text-white/80 hover:text-white transition"
                  }
                >
                  {item.name}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  );
}