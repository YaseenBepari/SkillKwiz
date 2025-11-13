import Image from "next/image";

export default function AuthenticateSkillsSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">

          {/* LEFT SIDE - 2 IMAGES */}
          <div className="flex flex-col gap-8 w-full md:w-1/3 perspective">
            {/* Top Left Image - Left Tilt with Float */}
            <div className="relative h-[320px] animate-float-left group">
              <div className="absolute inset-0 transition-transform duration-500 group-hover:scale-105"
                   style={{
                     transformStyle: 'preserve-3d',
                     transform: 'perspective(1000px) rotateY(15deg) rotateX(5deg)'
                   }}>
                <Image
                  src="/images/homepage/skills_1.png"
                  alt="Professional in tech environment"
                  fill
                  className="rounded-2xl object-cover"
                />
              </div>
            </div>

            {/* Bottom Left Image - Left Tilt Opposite with Float */}
            <div className="relative h-[320px] animate-float-left-delayed group">
              <div className="absolute inset-0 transition-transform duration-500 group-hover:scale-105"
                   style={{
                     transformStyle: 'preserve-3d',
                     transform: 'perspective(1000px) rotateY(15deg) rotateX(-5deg)'
                   }}>
                <Image
                  src="/images/homepage/skills_2.png"
                  alt="Data analysis professional"
                  fill
                  className="rounded-2xl object-cover"
                />
              </div>
            </div>
          </div>

          {/* CENTER CONTENT */}
          <div className="w-full md:w-1/3 text-center px-4 flex flex-col justify-center">
            <h2 className="text-5xl font-bold text-[#00418d] leading-tight mb-6">
              Authenticate
              <br />
              Skills,
              <br />
              Simplify Hiring
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed">
              SkillKwiz ensures professionals are evaluated accurately in their
              chosen fields. Our secure testing centers provide authenticated
              skill assessments, giving you instant access to verified reports—
              eliminating the need for lengthy technical interviews.
            </p>
          </div>

          {/* RIGHT SIDE - 2 IMAGES */}
          <div className="flex flex-col gap-8 w-full md:w-1/3 perspective">
            {/* Top Right Image - Right Tilt with Float */}
            <div className="relative h-[320px] animate-float-right group">
              <div className="absolute inset-0 transition-transform duration-500 group-hover:scale-105"
                   style={{
                     transformStyle: 'preserve-3d',
                     transform: 'perspective(1000px) rotateY(-15deg) rotateX(5deg)'
                   }}>
                <Image
                  src="/images/homepage/skills_3.png"
                  alt="Developer working with tech"
                  fill
                  className="rounded-2xl object-cover"
                />
              </div>
            </div>

            {/* Bottom Right Image - Right Tilt Opposite with Float */}
            <div className="relative h-[320px] animate-float-right-delayed group">
              <div className="absolute inset-0 transition-transform duration-500 group-hover:scale-105"
                   style={{
                     transformStyle: 'preserve-3d',
                     transform: 'perspective(1000px) rotateY(-15deg) rotateX(-5deg)'
                   }}>
                <Image
                  src="/images/homepage/skills_4.png"
                  alt="Professional assessment center"
                  fill
                  className="rounded-2xl object-cover"
                />
              </div>
            </div>
          </div>

        </div>
      </div>

      <style jsx>{`
        /* 3D Perspective Container */
        .perspective {
          perspective: 1000px;
        }

        /* Floating animations for left side */
        @keyframes floatLeft {
          0%, 100% {
            transform: translateY(0px) translateX(0px);
          }
          50% {
            transform: translateY(-16px) translateX(-8px);
          }
        }

        @keyframes floatLeftDelayed {
          0%, 100% {
            transform: translateY(0px) translateX(0px);
          }
          50% {
            transform: translateY(-16px) translateX(-8px);
          }
        }

        /* Floating animations for right side */
        @keyframes floatRight {
          0%, 100% {
            transform: translateY(0px) translateX(0px);
          }
          50% {
            transform: translateY(-16px) translateX(8px);
          }
        }

        @keyframes floatRightDelayed {
          0%, 100% {
            transform: translateY(0px) translateX(0px);
          }
          50% {
            transform: translateY(-16px) translateX(8px);
          }
        }

        /* Animation classes */
        .animate-float-left {
          animation: floatLeft 3.5s ease-in-out infinite;
        }

        .animate-float-left-delayed {
          animation: floatLeftDelayed 3.5s ease-in-out infinite 0.5s;
        }

        .animate-float-right {
          animation: floatRight 3.5s ease-in-out infinite;
        }

        .animate-float-right-delayed {
          animation: floatRightDelayed 3.5s ease-in-out infinite 0.5s;
        }
      `}</style>
    </section>
  );
}