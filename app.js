function login(user) {
 if (user.type === "student") {
  return "Student Panel";
 }
 else if (user.type === "admin") {
  return "Admin Panel";
 }
 return "Invalid User";
}

module.exports = login;
