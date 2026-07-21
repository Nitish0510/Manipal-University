import React from "react";

const FeatureCard = ({ icon: Icon, title, subtitle, bgColor, textColor }) => {
  return (
    <div
      className={`${bgColor} rounded-3xl h-[380px] flex flex-col items-center justify-center px-6 text-center transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl`}
    >
      {/* Icon */}

      <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-lg">
        <Icon className="text-5xl text-yellow-500" />
      </div>

      {/* Line */}

      <div className="w-36 h-1 bg-[#F6D365] rounded-full my-8"></div>

      {/* Title */}

      <h2
        className={`text-4xl font-bold leading-tight ${textColor}`}
      >
        {title}
      </h2>

      {/* Subtitle */}

      <p
        className={`mt-5 text-xl ${
          bgColor.includes("yellow")
            ? "text-black"
            : "text-yellow-300"
        }`}
      >
        {subtitle}
      </p>
    </div>
  );
};

export default FeatureCard;