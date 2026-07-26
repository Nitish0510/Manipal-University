import React from "react";
import student from "../assets/student.png";

const LearningAssurance = () => {
  return (
    <section className="py-16 md:py-20 lg:py-24 bg-[#fafafa] overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          {/* ================= LEFT ================= */}

          <div className="order-2 lg:order-1">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#0B6A42] leading-tight">
              Great Learning Assurance
            </h2>

            <p className="mt-4 text-lg sm:text-xl md:text-2xl font-semibold text-gray-700">
              Where Learning Knows No Boundaries!
            </p>

            {/* Stats Card */}

            <div className="bg-white mt-10 md:mt-12 rounded-3xl md:rounded-[40px] shadow-2xl overflow-hidden">
              <div className="grid grid-cols-2">
                {/* 1 */}

                <div className="border-r border-b border-gray-200 p-5 sm:p-7 md:p-8 hover:bg-green-50 transition duration-300">
                  <h3 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-[#0B6A42]">
                    28+
                  </h3>

                  <p className="mt-3 text-sm sm:text-lg md:text-xl">
                    Years of Legacy
                  </p>
                </div>

                {/* 2 */}

                <div className="border-b border-gray-200 p-5 sm:p-7 md:p-8 hover:bg-yellow-50 transition duration-300">
                  <h3 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-[#0B6A42]">
                    51K+
                  </h3>

                  <p className="mt-3 text-sm sm:text-lg md:text-xl">
                    Alumni
                  </p>
                </div>

                {/* 3 */}

                <div className="border-r border-gray-200 p-5 sm:p-7 md:p-8 hover:bg-green-50 transition duration-300">
                  <h3 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-[#0B6A42]">
                    3K+
                  </h3>

                  <p className="mt-3 text-sm sm:text-lg md:text-xl">
                    Recruiters
                  </p>
                </div>

                {/* 4 */}

                <div className="p-5 sm:p-7 md:p-8 hover:bg-yellow-50 transition duration-300">
                  <h3 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-[#0B6A42]">
                    25K+
                  </h3>

                  <p className="mt-3 text-sm sm:text-lg md:text-xl leading-6">
                    Students Enrolled
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* ================= RIGHT ================= */}

          <div className="order-1 lg:order-2 relative flex justify-center items-center min-h-[300px] sm:min-h-[420px] lg:min-h-[520px]">
            {/* Glow */}

            <div className="absolute w-64 h-64 sm:w-80 sm:h-80 lg:w-[420px] lg:h-[420px] rounded-full bg-green-300 blur-[90px] lg:blur-[120px] opacity-30"></div>

            {/* Dashed Circle */}

            <div className="absolute w-64 h-64 sm:w-80 sm:h-80 lg:w-[420px] lg:h-[420px] rounded-full border-2 border-dashed border-green-200 animate-spin-slow"></div>

            {/* Student */}

            <img
              src={student}
              alt="Student"
              className="
                relative
                z-10
                w-56
                sm:w-72
                md:w-80
                lg:w-[480px]
                xl:w-[520px]
                object-contain
                animate-float
                transition-all
                duration-700
                hover:scale-105
                hover:-rotate-2
                hover:drop-shadow-[0_30px_40px_rgba(0,0,0,.30)]
                cursor-pointer
              "
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default LearningAssurance;