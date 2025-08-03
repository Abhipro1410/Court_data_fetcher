module.exports = function (err, req, res, next) {
  console.error("🔴 Error Handler:", err.message);
  res.status(500).json({ error: "Something went wrong on the server." });
};
