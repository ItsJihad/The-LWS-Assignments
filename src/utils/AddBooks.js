async function addBookToReadingList(bookId, progress) {
  const res = await fetch("http://localhost:4020/api/reading-list", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ bookId, progress }),
  });

  const data = await res.json();

  if (!res.ok) {
    const error = new Error(data.message || "Failed to add book");
    error.status = res.status;
    throw error;
  }

  return data;
}

export default addBookToReadingList;
