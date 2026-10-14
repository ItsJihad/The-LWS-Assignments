export default function BookGrid() {
  return (
    <div id="books-grid" className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-6">
      {/* Book Card 1: Clean Code */}
      <article className="group bg-[#111111] rounded-xl border border-neutral-800/80 hover:border-[#0077BC] transition-all duration-300 flex flex-col overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-[#0077BC]/10 hover:-translate-y-1">
        <div className="relative bg-neutral-900 h-64 overflow-hidden flex items-center justify-center p-3">
          <img
            src="assets/images/books/book-1.svg"
            alt="Clean Code Book Cover"
            className="h-full w-auto max-w-full object-contain rounded-md shadow-md group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
          />
          <span className="absolute top-3 left-3 px-2.5 py-1 bg-black/80 backdrop-blur text-white text-xs font-mono-code font-bold rounded border border-neutral-700">
            Tech
          </span>
          <span className="absolute top-3 right-3 px-2 py-1 bg-amber-500/90 text-black text-xs font-bold rounded flex items-center gap-1">
            <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
              <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
            </svg>
            4.8
          </span>
        </div>
        <div className="p-5 flex-1 flex flex-col">
          <div className="flex items-center justify-between gap-2 text-xs text-neutral-400 font-mono-code mb-1.5">
            <span>Year: 2024</span>
            <span className="text-[#009866] font-bold">$34.99</span>
          </div>
          <h3 className="font-display text-lg text-white group-hover:text-[#0077BC] transition-colors line-clamp-1 leading-snug mb-1">
            Clean Code
          </h3>
          <p className="text-sm font-medium text-neutral-400 mb-3">
            By <span className="text-neutral-200">Sumit Saha</span>
          </p>
          <p className="text-xs text-neutral-400/90 line-clamp-2 mb-4 leading-relaxed flex-1">
            A handbook of agile software craftsmanship for building clean, maintainable, and elegant code.
          </p>
          <button
            data-book-id="1"
            className="btn-toggle-reading-list w-full py-3 px-4 rounded-xl font-mono-code font-bold text-xs uppercase tracking-wider transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer min-h-[44px] bg-neutral-800 hover:bg-[#DC2626] text-white border border-neutral-700 hover:border-red-600"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
            Remove from Shelf
          </button>
        </div>
      </article>

      {/* Book Card 2: Atomic Habits */}
      <article className="group bg-[#111111] rounded-xl border border-neutral-800/80 hover:border-[#0077BC] transition-all duration-300 flex flex-col overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-[#0077BC]/10 hover:-translate-y-1">
        <div className="relative bg-neutral-900 h-64 overflow-hidden flex items-center justify-center p-3">
          <img
            src="assets/images/books/book-2.svg"
            alt="Atomic Habits Book Cover"
            className="h-full w-auto max-w-full object-contain rounded-md shadow-md group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
          />
          <span className="absolute top-3 left-3 px-2.5 py-1 bg-black/80 backdrop-blur text-white text-xs font-mono-code font-bold rounded border border-neutral-700">
            Productivity
          </span>
          <span className="absolute top-3 right-3 px-2 py-1 bg-amber-500/90 text-black text-xs font-bold rounded flex items-center gap-1">
            <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
              <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
            </svg>
            4.9
          </span>
        </div>
        <div className="p-5 flex-1 flex flex-col">
          <div className="flex items-center justify-between gap-2 text-xs text-neutral-400 font-mono-code mb-1.5">
            <span>Year: 2023</span>
            <span className="text-[#009866] font-bold">$27.00</span>
          </div>
          <h3 className="font-display text-lg text-white group-hover:text-[#0077BC] transition-colors line-clamp-1 leading-snug mb-1">
            Atomic Habits
          </h3>
          <p className="text-sm font-medium text-neutral-400 mb-3">
            By <span className="text-neutral-200">Saad Hasan</span>
          </p>
          <p className="text-xs text-neutral-400/90 line-clamp-2 mb-4 leading-relaxed flex-1">
            An easy and proven way to build good habits and break bad ones through tiny, compound changes.
          </p>
          <button
            data-book-id="2"
            className="btn-toggle-reading-list w-full py-3 px-4 rounded-xl font-mono-code font-bold text-xs uppercase tracking-wider transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer min-h-[44px] bg-neutral-800 hover:bg-[#DC2626] text-white border border-neutral-700 hover:border-red-600"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
            Remove from Shelf
          </button>
        </div>
      </article>

      {/* Book Card 3: The Pragmatic Programmer */}
      <article className="group bg-[#111111] rounded-xl border border-neutral-800/80 hover:border-[#0077BC] transition-all duration-300 flex flex-col overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-[#0077BC]/10 hover:-translate-y-1">
        <div className="relative bg-neutral-900 h-64 overflow-hidden flex items-center justify-center p-3">
          <img
            src="assets/images/books/book-3.svg"
            alt="The Pragmatic Programmer Book Cover"
            className="h-full w-auto max-w-full object-contain rounded-md shadow-md group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
          />
          <span className="absolute top-3 left-3 px-2.5 py-1 bg-black/80 backdrop-blur text-white text-xs font-mono-code font-bold rounded border border-neutral-700">
            Tech
          </span>
          <span className="absolute top-3 right-3 px-2 py-1 bg-amber-500/90 text-black text-xs font-bold rounded flex items-center gap-1">
            <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
              <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
            </svg>
            4.7
          </span>
        </div>
        <div className="p-5 flex-1 flex flex-col">
          <div className="flex items-center justify-between gap-2 text-xs text-neutral-400 font-mono-code mb-1.5">
            <span>Year: 2022</span>
            <span className="text-[#009866] font-bold">$39.50</span>
          </div>
          <h3 className="font-display text-lg text-white group-hover:text-[#0077BC] transition-colors line-clamp-1 leading-snug mb-1">
            The Pragmatic Programmer
          </h3>
          <p className="text-sm font-medium text-neutral-400 mb-3">
            By <span className="text-neutral-200">Akash Ahmed</span>
          </p>
          <p className="text-xs text-neutral-400/90 line-clamp-2 mb-4 leading-relaxed flex-1">
            Your journey to mastery: core pragmatic philosophy and software coding craftsmanship.
          </p>
          <button
            data-book-id="3"
            className="btn-toggle-reading-list w-full py-3 px-4 rounded-xl font-mono-code font-bold text-xs uppercase tracking-wider transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer min-h-[44px] bg-neutral-800 hover:bg-[#DC2626] text-white border border-neutral-700 hover:border-red-600"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
            Remove from Shelf
          </button>
        </div>
      </article>


    </div>
  );
}
