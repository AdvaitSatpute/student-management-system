const login = (user) => {
 switch(user.role) {
  case "student":
   return "Student Area";
  case "admin":
   return "Admin Area";
  default:
   return "Access Denied";
 }
};

module.exports = login;
