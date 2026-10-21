import { useState } from "react";
import { toast } from "react-toastify";
import useFetch from "../../hooks/useFetch";
import addBookToReadingList from "../../utils/AddBooks";
import BookDetailsModal from "../Books/BookDetails";

export default function BookCard({ book, setSummary }) {
  const [OpenModal, setOpenModal] = useState(false);
  const { Apidata: BookData } = useFetch(
    `http://localhost:4020/api/books/${book.id}`,
  );

  const [ShelfBooks, setShelfBooks] = useState([]);
  const isOnShelf = ShelfBooks.some(
    (item) => String(item.bookId) === String(book.id),
  );

  const HandleAdd = async () => {
    try {
      await addBookToReadingList(book.id);

      // Update the shelf immediately
      setShelfBooks((prev) => [...prev, { bookId: book.id, progress: 0 }]);
      // what happened here, setShelfBooks has its previous state object , so it just spreaded it and replaced the id and progress with new one.
      setSummary((prev) => ({
        ...prev,
        totalBooks: prev.totalBooks + 1,
      }));

      toast.success("Book added to your shelf!");
    } catch (error) {
      toast.error(
        error.response?.status === 409
          ? "This book is already on your shelf!"
          : "Failed to add book.",
      );
    }
  };

  const HandleRemove = async () => {
    try {
      const res = await fetch(
        `http://localhost:4020/api/reading-list/${book.id}`,
        { method: "DELETE" },
      );

      if (!res.ok) {
        throw new Error("Failed to remove book");
      }

      setShelfBooks((prev) =>
        prev.filter((item) => String(item.bookId) !== String(book.id)),
      );

      setSummary((prev) => ({
        ...prev,
        totalBooks: Math.max(0, prev.totalBooks - 1),
      }));

      toast.warning("Book removed from your shelf!");
    } catch {
      toast.error("Failed to remove book.");
    }
  };

  return (
    <>
      {OpenModal && <BookDetailsModal {...{ BookData, setOpenModal }} />}
      <article className="group bg-[#111111] rounded-xl border border-neutral-800/80 hover:border-[#0077BC] transition-all duration-300 flex flex-col overflow-hidden z-7 shadow-lg hover:shadow-2xl hover:shadow-[#0077BC]/10 hover:-translate-y-1">
        {/* Book Cover Container */}
        <div
          onClick={() => setOpenModal(true)}
          className="relative bg-neutral-900 h-64 overflow-hidden flex items-center justify-center p-3"
        >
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
            onClick={isOnShelf ? HandleRemove : HandleAdd}
            className={`w-full py-3 px-4 rounded-xl font-bold text-xs hover:cursor-pointer uppercase ${
              isOnShelf
                ? "bg-red-600 hover:bg-red-700 text-white"
                : "bg-[#0077BC] hover:bg-[#0C7566] text-white"
            }`}
          >
            {isOnShelf ? "Remove from Shelf" : "Add to Shelf"}
          </button>
        </div>
      </article>
    </>
  );
}
