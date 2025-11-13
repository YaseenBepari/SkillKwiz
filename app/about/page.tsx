import Image from "next/image";
import { Play } from "lucide-react";

export default function AboutPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative w-full bg-[#00418d] text-white overflow-hidden pt-20 pb-12">
        <video
          className="absolute top-0 left-0 w-full h-full object-cover z-0"
          autoPlay
          muted
          loop
          playsInline
        >
          <source src="/images/homepage/banner_video.mp4" type="video/mp4" />
        </video>

        <div className="max-w-7xl mx-auto px-6 py-10 relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-4">
            ELEVATE YOUR BUSINESS
          </h1>
          <p className="text-center max-w-3xl mx-auto text-sm mb-5">
            Skill Assessments Done With The Utmost Knowledge, Integrity, Trust,
            Respect And Security...
          </p>
          <div className="flex justify-center">
            <button className="bg-[#f73e5d] text-white px-7 py-2.5 rounded-md font-medium hover:bg-opacity-90 transition-all">
              Sign Up
            </button>
          </div>
        </div>

        <div className="absolute right-0 top-0 h-full w-1/2 opacity-20">
          <Image
            src="/images/homepage/home_globe.gif"
            alt="SkillKwiz assessment platform"
            width={600}
            height={400}
            className="w-full h-auto"
          />
        </div>
      </section>

      {/* Features Section */}
      <section className="w-full bg-white py-6">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-4">
          {/* CARD */}
          <div className="group bg-white hover:bg-[#00418d] transition-all duration-500 p-5 rounded-lg shadow-md flex flex-col items-center text-center h-[220px] hover:h-[300px]">
            <Image
              src="/images/aboutpage/eye.gif"
              alt="Vision"
              width={200}
              height={200}
              className="max-h-28 object-contain mb-3"
            />
            <h3 className="text-[#272727] font-bold group-hover:text-white transition-colors">
              OUR VISION
            </h3>
            <p className="opacity-0 group-hover:opacity-100 group-hover:mt-3 transition-opacity text-sm text-[#272727] group-hover:text-white">
              We envision a future where skill assessments empower companies…
            </p>
          </div>

          {/* CARD */}
          <div className="group bg-white hover:bg-[#00418d] transition-all duration-500 p-5 rounded-lg shadow-md flex flex-col items-center text-center h-[220px] hover:h-[300px]">
            <Image
              src="/images/aboutpage/mission.gif"
              alt="Mission"
              width={200}
              height={200}
              className="max-h-28 object-contain mb-3"
            />
            <h3 className="text-[#272727] font-bold group-hover:text-white transition-colors">
              OUR MISSION
            </h3>
            <p className="opacity-0 group-hover:opacity-100 group-hover:mt-3 transition-opacity text-sm text-[#272727] group-hover:text-white">
              We envision a future where skill assessments empower companies…
            </p>
          </div>

          {/* CARD */}
          <div className="group bg-white hover:bg-[#00418d] transition-all duration-500 p-5 rounded-lg shadow-md flex flex-col items-center text-center h-[220px] hover:h-[300px]">
            <Image
              src="/images/aboutpage/purpose.gif"
              alt="Purpose"
              width={200}
              height={200}
              className="max-h-28 object-contain"
            />
            <h3 className="text-[#272727] font-bold group-hover:text-white transition-colors">
              OUR PURPOSE
            </h3>
            <p className="opacity-0 group-hover:opacity-100 group-hover:mt-3 transition-opacity text-sm text-[#272727] group-hover:text-white">
              We envision a future where skill assessments empower companies…
            </p>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="w-full bg-white py-8">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row gap-6 items-center">
            <div className="w-full md:w-1/2">
              <h2 className="text-3xl md:text-4xl font-bold text-[#00418d] mb-4">
                Who We Are?
              </h2>
              <p className="text-[#272727] mb-4">
                We are your partner in skill assessment...
              </p>
              <p className="text-sm text-[#272727] mb-3">
                "SkillKwiz has a single purpose — to create stakeholder value..."
              </p>
              <p className="text-sm text-[#272727]">-Venugopal B A<br />CEO, SkillKwiz</p>
            </div>

            <div className="w-full md:w-1/2 flex justify-center gap-3">
              <Image
                src="/images/aboutpage/about_who_we_are-0.png"
                alt="Team"
                height={200}
                width={100}
                className="rounded-lg h-auto animate-float-delay-2"
              />
              <Image
                src="/images/aboutpage/about_who_we_are-1.png"
                alt="Team"
                height={200}
                width={100}
                className="rounded-lg h-auto animate-float-delay-1"
              />
              <Image
                src="/images/aboutpage/about_who_we_are-2.png"
                alt="Team"
                height={200}
                width={100}
                className="rounded-lg h-auto animate-float-delay-2"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CEO Section */}
      <section className="w-full bg-white py-8">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row gap-6 items-start">
            <div className="w-full md:w-1/3">
              <div className="relative">
                <div className="bg-[#f73e5d] p-3">
                  <Image
                    src="/images/aboutpage/Venugopal.png"
                    alt="CEO"
                    width={300}
                    height={300}
                    className="w-full h-auto"
                  />
                </div>
                <div className="bg-[#f73e5d] text-white text-center py-2 font-bold text-lg">
                  CEO
                </div>
              </div>
            </div>
            <div className="w-full md:w-2/3">
              <p className="text-[#272727] mb-4">
                Venugopal B A, a veteran leader in the IT industry...
              </p>
              <p className="text-[#272727]">
                With a rich background in technology, he aims to establish
                SkillKwiz as an AI-first company...
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Video Section */}
      <section className="w-full bg-white py-8">
        <div className="max-w-7xl mx-auto px-6">
          <video
            className="w-full h-auto rounded-lg"
            controls
            preload="none"
            poster="/images/aboutpage/about_video.png"
          >
            <source src="/images/aboutpage/about_video.mp4" type="video/mp4" />
          </video>
        </div>
      </section>
    </>
  );
}
