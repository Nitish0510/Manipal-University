import campus from "../assets/campus-banner.png";

const AboutUniversity = () => {
  return (
    <section className="bg-white py-24">

      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <h2 className="text-5xl font-bold text-center text-[#0E6A46]">
          About Manipal University
        </h2>

        {/* Description */}

        <div className="max-w-6xl mx-auto mt-10 space-y-6 text-gray-500 text-[20px] leading-10">

          <p>
            Manipal University Jaipur is one of India's leading universities,
            offering UGC-approved online degree programs that combine academic
            excellence with flexible digital learning. Designed for students
            and working professionals, the university delivers industry-focused
            education through world-class faculty, modern learning platforms,
            and practical curriculum.
          </p>

          <p>
            With a strong focus on innovation, career growth, and skill
            development, Manipal University empowers learners to achieve their
            academic and professional goals from anywhere while maintaining the
            same quality and credibility as on-campus education.
          </p>

        </div>

      </div>

      {/* Campus Image */}

      <div className="relative mt-16">

        <img
          src={campus}
          alt=""
          className="w-full h-[550px] object-cover"
        />

        {/* Golden Overlay */}

        <div className="absolute inset-0 bg-[#D4A017]/45"></div>

        {/* Bottom Labels */}

        <div className="absolute bottom-0 left-0 w-full">

          <div className="grid grid-cols-2">

            {/* Left */}

            <div className="relative">

              <div className="bg-[#F4C430] py-5 text-center">

                <h3 className="text-4xl font-bold text-gray-800">
                  Main Campus
                </h3>

              </div>

              {/* White Slash */}

              <div className="absolute right-0 top-0 w-12 h-full bg-white skew-x-[-35deg]"></div>

            </div>

            {/* Right */}

            <div className="relative">

              <div className="bg-[#F4C430] py-5 text-center">

                <h3 className="text-4xl font-bold text-gray-800">
                  Online Learning Center
                </h3>

              </div>

              {/* White Slash */}

              <div className="absolute left-0 top-0 w-12 h-full bg-white -skew-x-[-35deg]"></div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default AboutUniversity;