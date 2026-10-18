import BookCard from "../components/BookCard";

export default function BookGrid({ Books }) {
  return (
    <div
      id="books-grid"
      className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-6"
    >
      {Books.map((book) => {
        return <BookCard key={book.id} book={book}></BookCard>;
      })}
    </div>
  );
}
