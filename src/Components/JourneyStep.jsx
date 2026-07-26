import React from "react";

const JourneyStep = ({
  Icon,
  title,
  number,
  className = "",
  color = "green",
}) => {
  const isGreen = color === "green";

  return (
    <div
      className={`absolute ${className} flex items-center gap-4 group transition-all duration-500`}
    >
      {/* Text */}

      <div className="text-right">
        <p className="text-orange-500 text-sm font-semibold uppercase tracking-wide">
          Step
          <span
            className={`ml-2 text-4xl xl:text-5xl font-bold ${
              isGreen ? "text-[#006B47]" : "text-yellow-500"
            }`}
          >
            {number}
          </span>
        </p>

        <h3 className="mt-1 text-base xl:text-lg font-semibold text-gray-900 leading-6 max-w-[170px]">
          {title}
        </h3>
      </div>

      {/* Icon */}

      <div
        className={`
          relative
          flex
          items-center
          justify-center
          w-16
          h-16
          xl:w-20
          xl:h-20
          rounded-full
          bg-white
          border-[6px]
          ${
            isGreen
              ? "border-[#006B47]"
              : "border-yellow-400"
          }
          shadow-xl
          transition-all
          duration-500
          group-hover:scale-110
          group-hover:-translate-y-2
          group-hover:rotate-6
        `}
      >
        {/* Glow */}

        <div
          className={`
            absolute
            inset-0
            rounded-full
            opacity-0
            group-hover:opacity-20
            transition
            duration-500
            ${
              isGreen
                ? "bg-[#006B47]"
                : "bg-yellow-400"
            }
          `}
        />

        <Icon
          className={`
            relative
            z-10
            text-2xl
            xl:text-3xl
            transition-all
            duration-500
            ${
              isGreen
                ? "text-[#006B47]"
                : "text-yellow-500"
            }
            group-hover:scale-110
          `}
        />
      </div>
    </div>
  );
};

export default JourneyStep;