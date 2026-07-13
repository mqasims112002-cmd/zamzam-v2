export default function Footer() {
  return (
    <footer className="bg-[#0d0d0d] text-center text-neutral-400 py-8 px-6 border-t border-neutral-900">
      <div className="max-w-7xl mx-auto flex flex-col items-center gap-4">
        <p className="text-sm font-light text-neutral-500">
          © 2026 Zam Zam Collection. All Rights Reserved.
        </p>

        {/* Thin Gold Divider */}
        <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-[#C9A227]/40 to-transparent" />

        {/* Developer Credit */}
        <p className="text-xs font-light text-neutral-600 flex items-center gap-1.5 tracking-wider select-none">
          Website Designed &amp; Developed by{" "}
          <a
            href="https://wa.me/917447763017"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1 font-semibold text-[#C9A227] hover:text-yellow-400 transition-colors duration-300 relative py-0.5"
          >
            Qasim Web Studio
            {/* Smooth gold underline transition on hover */}
            <span className="absolute bottom-0 left-0 w-full h-[1px] bg-yellow-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

            {/* Small external-link SVG icon that appears on hover */}
            <svg
              className="w-3 h-3 opacity-0 group-hover:opacity-100 -translate-y-0.5 group-hover:translate-y-0 transition-all duration-300 text-yellow-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2.5"
                d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
              />
            </svg>
          </a>
        </p>
      </div>
    </footer>
  );
}