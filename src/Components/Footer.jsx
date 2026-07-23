import React from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#0B5D3D] text-white mt-20">

      {/* Top */}

      <div className="max-w-7xl mx-auto px-6 py-16">

        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-12">

          {/* Logo */}

          <div>

            <h2 className="text-3xl font-bold">
              Manipal
              <span className="text-yellow-400"> Online</span>
            </h2>

            <p className="text-gray-300 mt-5 leading-8">
              Build your future with India's leading online university.
              Learn from experienced faculty, flexible programmes and
              industry-focused curriculum.
            </p>

            <div className="flex gap-4 mt-8">

              <a
                href="#"
                className="h-11 w-11 rounded-full bg-white/10 flex items-center justify-center hover:bg-yellow-400 hover:text-[#0B5D3D] duration-300"
              >
                <FaFacebookF />
              </a>

              <a
                href="#"
                className="h-11 w-11 rounded-full bg-white/10 flex items-center justify-center hover:bg-yellow-400 hover:text-[#0B5D3D] duration-300"
              >
                <FaInstagram />
              </a>

              <a
                href="#"
                className="h-11 w-11 rounded-full bg-white/10 flex items-center justify-center hover:bg-yellow-400 hover:text-[#0B5D3D] duration-300"
              >
                <FaLinkedinIn />
              </a>

              <a
                href="#"
                className="h-11 w-11 rounded-full bg-white/10 flex items-center justify-center hover:bg-yellow-400 hover:text-[#0B5D3D] duration-300"
              >
                <FaYoutube />
              </a>

            </div>

          </div>

          {/* Programs */}

          <div>

            <h3 className="text-2xl font-semibold text-yellow-400 mb-6">
              Programmes
            </h3>

            <ul className="space-y-4 text-gray-300">

              <li className="hover:text-yellow-400 cursor-pointer duration-300">
                Online MBA
              </li>

              <li className="hover:text-yellow-400 cursor-pointer duration-300">
                Online MCA
              </li>

              <li className="hover:text-yellow-400 cursor-pointer duration-300">
                Online BCA
              </li>

              <li className="hover:text-yellow-400 cursor-pointer duration-300">
                Online BBA
              </li>

              <li className="hover:text-yellow-400 cursor-pointer duration-300">
                Online B.Com
              </li>

            </ul>

          </div>

          {/* Quick Links */}

          <div>

            <h3 className="text-2xl font-semibold text-yellow-400 mb-6">
              Quick Links
            </h3>

            <ul className="space-y-4 text-gray-300">

              <li className="hover:text-yellow-400 cursor-pointer duration-300">
                Home
              </li>

              <li className="hover:text-yellow-400 cursor-pointer duration-300">
                About University
              </li>

              <li className="hover:text-yellow-400 cursor-pointer duration-300">
                Why Manipal
              </li>

              <li className="hover:text-yellow-400 cursor-pointer duration-300">
                Admissions
              </li>

              <li className="hover:text-yellow-400 cursor-pointer duration-300">
                Contact
              </li>

            </ul>

          </div>

          {/* Contact */}

          <div>

            <h3 className="text-2xl font-semibold text-yellow-400 mb-6">
              Contact
            </h3>

            <div className="space-y-6">

              <div className="flex gap-4">

                <FaPhoneAlt className="text-yellow-400 mt-1" />

                <div>

                  <p className="text-gray-300">
                    +91 9876543210
                  </p>

                  <p className="text-gray-300">
                    +91 1800-102-1234
                  </p>

                </div>

              </div>

              <div className="flex gap-4">

                <FaEnvelope className="text-yellow-400 mt-1" />

                <p className="text-gray-300">
                  admissions@manipalonline.edu.in
                </p>

              </div>

              <div className="flex gap-4">

                <FaMapMarkerAlt className="text-yellow-400 mt-1" />

                <p className="text-gray-300 leading-7">
                  Manipal Academy of Higher Education,
                  Karnataka, India
                </p>

              </div>

            </div>

          </div>

        </div>

      </div>

      {/* Bottom */}

      <div className="border-t border-white/20">

        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4">

          <p className="text-gray-300 text-center md:text-left">
            © 2026 Manipal Online University. All Rights Reserved.
          </p>

          <div className="flex gap-8 text-gray-300">

            <a href="#" className="hover:text-yellow-400 duration-300">
              Privacy Policy
            </a>

            <a href="#" className="hover:text-yellow-400 duration-300">
              Terms & Conditions
            </a>

          </div>

        </div>

      </div>

    </footer>
  );
};

export default Footer;