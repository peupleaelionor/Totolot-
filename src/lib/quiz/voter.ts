export function voterToken() {
  const key = "totolot-voter";
  const saved = localStorage.getItem(key);
  if (saved) return saved;
  const next = crypto.randomUUID();
  localStorage.setItem(key, next);
  return next;
}
