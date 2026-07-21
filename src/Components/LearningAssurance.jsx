import React from "react";
import student from "../assets/student.png";

const LearningAssurance = () => {
  return (
    <section className="py-24 bg-[#fafafa] overflow-hidden">

      <div className="max-w-7xl mx-auto px-6">

        <div className="grid lg:grid-cols-2 items-center gap-20">

          {/* LEFT */}

          <div>

            <h2 className="text-5xl font-bold text-[#0B6A42]">
              Great Learning Assurance
            </h2>

            <p className="text-2xl mt-3 font-semibold">
              Where Learning Knows No Boundaries!
            </p>

            <div className="bg-white mt-14 rounded-[40px] shadow-2xl p-10">

              <div className="grid grid-cols-2">

                <div className="border-r border-b p-8">
                  <h3 className="text-7xl font-bold">28+</h3>
                  <p className="text-2xl mt-3">Years of Legacy</p>
                </div>

                <div className="border-b p-8">
                  <h3 className="text-7xl font-bold text-[#0B6A42]">
                    51K+
                  </h3>
                  <p className="text-2xl mt-3">Alumni</p>
                </div>

                <div className="border-r p-8">
                  <h3 className="text-7xl font-bold text-[#0B6A42]">
                    3K+
                  </h3>
                  <p className="text-2xl mt-3">Recruiters</p>
                </div>

                <div className="p-8">
                  <h3 className="text-7xl font-bold">
                    25K+
                  </h3>
                  <p className="text-2xl mt-3">
                    Students Enrolled
                  </p>
                </div>

              </div>

            </div>

          </div>

          {/* RIGHT */}

          <div className="relative flex justify-center">

            {/* Glow */}

            <div className="absolute w-[420px] h-[420px] rounded-full bg-green-300 blur-[120px] opacity-30"></div>

            {/* Circle */}

            <div className="absolute w-[420px] h-[420px] rounded-full border-2 border-dashed border-green-200 animate-spin-slow"></div>

            {/* Image */}

            <img
              src={student}
              alt=""
              className="
              relative
              z-10
              w-[500px]
              transition-all
              duration-700
              hover:scale-110
              hover:-rotate-2
              hover:drop-shadow-[0_30px_40px_rgba(0,0,0,.35)]
              animate-float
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