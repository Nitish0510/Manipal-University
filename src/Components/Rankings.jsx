import React from "react";

import r1 from "../assets/rankings/ranking-1.jpg";
import r2 from "../assets/rankings/ranking-2.jpg";
import r3 from "../assets/rankings/ranking-3.jpg";
import r4 from "../assets/rankings/ranking-4.jpg";
import r5 from "../assets/rankings/ranking-5.jpg";
import r6 from "../assets/rankings/ranking-6.jpg";
import r7 from "../assets/rankings/ranking-7.jpg";
import r8 from "../assets/rankings/ranking-8.jpg";
import r9 from "../assets/rankings/ranking-9.jpg";

const rankings = [
  r1,
  r2,
  r3,
  r4,
  r5,
  r6,
  r7,
  r8,
  r9,
];

const Rankings = () => {
  return (
    <section className="py-24 bg-[#0f6838] overflow-hidden">

      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-center text-5xl font-bold text-[#FFC107] mb-16">
          Accreditations & Rankings
        </h2>

        {/* TOP 3 */}

        <div className="grid md:grid-cols-3 gap-8 mb-14">

          {[r1, r2, r3].map((img, i) => (

            <div
              key={i}
              className="bg-white rounded-3xl overflow-hidden shadow-xl
              transition duration-500 hover:-translate-y-3 hover:shadow-yellow-300/40 hover:shadow-2xl"
            >

              <img
                src={img}
                alt=""
                className="w-full h-full object-cover"
              />

            </div>

          ))}

        </div>

      </div>

      {/* Infinite Slider */}

      <div className="ranking-slider">

        <div className="ranking-track">

          {[...rankings, ...rankings].map((img, index) => (

            <div
              className="ranking-card"
              key={index}
            >

              <img
                src={img}
                alt=""
              />

            </div>

          ))}

        </div>

      </div>

    </section>
  );
};

export default Rankings;