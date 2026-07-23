import { useState } from "react";
import { FiPlus, FiMinus } from "react-icons/fi";

const faqs = [
  {
    question: "Are the programs offered by Manipal University UGC-recognised?",
    answer:
      "Yes. All online degree programmes are UGC-entitled and offered according to the latest government guidelines. They are recognised and valid for higher education and employment.",
  },
  {
    question: "Which programs are currently offered by Manipal University?",
    answer:
      "Manipal University offers Online MBA, MCA, BCA, BBA, B.Com and several industry-focused programmes with flexible online learning.",
  },
  {
    question:
      "Is there any difference between an online degree and a regular degree?",
    answer:
      "No. As per UGC guidelines, online degrees from recognised universities hold the same academic value as regular degrees for higher education and eligible employment opportunities.",
  },
  {
    question: "What is the mode of teaching?",
    answer:
      "Students get live interactive classes, recorded lectures, digital study materials, assignments, quizzes and faculty support through the Learning Management System (LMS).",
  },
  {
    question: "How can I apply for an online course?",
    answer:
      "Simply register online, complete the application form, upload your documents, pay the admission fee and wait for document verification.",
  },
];

export default function FAQ() {
  const [active, setActive] = useState(0);

  const toggle = (index) => {
    setActive(active === index ? null : index);
  };

  return (
    <section className="bg-[#0E6535] py-24 px-6">
      <div className="max-w-6xl mx-auto">

        <h2 className="text-5xl font-bold text-center text-white mb-14">
          Got Questions?
          <span className="text-[#FFC72C]"> We've Got Answers!</span>
        </h2>

        <div className="space-y-5">

          {faqs.map((item, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-xl bg-white shadow-lg transition-all duration-300 hover:shadow-2xl"
            >
              <button
                onClick={() => toggle(index)}
                className="w-full flex justify-between items-center p-6 text-left"
              >
                <span className="text-xl font-bold text-[#083b36]">
                  {item.question}
                </span>

                <span className="text-3xl text-[#0E6535] transition-transform duration-300">
                  {active === index ? <FiMinus /> : <FiPlus />}
                </span>
              </button>

              <div
                className={`grid transition-all duration-500 ease-in-out ${
                  active === index
                    ? "grid-rows-[1fr]"
                    : "grid-rows-[0fr]"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="px-6 pb-6 text-gray-600 leading-8 text-lg">
                    {item.answer}
                  </div>
                </div>
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}