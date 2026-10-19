

const Loader = () => {
    return (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-zinc-950 text-white">
            {/* Animated spinner */}
            <div className="relative flex items-center justify-center">
                <div className="h-16 w-16 rounded-full border-4 border-zinc-800" />

                <div className="absolute h-16 w-16 rounded-full border-4 border-transparent border-t-violet-500 animate-spin" />

                <div className="absolute h-3 w-3 rounded-full bg-violet-400 shadow-[0_0_18px_4px_rgba(139,92,246,0.5)]" />
            </div>

            {/* Loading text */}
            <h2 className="mt-7 text-lg font-semibold tracking-wide">
                Loading
                <span className="inline-flex ml-1 gap-1">
                    <span className="animate-bounce [animation-delay:0ms]">.</span>
                    <span className="animate-bounce [animation-delay:150ms]">.</span>
                    <span className="animate-bounce [animation-delay:300ms]">.</span>
                </span>
            </h2>

            <p className="mt-2 text-sm text-zinc-500">
                Preparing your experience
            </p>

            {/* Subtle progress line */}
            <div className="mt-6 h-1 w-40 overflow-hidden rounded-full bg-zinc-800">
                <div className="h-full w-1/2 rounded-full bg-gradient-to-r from-violet-600 to-indigo-400 animate-[loading_1.5s_ease-in-out_infinite]" />
            </div>

            <style>{`
        @keyframes loading {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(200%); }
        }
      `}</style>
        </div>
    );
};

export default Loader;
