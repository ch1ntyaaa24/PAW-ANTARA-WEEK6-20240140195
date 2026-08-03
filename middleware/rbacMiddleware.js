/**
 * Middleware untuk mengecek hak akses berdasarkan Role (RBAC)
 * @param {Array<string>} allowedRoles - Daftar role yang diizinkan (misal: ['admin'])
 */
const authorizeRole = (allowedRoles) => {
  return (req, res, next) => {
    // 1. Membaca data role langsung dari cookies bawaan Express
    const userRole = req.cookies && req.cookies.userRole; 

    if (!userRole) {
      // Jika cookie tidak ditemukan (belum login), arahkan ke halaman login
      return res.status(401).render("login", { 
        error: "Silakan login terlebih dahulu." 
      });
    }

    // 2. Cek apakah role yang ada di cookie terdaftar dalam allowedRoles
    if (allowedRoles.includes(userRole)) {
      return next(); // Jika role sesuai, izinkan akses ke route berikutnya
    }

    // 3. Jika role tidak sesuai (misal role 'user' ingin mengakses dashboard khusus 'admin')
    return res.status(403).send("Akses Ditolak: Halaman ini hanya untuk Admin.");
  };
};

module.exports = { authorizeRole };