import React from "react";
import FeatureCard from "./FeatureCard";

import {
  FaMoneyBillWave,
  FaLaptop,
  FaBriefcase,
} from "react-icons/fa";

import { MdSupportAgent } from "react-icons/md";

const data = [
  {
    icon: FaMoneyBillWave,
    title: "No Cost EMI",
    subtitle: "Starting from ₹4,000 / Month",
    bgColor: "bg-yellow-400",
    textColor: "text-[#155C45]",
  },

  {
    icon: FaLaptop,
    title: "100% Online Learning",
    subtitle: "(No Campus Visit Required)",
    bgColor: "bg-[#146C43]",
    textColor: "text-white",
  },

  {
    icon: FaBriefcase,
    title: "Industry Integrated Curriculum",
    subtitle: "",
    bgColor: "bg-[#8E7B3D]",
    textColor: "text-white",
  },

  {
    icon: MdSupportAgent,
    title: "100% Placement Assistance",
    subtitle: "",
    bgColor: "bg-[#146C43]",
    textColor: "text-white",
  },
];

const Features = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {data.map((item, index) => (
            <FeatureCard key={index} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;