import React from "react";
import CountUp from "react-countup";
import { FaAward, FaUsers, FaGraduationCap, FaBuilding } from "react-icons/fa";

const stats = [
  {
    id: 1,
    icon: FaAward,
    value: 28,
    suffix: "+",
    title: "Years of Academic Excellence",
    color: "bg-green-600",
  },
  {
    id: 2,
    icon: FaUsers,
    value: 51000,
    suffix: "+",
    title: "Global Alumni Network",
    color: "bg-yellow-500",
  },
  {
    id: 3,
    icon: FaGraduationCap,
    value: 100000,
    suffix: "+",
    title: "Learners Empowered",
    color: "bg-green-600",
  },
  {
    id: 4,
    icon: FaBuilding,
    value: 500,
    suffix: "+",
    title: "Hiring Partners",
    color: "bg-yellow-500",
  },
];

const LearningStats = () => {
  return (
    <section className="bg-[#0B6A42] py-16 md:py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          {/* Left Content */}

          <div className="text-center lg:text-left">
            <p className="uppercase tracking-[4px] text-yellow-400 font-semibold">
              Why Choose Manipal Online
            </p>

            <h2 className="mt-5 text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight">
              Excellence That
              <br />
              Speaks Through
              <span className="text-yellow-400"> Numbers</span>
            </h2>

            <p className="mt-8 text-white/80 text-base sm:text-lg leading-8 max-w-xl mx-auto lg:mx-0">
              Join one of India's leading universities with decades of academic
              excellence, industry-focused curriculum, world-class faculty and a
              strong alumni network spread across the globe.
            </p>

            <button className="mt-10 px-8 py-4 rounded-full bg-yellow-400 text-[#0B6A42] font-bold hover:bg-white transition duration-300 shadow-xl">
              Explore Programs
            </button>
          </div>

          {/* Right Stats */}

          <div className="grid grid-cols-2 gap-4 sm:gap-6">
            {stats.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.id}
                  className="group bg-white rounded-3xl p-5 sm:p-7 shadow-xl hover:-translate-y-2 hover:shadow-2xl transition-all duration-500"
                >
                  <div
                    className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl ${item.color} flex items-center justify-center mb-5 group-hover:rotate-12 transition duration-500`}
                  >
                    <Icon className="text-white text-2xl sm:text-3xl" />
                  </div>

                  <h3 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0B6A42]">
                    <CountUp
                      end={item.value}
                      duration={2.5}
                      separator=","
                    />
                    {item.suffix}
                  </h3>

                  <p className="mt-4 text-gray-600 leading-6 text-sm sm:text-base font-medium">
                    {item.title}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default LearningStats;