/**
 * Validates user login credentials.
 *
 * @param {string} username - The provided username.
 * @param {string} password - The provided password.
 * @returns {boolean} True if credentials are valid, false otherwise.
 */

const users = [
  { username: "admin", role: "admin" },
  { username: "user", role: "user" }
];

const loginUser = (username, password) => {
  return username === "admin" && password === "12345678";
};

const getRoleByUsername = (username) => {
  const found = users.find(u => u.username === username);
  return found ? found.role : "user"; // default ke 'user' jika tidak ketemu
};

// EXPORT FUNGSI LAMA DAN FUNGSI BARU
module.exports = { 
  loginUser,
  getRoleByUsername 
};