export default function errorHandler(err, req, res) {
  const stat = err.status || 500;
  const message = err.message || "internal server error";
  console.error(message);
  return res.status(stat).json({ message });
}
