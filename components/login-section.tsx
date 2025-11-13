import React, { useState } from 'react';

// ---------------- ICON TILE CONTAINER ----------------
const IconTile = ({ children }) => (
  <div className="flex justify-center p-2">
    <div className="w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-br from-blue-50 to-white flex items-center justify-center rounded-xl shadow-lg border-2 border-gray-200 transform transition-all duration-300 hover:scale-110 hover:shadow-xl">
      {children}
    </div>
  </div>
);

// ---------------- CUSTOM SVG ICONS ----------------

const TargetIcon = () => (
  <svg className="w-20 h-20" viewBox="0 0 100 100" fill="none">
    <circle cx="50" cy="50" r="40" stroke="#00a8e8" strokeWidth="5"/>
    <circle cx="50" cy="50" r="28" stroke="#f73e5d" strokeWidth="5"/>
    <circle cx="50" cy="50" r="16" fill="#f73e5d"/>
    <circle cx="50" cy="50" r="4" fill="#00a8e8"/>
  </svg>
);

const ChartIcon = () => (
  <svg className="w-20 h-20" viewBox="0 0 100 100" fill="none">
    <line x1="15" y1="85" x2="85" y2="85" stroke="#00a8e8" strokeWidth="4"/>
    <line x1="15" y1="15" x2="15" y2="85" stroke="#00a8e8" strokeWidth="4"/>
    <rect x="25" y="60" width="12" height="25" fill="#f73e5d"/>
    <rect x="40" y="45" width="12" height="40" fill="#f6c648"/>
    <rect x="55" y="30" width="12" height="55" fill="#00a8e8"/>
  </svg>
);

const LaunchIcon = () => (
  <svg className="w-20 h-20" viewBox="0 0 100 100" fill="none">
    <circle cx="50" cy="50" r="40" stroke="#f73e5d" strokeWidth="5"/>
    <circle cx="50" cy="50" r="30" fill="url(#playGradient)"/>
    <polygon points="43,40 68,50 43,60" fill="white"/>
    <defs>
      <linearGradient id="playGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#00a8e8" />
        <stop offset="100%" stopColor="#f73e5d" />
      </linearGradient>
    </defs>
  </svg>
);

const SearchQuestionIcon = () => (
  <svg className="w-20 h-20" viewBox="0 0 100 100" fill="none">
    <circle cx="45" cy="45" r="30" stroke="#00a8e8" strokeWidth="5"/>
    <circle cx="45" cy="72" r="3" fill="#f73e5d"/>
  </svg>
);

const UsersIcon = () => (
  <svg className="w-20 h-20" viewBox="0 0 100 100" fill="none">
    <circle cx="50" cy="35" r="10" fill="#00a8e8"/>
    <circle cx="28" cy="55" r="9" fill="#f73e5d"/>
    <circle cx="72" cy="55" r="9" fill="#f6c648"/>
  </svg>
);

const DocumentIcon = () => (
  <svg className="w-20 h-20" viewBox="0 0 100 100" fill="none">
    <path d="M30 12H70L88 30V88H30Z" stroke="#f6c648" strokeWidth="5" fill="#fff"/>
    <line x1="38" y1="78" x2="78" y2="78" stroke="#00a8e8" strokeWidth="3"/>
  </svg>
);

// ---------------- BRAND ICONS ----------------

// Official Google “G” icon
const GoogleIcon = () => (
  <svg className="w-8 h-8" viewBox="0 0 48 48">
    <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9 3.5l6.4-6.4C35.2 2.7 29.9 0 24 0 14.7 0 6.6 5.4 2.7 13.2l7.8 6c2-6 7.7-9.7 13.5-9.7z"/>
    <path fill="#FBBC05" d="M46.5 24c0-1.7-.2-3.3-.6-4.9H24v9.3h12.7c-.5 2.6-2.1 5.1-4.5 6.7l7 5.4C43.9 36.2 46.5 30.5 46.5 24z"/>
    <path fill="#34A853" d="M10.5 28.8c-.5-1.4-.8-3-.8-4.8s.3-3.4.8-4.8l-7.8-6C.9 16.3 0 20 0 24s.9 7.7 2.7 10.8l7.8-6z"/>
    <path fill="#4285F4" d="M24 48c6.5 0 12-2.1 16-5.7l-7-5.4c-2 1.4-4.5 2.3-7.2 2.3-5.8 0-10.9-3.9-12.8-9.2l-7.8 6C6.6 42.6 14.7 48 24 48z"/>
  </svg>
);

