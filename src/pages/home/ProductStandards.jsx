import React, { useEffect } from "react";
import AOS from "aos";

/* icons */
import docIcon from "../../assets/img/document.svg";
import bookmarkIcon from "../../assets/img/belgi.svg";

const standards = Array.from({ length: 14 }).map((_, i) => ({
  code: "KZ 02.02.01-1000",
  title:
    i % 2 === 0
      ? "Уплотнённый герметизирующий компаунд для повторного сращивания кабеля"
      : "Изделия с армирующими материалами на основе стеклоткани, пропитанных стеклоизоляционным слоем марки",
}));

export default function ProductStandards() {
  useEffect(() => {
    AOS.init({
      duration: 700,
      easing: "ease-out-cubic",
      once: true,
      offset: 80,
    });
  }, []);

  return (
    <section className="bg-[#F7FAFC] py-12">
      <div className="max-w-[1440px] mx-auto px-6">
        {/* top icons */}
        <div className="flex items-center gap-3 mb-6">
          <img src={docIcon} alt="list" className="" />
    
        </div>

        {/* cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {standards.map((item, index) => (
            <div
              key={index}
              data-aos="fade-up"
              data-aos-delay={index * 60}
              className="bg-white rounded-lg p-4 flex justify-between items-start
                         shadow-sm hover:shadow-md transition-all"
            >
              <div className="pr-6">
                <span className="inline-block mb-2 text-[12px] px-2 py-1 rounded bg-[#EEF3FF] text-[#3B5BDB] font-medium">
                  {item.code}
                </span>
                <p className="text-[14px] text-[#2E3A59] leading-snug">
                  {item.title}
                </p>
              </div>

              <img
                src={bookmarkIcon}
                alt="bookmark"
                className=" mt-1 cursor-pointer opacity-70 hover:opacity-100"
              />
            </div>
          ))}
        </div>

        {/* bottom link */}
        <div className="text-center mt-8">
          <button className="text-[14px] text-[#3B5BDB] hover:underline">
            Barcha mahsulotlarni ko‘rish
          </button>
        </div>
      </div>
    </section>
  );
}
