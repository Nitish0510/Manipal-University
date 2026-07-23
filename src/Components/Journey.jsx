import React from "react";
import student from "../assets/student.png";

import { journeySteps } from "../data/journeyData";
import JourneyStep from "./JourneyStep";

const Journey = () => {
  return (
    <section className="py-24 bg-white overflow-hidden">

      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-20">

          <h2 className="text-5xl font-bold text-[#006B47]">
            Your Journey at
          </h2>

          <h3 className="text-5xl font-bold text-[#006B47]">
            Manipal Online
          </h3>

        </div>

        <div className="relative h-[750px]">

          {/* OUTER CIRCLE */}

          <div
            className="
            absolute
            left-1/2
            top-1/2
            -translate-x-1/2
            -translate-y-1/2
            h-[480px]
            w-[480px]
            rounded-full
            border
            border-dashed
            border-gray-300
            animate-spin-slow
          "
          />

          {/* INNER CIRCLE */}

          <div
            className="
            absolute
            left-1/2
            top-1/2
            -translate-x-1/2
            -translate-y-1/2
            h-[330px]
            w-[330px]
            rounded-full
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
              className="h-[260px] object-contain animate-float"
            />
          </div>

          {/* STEPS */}

          <JourneyStep
            Icon={journeySteps[0].icon}
            title={journeySteps[0].title}
            number={journeySteps[0].number}
            className="top-12 right-52"
            color="green"
          />

          <JourneyStep
            Icon={journeySteps[1].icon}
            title={journeySteps[1].title}
            number={journeySteps[1].number}
            className="top-52 right-8"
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
            className="top-52 left-8"
            color="yellow"
          />

          <JourneyStep
            Icon={journeySteps[6].icon}
            title={journeySteps[6].title}
            number={journeySteps[6].number}
            className="top-12 left-52"
            color="green"
          />

        </div>

      </div>

    </section>
  );
};

export default Journey;