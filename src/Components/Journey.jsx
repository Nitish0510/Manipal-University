import React from "react";
import student from "../assets/student.png";
import { journeySteps } from "../data/journeyData";
import JourneyStep from "./JourneyStep";

const Journey = () => {
  return (
    <section className="bg-white py-16 md:py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">

        {/* Heading */}

        <div className="text-center mb-14 md:mb-20">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#006B47]">
            Your Journey at
          </h2>

          <h3 className="mt-2 text-3xl sm:text-4xl md:text-5xl font-bold text-[#006B47]">
            Manipal Online
          </h3>
        </div>

        {/* =======================
              Desktop Version
        ======================== */}

        <div className="hidden lg:block relative h-[760px]">

          {/* Outer Circle */}

          <div
            className="
            absolute
            left-1/2
            top-1/2
            -translate-x-1/2
            -translate-y-1/2
            w-[520px]
            h-[520px]
            rounded-full
            border
            border-dashed
            border-gray-300
            animate-spin-slow
            "
          />

          {/* Center Circle */}

          <div
            className="
            absolute
            left-1/2
            top-1/2
            -translate-x-1/2
            -translate-y-1/2
            w-[340px]
            h-[340px]
            rounded-full
            bg-white
            border-[12px]
            border-yellow-400
            shadow-2xl
            flex
            items-center
            justify-center
            "
          >
            <img
              src={student}
              alt="Student"
              className="h-[280px] object-contain animate-float"
            />
          </div>

          <JourneyStep
            Icon={journeySteps[0].icon}
            title={journeySteps[0].title}
            number={journeySteps[0].number}
            className="top-12 right-56"
            color="green"
          />

          <JourneyStep
            Icon={journeySteps[1].icon}
            title={journeySteps[1].title}
            number={journeySteps[1].number}
            className="top-56 right-8"
            color="yellow"
          />

          <JourneyStep
            Icon={journeySteps[2].icon}
            title={journeySteps[2].title}
            number={journeySteps[2].number}
            className="bottom-56 right-12"
            color="green"
          />

          <JourneyStep
            Icon={journeySteps[3].icon}
            title={journeySteps[3].title}
            number={journeySteps[3].number}
            className="bottom-2 left-1/2 -translate-x-1/2"
            color="yellow"
          />

          <JourneyStep
            Icon={journeySteps[4].icon}
            title={journeySteps[4].title}
            number={journeySteps[4].number}
            className="bottom-56 left-12"
            color="green"
          />

          <JourneyStep
            Icon={journeySteps[5].icon}
            title={journeySteps[5].title}
            number={journeySteps[5].number}
            className="top-56 left-8"
            color="yellow"
          />

          <JourneyStep
            Icon={journeySteps[6].icon}
            title={journeySteps[6].title}
            number={journeySteps[6].number}
            className="top-12 left-56"
            color="green"
          />

        </div>

        {/* =======================
              Mobile & Tablet
        ======================== */}

        <div className="lg:hidden">

          <div className="flex justify-center mb-12">

            <div className="relative">

              <div className="w-64 h-64 rounded-full border-[10px] border-yellow-400 bg-white shadow-2xl flex items-center justify-center">

                <img
                  src={student}
                  alt="Student"
                  className="h-52 object-contain"
                />

              </div>

            </div>

          </div>

          <div className="space-y-6">

            {journeySteps.map((step, index) => {

              const Icon = step.icon;

              return (

                <div
                  key={step.id}
                  className="relative flex items-start gap-5"
                >

                  {/* Line */}

                  {index !== journeySteps.length - 1 && (
                    <div className="absolute left-7 top-16 h-16 w-[3px] bg-gray-300" />
                  )}

                  {/* Icon */}

                  <div
                    className={`w-14 h-14 rounded-full border-[5px] flex items-center justify-center bg-white shadow-lg flex-shrink-0 ${
                      step.color === "green"
                        ? "border-[#006B47]"
                        : "border-yellow-400"
                    }`}
                  >
                    <Icon
                      className={`text-xl ${
                        step.color === "green"
                          ? "text-[#006B47]"
                          : "text-yellow-500"
                      }`}
                    />
                  </div>

                  {/* Text */}

                  <div className="pt-1">

                    <p className="text-sm font-semibold text-orange-500">
                      Step
                      <span
                        className={`ml-2 text-3xl font-bold ${
                          step.color === "green"
                            ? "text-[#006B47]"
                            : "text-yellow-500"
                        }`}
                      >
                        {step.number}
                      </span>
                    </p>

                    <h3 className="mt-1 text-lg font-semibold text-gray-900 leading-7">
                      {step.title}
                    </h3>

                  </div>

                </div>

              );

            })}

          </div>

        </div>

      </div>
    </section>
  );
};

export default Journey;