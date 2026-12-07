  const requireAdmin = (req, res, next) => {
    if (req.session.role !== "admin") return res.redirect("/admin");
    return next();
  };

  module.exports = requireAdmin;