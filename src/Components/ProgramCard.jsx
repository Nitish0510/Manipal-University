import React from "react";
import {
  FaClock,
  FaLaptop,
  FaIndianRupeeSign,
  FaCircleCheck,
  FaArrowRight,
} from "react-icons/fa6";

const ProgramCard = ({ program }) => {
  if (!program) return null;

  return (
    <section className="bg-white rounded-[32px] overflow-hidden shadow-2xl border border-gray-200">

      {/* ================= TOP ================= */}

      <div className="grid lg:grid-cols-2">

        {/* LEFT */}

        <div className="p-6 sm:p-8 lg:p-12 flex flex-col justify-center">

          <span className="uppercase tracking-[3px] text-yellow-500 font-semibold text-sm">
            Online Programme
          </span>

          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0B6A42] leading-tight">
            {program.name}
          </h2>

          <p className="mt-6 text-gray-600 leading-7 text-base sm:text-lg">
            {program.description}
          </p>

          {/* Info Cards */}

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mt-10">

            {/* Duration */}

            <div className="bg-green-50 rounded-2xl p-5 text-center hover:-translate-y-2 hover:shadow-xl transition-all duration-300">

              <FaClock className="mx-auto text-3xl text-[#0B6A42]" />

              <h4 className="mt-3 font-bold text-lg">
                Duration
              </h4>

              <p className="mt-2 text-gray-600">
                {program.duration}
              </p>

            </div>

            {/* Mode */}

            <div className="bg-yellow-50 rounded-2xl p-5 text-center hover:-translate-y-2 hover:shadow-xl transition-all duration-300">

              <FaLaptop className="mx-auto text-3xl text-yellow-500" />

              <h4 className="mt-3 font-bold text-lg">
                Mode
              </h4>

              <p className="mt-2 text-gray-600">
                {program.mode}
              </p>

            </div>

            {/* Fees */}

            <div className="bg-blue-50 rounded-2xl p-5 text-center hover:-translate-y-2 hover:shadow-xl transition-all duration-300">

              <FaIndianRupeeSign className="mx-auto text-3xl text-blue-500" />

              <h4 className="mt-3 font-bold text-lg">
                Fees
              </h4>

              <p className="mt-2 text-gray-600">
                {program.fees}
              </p>

            </div>

          </div>

        </div>

        {/* RIGHT IMAGE */}

        <div className="relative order-first lg:order-last overflow-hidden">

          <img
            src={program.image}
            alt={program.name}
            className="
              w-full
              h-[280px]
              sm:h-[420px]
              lg:h-full
              min-h-[280px]
              lg:min-h-[620px]
              object-cover
              transition-transform
              duration-700
              hover:scale-110
            "
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

          <div className="absolute bottom-6 left-6 right-6 text-white">

            <span className="bg-yellow-400 text-[#0B6A42] px-4 py-1 rounded-full font-semibold text-sm">
              Online Degree
            </span>

            <h2 className="mt-4 text-3xl sm:text-4xl font-bold">
              {program.name}
            </h2>

            <p className="mt-2 text-white/90">
              Learn • Grow • Succeed
            </p>

          </div>

        </div>

      </div>

      {/* ================= BOTTOM ================= */}

      <div className="grid lg:grid-cols-2 gap-12 p-6 sm:p-8 lg:p-12">

        {/* LEFT */}

        <div>

          <h3 className="text-2xl sm:text-3xl font-bold text-[#0B6A42] mb-8">
            Specializations
          </h3>

          <div className="space-y-5">

            {program.specializations.map((item, index) => (

              <div
                key={index}
                className="flex items-start gap-4"
              >

                <FaCircleCheck className="text-green-600 text-xl mt-1 flex-shrink-0" />

                <span className="text-base sm:text-lg leading-7">
                  {item}
                </span>

              </div>

            ))}

          </div>

        </div>

        {/* RIGHT */}

        <div>

          <h3 className="text-2xl sm:text-3xl font-bold text-[#0B6A42] mb-8">
            Career Opportunities
          </h3>

          <div className="space-y-5">

            {program.careers.map((item, index) => (

              <div
                key={index}
                className="flex items-start gap-4"
              >

                <FaArrowRight className="text-yellow-500 mt-1 flex-shrink-0" />

                <span className="text-base sm:text-lg leading-7">
                  {item}
                </span>

              </div>

            ))}

          </div>

          <button
            className="
              mt-10
              w-full
              sm:w-auto
              px-8
              py-4
              rounded-full
              bg-[#0B6A42]
              text-white
              font-semibold
              hover:bg-yellow-400
              hover:text-[#0B6A42]
              transition-all
              duration-300
              shadow-xl
              hover:scale-105
            "
          >
            Apply Now
          </button>

        </div>

      </div>

    </section>
  );
};

export default ProgramCard;