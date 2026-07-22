import { useState } from "react";
import { programs } from "../data/programsData";
import ProgramCard from "./ProgramCard";

const Programs = () => {
  const [selectedProgram, setSelectedProgram] = useState(programs[0]);

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-16">

          <span className="uppercase tracking-[4px] text-yellow-500 font-semibold">
            Online Programmes
          </span>

          <h2 className="text-5xl font-bold text-[#0B6A42] mt-3">
            Choose the Right Programme
          </h2>

          <p className="text-gray-500 mt-5 max-w-3xl mx-auto text-lg leading-8">
            Explore industry-focused online programmes designed to help
            students and working professionals achieve their career goals.
          </p>

        </div>

        {/* Content */}
        <div className="grid lg:grid-cols-12 gap-12">

          {/* Left Side */}
          <div className="lg:col-span-3">

            <div className="space-y-4 sticky top-28">

              {programs.map((program) => (

                <button
                  key={program.id}
                  onClick={() => setSelectedProgram(program)}
                  className={`w-full text-left px-8 py-5 rounded-xl font-semibold text-xl transition duration-300

                  ${
                    selectedProgram.id === program.id
                      ? "bg-yellow-400 text-[#0B6A42] shadow-lg"
                      : "bg-white border border-gray-200 hover:border-[#0B6A42] hover:bg-green-50"
                  }`}
                >
                  {program.name}
                </button>

              ))}

            </div>

          </div>

          {/* Right Side */}

          <div className="lg:col-span-9">

            <ProgramCard program={selectedProgram} />

          </div>

        </div>

      </div>
    </section>
  );
};

export default Programs;