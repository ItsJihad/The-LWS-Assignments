import { useContext } from "react";
import ApiContext from "../../context/ApiContext";
import BookCard from "../Books/BookCard";
import NoBooksFound from "../Common/NoBooksFound";

export default function BookGrid({ AllBooks: Books, results, sorted,setSummary }) {
  const { filteredBooks } = useContext(ApiContext);

  return (
    <>
      {results !== null ? (
        results.length > 0 ? (
          <div id="books-grid" className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-6">
            {results.map((book) => (
              <BookCard key={book.id} {...{book,setSummary}} />
            ))}
          </div>
        ) : (
          <NoBooksFound />
        )
      ) : sorted !== null ? (
        sorted.length > 0 ? (
          <div id="books-grid" className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-6">
            {sorted.map((book) => (
              <BookCard key={book.id} {...{book,setSummary}} />
            ))}
          </div>
        ) : (
          <NoBooksFound />
        )
      ) : filteredBooks === null ? (
        <div id="books-grid" className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-6">
          {Books.map((book) => (
            <BookCard key={book.id} {...{book,setSummary}} />
          ))}
        </div>
      ) : filteredBooks.length > 0 ? (
        <div id="books-grid" className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-6">
          {filteredBooks.map((book) => (
            <BookCard key={book.id} {...{book,setSummary}} />
          ))}
        </div>
      ) : (
        <NoBooksFound />
      )}
    </>
  );
}