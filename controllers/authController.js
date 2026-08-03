const authService = require("../services/authService");

/**
 * Render the login page with no initial error.
 *
 * @param {Object} req - Express request object.
 * @param {Object} res - Express response object.
 * @returns {void}
 */
const renderLogin = (req, res) => {
  res.render("login", { error: null });
};

/**
 * Handle user authentication submitted from the login form.
 *
 * @param {Object} req - Express request object containing the submitted credentials.
 * @param {Object} res - Express response object.
 * @returns {void}
 */
const handleLogin = (req, res) => {
  const { username, password } = req.body;
  const isValid = authService.loginUser(username, password);

  if (isValid) {
    // 1. Ambil data role user dari authService berdasarkan username
    const role = authService.getRoleByUsername(username);

    // 2. Simpan token autentikasi bawaan ke cookie
    res.cookie("auth_token", "akhjwuawiuf", { httpOnly: true });

    // 3. Simpan data role ke cookie 'userRole' selama 1 jam agar bisa dibaca middleware RBAC
    res.cookie("userRole", role, { maxAge: 3600000, httpOnly: true });

    // 4. Alihkan pengguna ke halaman dashboard
    res.redirect("/dashboard");
  } else {
    res.render("login", { error: "Username atau password salah bre" });
  }
};

/**
 * Clear the authentication cookie and redirect the user to the login page.
 *
 * @param {Object} req - Express request object.
 * @param {Object} res - Express response object.
 * @returns {void}
 */
const logout = (req, res) => {
  // Hapus semua cookie yang berkaitan dengan login dan role
  res.clearCookie("auth_token");
  res.clearCookie("userRole");
  res.redirect("/login");
};

module.exports = {
  renderLogin,
  handleLogin,
  logout,
};