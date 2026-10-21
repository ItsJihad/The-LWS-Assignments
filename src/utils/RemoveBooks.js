async function removeFromReadingList(id) {
  const res = await fetch(`http://localhost:4020/api/reading-list/${id}`, {
    method: 'DELETE'
  });
  const data = await res.json();
  console.log(data);
}
export default removeFromReadingList