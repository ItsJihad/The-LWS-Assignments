import React from 'react'

function NotFoundCard() {
  return (
    <article className="project-card bg-[#121215] border border-zinc-800 mb-5 rounded-2xl p-6 sm:p-8 transition-all shadow-sm flex flex-col items-center justify-center text-center">

    {/* 404 Icon */}
    <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center mb-4">
        <svg
            className="w-7 h-7 sm:w-8 sm:h-8 text-zinc-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
        >
            <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
        </svg>
    </div>

    {/* 404 */}
    <div className="text-4xl sm:text-5xl font-bold text-zinc-200 tracking-tight font-mono-code">
        404
    </div>

    {/* Title */}
    <h4 className="mt-3 text-base sm:text-lg font-bold text-white tracking-tight">
        No Projects Found
    </h4>

    {/* Description */}
    <p className="mt-1.5 max-w-md text-xs sm:text-sm text-zinc-500 leading-relaxed">
        We couldn't find any projects matching your current filters.
        Try changing your filters or create a new project.
    </p>

     

</article>
  )
}

export default NotFoundCard
