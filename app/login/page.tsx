"use client";

export default function LoginPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white px-4 antialiased relative">

      {/* Logo (top-left fixed position like Figma) */}
      <div className="absolute top-6 left-6 pb-4">
        <svg width="32" height="48" viewBox="0 0 38 57">
          <circle cx="28.5" cy="28.5" r="9.5" fill="#00B6FF" />
          <circle cx="9.5" cy="47.5" r="9.5" fill="#24CB71" />
          <path d="M19 0h9.5a9.5 9.5 0 010 19H19V0z" fill="#FF7237" />
          <path d="M0 9.5A9.5 9.5 0 019.5 0H19v19H9.5A9.5 9.5 0 010 9.5z" fill="#FF3737" />
          <path d="M0 28.5A9.5 9.5 0 019.5 19H19v19H9.5A9.5 9.5 0 010 28.5z" fill="#874FFF" />
        </svg>
      </div>

      {/* CENTER CONTENT */}
      <div className="flex flex-1 items-center justify-center">
        <div className="w-full sm:w-[356px] sm:max-w-[356px]">

          <form className="space-y-4">

            {/* Title */}
            <h1 className="text-[32px] w-auto h-[41.6px] [@media(max-width:320px)]:mt-20 [@media(max-width:320px)]:mb-10 text-black font-medium font-sans tracking-[-0.32px] text-center">
              Sign in to Figma
            </h1>

            {/* Google Button */}
            <button
              type="button"
              className="w-full sm:w-[356px] h-12 border text-black border-black bg-transparent rounded-md flex items-center justify-center gap-3 hover:bg-gray-50 transition focus:outline-none text-[18px] font-sans"
            >
              <svg width="18" height="18" viewBox="0 0 18 18">
                <path fill="#4285f4" d="M17.64 9.2H9v3.48h4.84c-.21 1.12-.84 2.08-1.8 2.72v2.26h2.91c1.7-1.57 2.69-3.87 2.69-6.66z" />
                <path fill="#34a853" d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.91-2.26c-.8.54-1.83.86-3.05.86-2.34 0-4.33-1.58-5.04-3.71H.96v2.33C2.44 15.98 5.48 18 9 18z" />
                <path fill="#fbbc05" d="M3.96 10.71A5.4 5.4 0 013.68 9c0-.6.1-1.17.28-1.71V4.96H.96A8.99 8.99 0 000 9c0 1.45.35 2.83.96 4.04l3-2.33z" />
                <path fill="#ea4335" d="M9 3.58c1.32 0 2.5.45 3.44 1.34l2.58-2.58C13.46.89 11.42 0 9 0 5.48 0 2.44 2.02.96 4.96l3 2.33c.7-2.13 2.69-3.71 5.04-3.71z" />
              </svg>
              <span>Continue with Google</span>
            </button>

            {/* OR */}
            <p className="text-center text-[14px] text-xs text-black">or</p>

            {/* Email */}
            <div className="relative">
              <span className="absolute w-auto h-[13.75px] top-2 left-3 text-[11px] font-mono uppercase text-black">
                Email
              </span>
              <input
                type="email"
                className="w-full sm:w-[356px] h-[53px] px-3 pt-6 pb-[6px] bg-[#00000014] text-[rgba(0,0,0,0.8)] rounded-md text-[11px] font-mono uppercase focus:outline-none border border-transparent hover:border-2 hover:border-black focus:border-[3px]"
              />
            </div>

            {/* Password */}
            <div className="relative">
              <span className="absolute w-auto h-[13.75px] top-2 left-3 text-[11px] font-mono uppercase text-black">
                Password
              </span>
              <input
                type="password"
                className="w-full sm:w-[356px] h-[53px] px-3 pt-6 pb-[6px] bg-[#00000014] text-[rgba(0,0,0,0.8)] rounded-md text-[11px] font-mono uppercase focus:outline-none border border-transparent hover:border-2 hover:border-black focus:border-[3px]"
              />
            </div>

            {/* Login Button */}
            <button
              type="submit"
              className="w-full h-12 bg-black text-white rounded-md hover:bg-gray-900 transition focus:outline-none text-[18px] font-sans"
            >
              Log in
            </button>

            {/* Links */}
            <div className="text-center text-sm space-y-4 mt-4">
              <p className="text-[#007be5] font-sans cursor-pointer">
                Use single sign-on
              </p>
              <p className="text-[#007be5] font-sans cursor-pointer">
                Reset password
              </p>
              <p className="text-gray-500">
                No account?{" "}
                <span className="text-[#007be5] font-sans cursor-pointer">
                  Create one
                </span>
              </p>
            </div>

          </form>
        </div>
      </div>

      {/* FOOTER (NOW FIXED AT BOTTOM) */}
      <div className="pb-6">
        <p className="text-xs text-gray-400 text-center">
          Do not sell or share my personal info 
        </p>
      </div>

    </div>
  );
}