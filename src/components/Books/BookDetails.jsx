export default function BookDataDetails({ BookData, setOpenModal }) {

  if (!BookData) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
      <div className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/10 bg-[#111111] shadow-2xl">

        {/* Close icon - visual only */}
        <div onClick={() => setOpenModal(false)} className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-black/60 text-2xl text-gray-300 hover:cursor-pointer">
          &times;
        </div>

        {/* Book hero */}
        <div className="flex flex-col gap-8 bg-[#191919] p-6 pt-16 sm:flex-row sm:items-center sm:p-10">

          {/* Cover */}
          <div className="flex shrink-0 justify-center sm:w-52">
            <div className="w-44 overflow-hidden rounded-lg border border-white/10 shadow-2xl sm:w-48">
              <img
                src={`/${BookData.coverImage}`}
                alt={`${BookData.title} book cover`}
                className="aspect-[2/3] w-full object-cover"
              />
            </div>
          </div>

          {/* Main information */}
          <div className="flex-1">
            <div className="mb-4 flex flex-wrap items-center gap-2">
              <span className="rounded-md border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-400">
                {BookData.genre}
              </span>

              <span className="rounded-md bg-yellow-500 px-3 py-1 text-sm font-bold text-black">
                ★ {BookData.rating}
              </span>
            </div>

            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              {BookData.title}
            </h2>

            <p className="mt-3 text-gray-400">
              By{" "}
              <span className="font-semibold text-gray-200">
                {BookData.author}
              </span>
            </p>

            <p className="mt-5 text-sm leading-7 text-gray-400">
              {BookData.description}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <span className="text-3xl font-bold text-emerald-400">
                {BookData.price}
              </span>

              <span className="text-sm text-gray-500">
                Published {BookData.publishedYear}
              </span>
            </div>


          </div>
        </div>

        {/* Additional details */}
        <div className="p-6 sm:p-10">
          <h3 className="text-lg font-bold text-white">
            About this book
          </h3>

          <p className="mt-3 text-sm leading-7 text-gray-400">
            {BookData.description}
          </p>

          <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Detail label="AUTHOR" value={BookData.author} />
            <Detail label="GENRE" value={BookData.genre} />
            <Detail label="PUBLICATION YEAR" value={BookData.publishedYear} />
            <Detail label="RATING" value={`${BookData.rating} / 5`} />
            <Detail label="PRICE" value={BookData.price} />
            <Detail label="BOOK ID" value={BookData.id} />
          </div>

          {/* Action buttons - visual only */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <div className="flex flex-1 items-center justify-center rounded-xl bg-emerald-500 px-6 py-3.5 font-mono text-sm font-bold uppercase tracking-wider text-black hover:cursor-pointer">
              Add to Bookshelf
            </div>

            <button onClick={() => setOpenModal(false)} className="flex items-center justify-center rounded-xl border border-white/10 bg-[#242424] px-6 py-3.5 font-mono text-sm font-bold uppercase tracking-wider text-white hover:cursor-pointer">
              Close details
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Detail({ label, value }) {
  return (
    <div className="rounded-xl border border-white/10 bg-[#191919] p-4">
      <p className="text-[10px] font-bold tracking-widest text-gray-500">
        {label}
      </p>
      <p className="mt-2 break-words text-sm font-medium text-gray-200">
        {value ?? "N/A"}
      </p>
    </div>
  );
}
