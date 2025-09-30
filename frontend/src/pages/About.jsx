import React from "react";
import { assets } from "../assets/assets";

const About = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <p className="text-4xl font-bold text-gray-800">
          ABOUT <span className="text-[#5f6FFF]">US</span>
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-10 my-10">
        <img
          src={assets.about_image}
          alt="About DocDec"
          className="w-full md:max-w-[360px] "
        />

        <div className="md:w-1/2 flex flex-col justify-center space-y-6">
          <p className="text-gray-600 leading-relaxed">
            Welcome to DocDec, your trusted partner in managing your healthcare
            needs conveniently and efficiently. At DocDec, we understand the
            challenges individuals face when it comes to scheduling doctor
            appointments and managing their health records.
          </p>

          <p className="text-gray-600 leading-relaxed">
            DocDec is committed to excellence in healthcare technology. We
            continuously strive to enhance our platform, integrating the latest
            advancements to improve user experience and deliver superior
            service. Whether you're booking your first appointment or managing
            ongoing care, DocDec is here to support you every step of the way.
          </p>

          <div className="pt-4">
            <b className="text-xl font-semibold text-[#5f6FFF]">Our Vision</b>
            <p className="text-gray-600 leading-relaxed mt-2">
              Our vision at DocDec is to create a seamless healthcare experience
              for every user. We aim to bridge the gap between patients and
              healthcare providers, making it easier for you to access the care
              you need, when you need it.
            </p>
          </div>
        </div>
      </div>
      <div className="flex items-center justify-center my-12">
  <div className="flex-1 h-0.5 bg-gray-200"></div>
  <div className="mx-6 text-3xl font-bold text-gray-800 text-center">
    WHY <span className="text-[#5f6FFF]">CHOOSE US</span>
  </div>
  <div className="flex-1 h-0.5 bg-gray-200"></div>
</div>

  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
  <div className="bg-[#5f6FFF]/10 p-6 rounded-xl border border-[#5f6FFF]/30 transition-all duration-300 hover:bg-[#5f6FFF]/20 hover:border-[#5f6FFF]/50 hover:shadow-lg hover:-translate-y-1">
    <b className="text-xl font-semibold text-[#5f6FFF] block mb-3">Efficiency:</b>
    <p className="text-gray-700">Streamlined appointment scheduling that fits into your busy lifestyle.</p>
  </div>
  
  <div className="bg-[#5f6FFF]/10 p-6 rounded-xl border border-[#5f6FFF]/30 transition-all duration-300 hover:bg-[#5f6FFF]/20 hover:border-[#5f6FFF]/50 hover:shadow-lg hover:-translate-y-1">
    <b className="text-xl font-semibold text-[#5f6FFF] block mb-3">Convenience:</b>
    <p className="text-gray-700">Access to a network of trusted healthcare professionals in your area.</p>
  </div>
  
  <div className="bg-[#5f6FFF]/10 p-6 rounded-xl border border-[#5f6FFF]/30 transition-all duration-300 hover:bg-[#5f6FFF]/20 hover:border-[#5f6FFF]/50 hover:shadow-lg hover:-translate-y-1">
    <b className="text-xl font-semibold text-[#5f6FFF] block mb-3">Personalization:</b>
    <p className="text-gray-700">Tailored recommendations and reminders to help you stay on top of your health.</p>
  </div>
</div>
    </div>
  );
};

export default About;
