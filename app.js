function login(user) {
 if (user.role === "student") {
  return "Student Dashboard";
 }
 else if (user.role === "admin") {
  return "Admin Dashboard";
 }
 return "Unauthorized";
}

module.exports = login;
