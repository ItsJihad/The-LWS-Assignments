import { useContext } from "react";
import ApiContext from "../../context/ApiContext";
import BookCard from "../Books/BookCard";

export default function BookGrid({ Books }) {
  const { filteredBooks } = useContext(ApiContext);
  console.log(filteredBooks);

  return (
    <>
      {filteredBooks === null ? (
        <div
          id="books-grid"
          className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-6"
        >
          {Books.map((book) => {
            return <BookCard key={book.id} book={book} />;
          })}
        </div>
      ) : (
        <div
          id="books-grid"
          className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-6"
        >
          {filteredBooks.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      )}
    </>
  );
}
