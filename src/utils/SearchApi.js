async function searchBooks(keyword) {
  const url = new URL("http://localhost:4020/api/books");
  url.searchParams.append("search", keyword);
  const response = await fetch(url);
  const data = await response.json();
  return data;
}
export default searchBooks;
