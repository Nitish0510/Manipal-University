import React from "react";

const JourneyStep = ({
  Icon,
  title,
  number,
  className,
  color = "green",
}) => {
  return (
    <div
      className={`absolute ${className} flex items-center gap-4 group`}
    >
      <div className="text-right">
        <p className="text-orange-500 text-sm font-semibold">
          Step
          <span
            className={`ml-1 text-5xl font-bold ${
              color === "green"
                ? "text-[#006B47]"
                : "text-yellow-500"
            }`}
          >
            {number}
          </span>
        </p>

        <p className="font-semibold text-gray-900">
          {title}
        </p>
      </div>

      <div
        className={`
        h-16 w-16
        rounded-full
        bg-white
        border-[6px]
        ${
          color === "green"
            ? "border-[#006B47]"
            : "border-yellow-400"
        }
        shadow-xl
        flex
        items-center
        justify-center
        transition-all
        duration-500
        group-hover:scale-110
        group-hover:-translate-y-1
      `}
      >
        <Icon
          className={`text-2xl ${
            color === "green"
              ? "text-[#006B47]"
              : "text-yellow-500"
          }`}
        />
      </div>
    </div>
  );
};

export default JourneyStep;