// Official Apple black logo
const AppleIcon = () => (
  <svg className="w-8 h-8" viewBox="0 0 48 48">
    <path
      fill="black"
      d="M32.5 17.3c-2-.1-4.4 1.2-5.7 1.2-1.3 0-3.3-1.2-5.4-1.1-2.8.1-5.3 1.7-6.8 4.4-2.9 5-0.8 12.3 2.1 16.4 1.4 2 3.1 4.2 5.4 4.1 2.1-.1 3-1.3 5.6-1.3 2.6 0 3.4 1.3 5.6 1.3 2.3 0 3.9-2 5.4-4 1.7-2.4 2.4-4.7 2.4-4.8-.1-.1-4.6-1.8-4.7-7.1-.1-4.4 3.6-6.4 3.8-6.5-2.1-3-5.3-3.3-6.3-3.4zM28.3 13.6c1.1-1.4 1.9-3.4 1.7-5.4-1.6.1-3.6 1.2-4.8 2.7-1 1.2-1.9 3.3-1.7 5.2 1.8.1 3.6-1 4.8-2.5z"
    />
  </svg>
);

// ---------------- MAIN COMPONENT ----------------

export default function LoginSection() {
  const [isSignUp, setIsSignUp] = useState(false);

  return (
    <section className="py-8 bg-gradient-to-br from-[#f0f4ff] to-[#e8eeff] min-h-screen flex items-center justify-center font-sans">
      <div className="w-full max-w-5xl mx-auto px-3 sm:px-6">

        <div className="bg-white rounded-2xl overflow-hidden shadow-2xl flex flex-col md:flex-row">

          {/* LEFT SIDE */}
          <div className="w-full md:w-1/2 p-6 sm:p-8">
            <div className="text-center mb-6">
              <h2 className="text-3xl sm:text-4xl font-extrabold leading-tight">
                <span className="text-[#f73e5d]">SKILL</span><br/>
                <span className="text-[#00a8e8]">ASSESSMENT</span><br/>
                <span className="text-[#f6c648]">LIBRARY</span>
              </h2>
            </div>

            <div className="grid grid-cols-3 gap-4 justify-items-center">
              <IconTile><TargetIcon /></IconTile>
              <IconTile><ChartIcon /></IconTile>
              <IconTile><LaunchIcon /></IconTile>
              <IconTile><SearchQuestionIcon /></IconTile>
              <IconTile><UsersIcon /></IconTile>
              <IconTile><DocumentIcon /></IconTile>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="w-full md:w-1/2 bg-[#00418d] p-6 sm:p-8 flex items-center justify-center">
            <div className="w-full max-w-sm">
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-6 text-center">
                {isSignUp ? 'Create Account' : 'Sign in to Skill Kwiz'}
              </h2>

              <form className="space-y-5">

                {isSignUp && (
                  <input
                    type="text"
                    placeholder="Full Name"
                    className="w-full p-4 rounded-lg bg-white text-gray-800"
                  />
                )}

                <input
                  type="email"
                  placeholder="Email"
                  className="w-full p-4 rounded-lg bg-white text-gray-800"
                />

                <input
                  type="password"
                  placeholder="Password"
                  className="w-full p-4 rounded-lg bg-white text-gray-800"
                />

                <button type="submit" className="w-full bg-[#f73e5d] text-white p-4 rounded-lg font-bold">
                  {isSignUp ? 'Create Account' : 'Sign In'}
                </button>

                {/* SOCIAL LOGIN */}
                <div className="text-center text-white pt-4">
                  <p className="text-gray-300 text-xs mb-4">— Or continue with —</p>

                  <div className="flex justify-center gap-6">
                    <button type="button" className="w-16 h-16 rounded-full bg-white flex items-center justify-center shadow-md hover:scale-110 transition">
                      <GoogleIcon />
                    </button>
                    <button type="button" className="w-16 h-16 rounded-full bg-white flex items-center justify-center shadow-md hover:scale-110 transition">
                      <AppleIcon />
                    </button>
                  </div>
                </div>

                {/* SWITCH SIGN UP / SIGN IN */}
                <div className="text-center pt-5 border-t border-gray-400">
                  <p className="text-white text-sm mb-4">
                    {isSignUp ? 'Already have an account?' : "Don't have an account?"}
                  </p>

                  <button
                    type="button"
                    onClick={() => setIsSignUp(!isSignUp)}
                    className={`w-full py-3 rounded-lg font-bold ${
                      isSignUp ? 'bg-gray-300 text-gray-800' : 'bg-[#f6c648] text-[#00418d]'
                    }`}
                  >
                    {isSignUp ? 'Back to Sign In' : 'Create New Account'}
                  </button>
                </div>

              </form>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
