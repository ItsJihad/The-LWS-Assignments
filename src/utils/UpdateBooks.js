async function updateProgress(id, progress) {
  const res = await fetch(`http://localhost:4020/api/reading-list/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ progress })
  });
  const data = await res.json();
  console.log(data);
}
export default updateProgress ;