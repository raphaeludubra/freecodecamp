export function authorizeModification(req, res, next) {
  const { role, id } = req.user;
  const { userId } = req.params;

  // Parents can modify anyone's watchlist.
  if (role === "parent") {
    return next();
  }

  // Children can only modify their own watchlist.
  if (role === "child" && String(id) === String(userId)) {
    return next();
  }

  return res.status(403).json({
    error: "Access denied",
  });
}
