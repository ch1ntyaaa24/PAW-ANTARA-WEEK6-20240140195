/**
 * Render the dashboard page with user role data from cookies.
 *
 * @param {Object} req - Express request object.
 * @param {Object} res - Express response object.
 * @returns {void}
 */
const renderDashboard = (req, res) => {
  // 1. Mengambil role dari cookies yang sudah disisipkan saat login (default ke 'user' jika kosong)
  const userRole = req.cookies && req.cookies.userRole ? req.cookies.userRole : 'user';

  // 2. Kirim data role ke view dashboard.ejs agar tampilan bisa dibedakan
  res.render("dashboard", { 
    role: userRole 
  });
};

module.exports = {
  renderDashboard,
};