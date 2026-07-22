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
    <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-200">

      {/* Top Section */}
      <div className="grid lg:grid-cols-2">

        {/* Left */}
        <div className="p-10 flex flex-col justify-center">

          <span className="uppercase tracking-[3px] text-yellow-500 font-semibold">
            Online Programme
          </span>

          <h2 className="text-5xl font-bold text-[#0B6A42] mt-3">
            {program.name}
          </h2>

          <p className="text-gray-600 mt-6 leading-8 text-lg">
            {program.description}
          </p>

          {/* Info Cards */}

          <div className="grid sm:grid-cols-3 gap-5 mt-10">

            <div className="bg-green-50 rounded-2xl p-5 text-center hover:shadow-lg transition">

              <FaClock className="mx-auto text-3xl text-[#0B6A42]" />

              <h3 className="font-bold mt-3">Duration</h3>

              <p className="text-gray-500 mt-2">
                {program.duration}
              </p>

            </div>

            <div className="bg-yellow-50 rounded-2xl p-5 text-center hover:shadow-lg transition">

              <FaLaptop className="mx-auto text-3xl text-yellow-500" />

              <h3 className="font-bold mt-3">Mode</h3>

              <p className="text-gray-500 mt-2">
                {program.mode}
              </p>

            </div>

            <div className="bg-blue-50 rounded-2xl p-5 text-center hover:shadow-lg transition">

              <FaIndianRupeeSign className="mx-auto text-3xl text-blue-500" />

              <h3 className="font-bold mt-3">Fees</h3>

              <p className="text-gray-500 mt-2">
                {program.fees}
              </p>

            </div>

          </div>

        </div>

        {/* Right Image */}

        <div className="relative">

          <img
            src={program.image}
            alt={program.name}
            className="w-full h-full object-cover min-h-[500px]"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

          <div className="absolute bottom-8 left-8 text-white">

            <h2 className="text-4xl font-bold">
              {program.name}
            </h2>

            <p className="mt-2 text-lg opacity-90">
              Learn • Grow • Succeed
            </p>

          </div>

        </div>

      </div>

      {/* Bottom Section */}

      <div className="grid lg:grid-cols-2 gap-10 p-10">

        {/* Specializations */}

        <div>

          <h3 className="text-3xl font-bold text-[#0B6A42] mb-8">
            Specializations
          </h3>

          <div className="space-y-5">

            {program.specializations.map((item, index) => (

              <div
                key={index}
                className="flex items-center gap-4"
              >

                <FaCircleCheck className="text-green-600 text-xl" />

                <span className="text-lg">
                  {item}
                </span>

              </div>

            ))}

          </div>

        </div>

        {/* Career */}

        <div>

          <h3 className="text-3xl font-bold text-[#0B6A42] mb-8">
            Career Opportunities
          </h3>

          <div className="space-y-5">

            {program.careers.map((item, index) => (

              <div
                key={index}
                className="flex items-center gap-4"
              >

                <FaArrowRight className="text-yellow-500" />

                <span className="text-lg">
                  {item}
                </span>

              </div>

            ))}

          </div>

          <button
            className="
            mt-10
            px-8
            py-4
            rounded-full
            bg-[#0B6A42]
            text-white
            font-semibold
            hover:bg-yellow-400
            hover:text-[#0B6A42]
            transition
            duration-300
            shadow-lg
            "
          >
            Apply Now
          </button>

        </div>

      </div>

    </div>
  );
};

export default ProgramCard;