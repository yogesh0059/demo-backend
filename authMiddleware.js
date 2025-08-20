// Fake authentication middleware
function protect(req, res, next) {
  const token = req.headers.authorization;
  if (token === "Bearer demo-token") {
    next();
  } else {
    res.status(401).json({ message: "Not authorized" });
  }
}

module.exports = { protect };
