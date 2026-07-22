import WhyCard from "./WhyCard";
import { whyChoose } from "../data/whyChooseData";

const WhyChoose = () => {
  return (
    <section className="py-28 bg-[#F8FAFC]">

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center">

          <span className="text-yellow-500 font-semibold tracking-widest uppercase">
            Why Choose Us
          </span>

          <h2 className="text-5xl lg:text-6xl font-bold mt-4 text-[#0B6A42]">
            Why Choose Manipal University
          </h2>

          <p className="text-gray-500 mt-6 max-w-3xl mx-auto text-xl leading-9">
            Get an industry-ready education through flexible online learning,
            expert mentorship, career guidance and globally recognized
            programmes.
          </p>

        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8 mt-20">

          {whyChoose.map((item, index) => (
            <WhyCard key={index} {...item} />
          ))}

        </div>

      </div>

    </section>
  );
};

export default WhyChoose;