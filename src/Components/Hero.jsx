import React from "react";
import campus from "../assets/manipal.jpg";

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-[#083b36] via-[#0f5c4e] to-[#1f8f68]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        <div className="grid lg:grid-cols-2 items-center min-h-screen gap-10">

          {/* Left */}
          <div className="text-white space-y-7 z-10">

            <div className="inline-flex items-center gap-3 bg-white px-6 py-3 rounded-full shadow-lg">
              <img
                src="https://upload.wikimedia.org/wikipedia/en/6/61/Manipal_University_logo.png"
                alt="logo"
                className="h-10"
              />

              <div>
                <h3 className="font-bold text-gray-900">
                  Manipal University
                </h3>

                <p className="text-sm text-gray-500">
                  NAAC A++ Accredited
                </p>
              </div>
            </div>

            <h4 className="text-xl lg:text-2xl font-light">
              Build your future with India's leading
              <br />
              Online University
            </h4>

            <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
              Online
              <br />
              MBA | MCA |
              <br />
              BBA | BCA
            </h1>

            <p className="text-lg text-gray-200 max-w-lg">
              Earn an industry-recognized online degree from Manipal
              University with flexible learning, expert faculty, placement
              assistance, and globally accepted certifications.
            </p>

            <div className="flex gap-5">
              <button className="bg-yellow-400 hover:bg-yellow-500 transition px-8 py-4 rounded-lg font-semibold text-black">
                Apply Now
              </button>

              <button className="border border-white hover:bg-white hover:text-black transition px-8 py-4 rounded-lg">
                Explore Courses
              </button>
            </div>

          </div>

          {/* Right */}

          <div className="relative flex justify-center">

            <div className="absolute w-[520px] h-[520px] bg-green-400 rounded-full blur-[130px] opacity-40"></div>

            <img
              src={campus}
              alt="Manipal University"
              className="relative rounded-3xl shadow-2xl w-full max-w-3xl object-cover"
            />

          </div>

        </div>

      </div>
    </section>
  );
};

export default Hero;