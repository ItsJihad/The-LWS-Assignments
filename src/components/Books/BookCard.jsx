import { useState } from "react";
import { toast } from "react-toastify";
import useFetch from "../../hooks/useFetch";
import addBookToReadingList from "../../utils/AddBooks";
import BookDetailsModal from "../Books/BookDetails";

export default function BookCard({ book, setSummary }) {
  const [OpenModal, setOpenModal] = useState(false)
  const { Apidata: BookData } = useFetch(`http://localhost:4020/api/books/${book.id}`)

  const HandleAdd = async (id) => {
    try {
      await addBookToReadingList(id);

      setSummary((prev) => ({
        ...prev,
        totalBooks: prev.totalBooks + 1,
      }));

      toast.success("Book added to your shelf!");
    } catch (error) {
      if (error.response?.status === 409) {
        toast.warning("This book is already on your shelf!");
      } else {
        toast.error("This book is already on your shelf!");
      }
    }
  };

  return (
    <>
      {OpenModal && <BookDetailsModal {...{ BookData, setOpenModal }} />}
      <article className="group bg-[#111111] rounded-xl border border-neutral-800/80 hover:border-[#0077BC] transition-all duration-300 flex flex-col overflow-hidden z-7 shadow-lg hover:shadow-2xl hover:shadow-[#0077BC]/10 hover:-translate-y-1">
        {/* Book Cover Container */}
        <div onClick={() => setOpenModal(true)} className="relative bg-neutral-900 h-64 overflow-hidden flex items-center justify-center p-3">
          <img
            src={book.coverImage}

            alt="Clean Code Book Cover"
            className="h-full w-auto max-w-full object-contain rounded-md shadow-md group-hover:scale-105 transition-transform duration-300 hover:cursor-pointer"
            loading="lazy"
          />
          <span className="absolute top-3 left-3 px-2.5 py-1 bg-black/80 backdrop-blur text-white text-xs font-mono-code font-bold rounded border border-neutral-700">
            {book.title}
          </span>
          <span className="absolute top-3 right-3 px-2 py-1 bg-amber-500/90 text-black text-xs font-bold rounded flex items-center gap-1">
            <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
              <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
            </svg>
            {book.rating}
          </span>
        </div>

        {/* Content Details */}
        <div className="p-5 flex-1 flex flex-col">
          <div className="flex items-center justify-between gap-2 text-xs text-neutral-400 font-mono-code mb-1.5">
            <span>{book.publishedYear}</span>
            <span className="text-[#009866] font-bold">{book.price}</span>
          </div>

          <h3 className="font-display text-lg text-white group-hover:text-[#0077BC] transition-colors line-clamp-1 leading-snug mb-1">
            {book.title}
          </h3>

          <p className="text-sm font-medium text-neutral-400 mb-3">
            By <span className="text-neutral-200">{book.author}</span>
          </p>

          <p className="text-xs text-neutral-400/90 line-clamp-2 mb-4 leading-relaxed flex-1">
            {book.description}
          </p>

          {/* Action Button */}
          <button
            onClick={() => HandleAdd(book.id)}
            className="btn-toggle-reading-list z-10 w-full py-3 px-4 rounded-xl font-mono-code font-bold text-xs uppercase tracking-wider transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer min-h-[44px] bg-[#0077BC] hover:bg-[#DC2626] text-white border border-neutral-700 hover:border-red-600"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
            Add To Shelf
          </button>
        </div>
      </article>
    </>
  );
}
