import React from "react";
import chatgpt from "../Images/CHATGPT COUPLE DWEB BILLBOARD 1920 X 820_115178-dff47ba1-e4f6-4334-b6f3-477000e6ad44.jpg";
import chatgptLogo from "../Images/CHATGPT_BRAND_LOGO_120X120_115919-78c20276-6528-4190-af62-0a34f1dab95b.jpg";

export default function Advertisement() {
  return (
    <div className="mx-10 md:ml-20  p-4 md:p-5 bg-black ">

      <div className="rounded-lg w-full flex flex-col md:flex-row bg-[#14151b] overflow-hidden">

        {/* IMAGE */}
        <img
          src={chatgpt}
          alt="advertisement"
          className="w-full md:w-[50%] h-[160px] sm:h-[200px] md:h-[260px] object-cover"
        />

        {/* TEXT */}
        <div className="w-full md:w-[50%] p-4 md:p-5 text-white">

          {/* LOGO + TITLE */}
          <div className="flex items-center">

            <img
              src={chatgptLogo}
              alt="logo"
              className="h-[35px] w-[35px] md:h-[40px] md:w-[40px] rounded-sm"
            />

            <div className="ml-3 flex flex-col justify-center">

              <div>
                <span className="bg-yellow-500 text-yellow-900 px-1 rounded-[2px] text-[11px] md:text-[12px] font-semibold">
                  Ad
                </span>

                <span className="pl-1 text-[14px] md:text-[15px] font-semibold">
                  ChatGPT
                </span>
              </div>

              <span className="text-gray-400 text-[12px] md:text-[13px]">
                Answer & Inspiration
              </span>

            </div>
          </div>

          {/* DESCRIPTION */}
          <div className="mt-4 flex flex-col justify-between h-[110px] md:h-[130px]">

            <p className="text-[13px] md:text-[14.5px] text-gray-300">
              Helps you get answers, find inspiration, and be more productive
            </p>

            <div className="transform transition duration-300 hover:scale-105">
              <button className="px-5 md:px-6 py-1.5 text-gray-200 bg-[#252833] text-[14px] md:text-[16px] font-semibold rounded-lg">
                Try Now
              </button>
            </div>

          </div>

        </div>
      </div>

    </div>
  );
}