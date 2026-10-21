export default function NoBooksFound() {
    return (
        <div className="bg-[#111111] rounded-2xl border border-neutral-800 p-8 sm:p-12 flex flex-col items-center justify-center text-center shadow-lg">
            {/* Empty State Icon */}
            <div className="w-20 h-20 rounded-2xl bg-neutral-900 border border-neutral-800 flex items-center justify-center mb-6">
                <svg
                    className="w-10 h-10 text-neutral-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.5"
                        d="M12 7v10m-5-5h10M5 3h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2z"
                    />
                </svg>
            </div>

            {/* Heading */}
            <h2 className="font-display text-xl sm:text-2xl text-white mb-2">
                No Books Found
            </h2>

            {/* Description */}
            <p className="text-sm text-neutral-400 max-w-md leading-relaxed mb-6">
                Your shelf is looking a little empty. Explore the catalog and
                add your favorite books to start building your personal reading list.
            </p>

            {/* Action */}
            <a
                href="/"
                className="px-6 py-3.5 bg-[#0077BC] hover:bg-[#006097] text-white font-mono-code font-bold rounded-xl text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2.5 shadow-lg shadow-[#0077BC]/20 hover:shadow-[#0077BC]/40 hover:-translate-y-0.5 transition-all"
            >
                Explore Books
                <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2.5"
                        d="M7 17L17 7M7 7h10v10"
                    />
                </svg>
            </a>
        </div>
    );
}