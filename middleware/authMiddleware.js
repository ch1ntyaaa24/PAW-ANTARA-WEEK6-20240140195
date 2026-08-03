/**
 * Protects routes by checking for a valid authentication cookie.
 *
 * @param {Object} req - The Express request object.
 * @param {Object} res - The Express response object.
 * @param {Function} next - The next middleware function.
 * @returns {void}
 */
const authMiddleware = (req, res, next) => {
  const token = req.cookies.auth_token;

  if (!token) {
    return res.redirect("/login");
  }

  next();
};

module.exports = authMiddleware;
