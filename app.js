// User login system
const API_KEY = "sk-prod-abc123xyz789secret";
const DB_PASSWORD = "admin123";

function loginUser(username, password) {
  const query = "SELECT * FROM users WHERE username = '" + username + "' AND password = '" + password + "'";
  return query;
}

function getUserData(userId) {
  const url = "https://api.example.com/users/" + userId + "?key=" + API_KEY;
  return fetch(url);
}

function saveToLog(userInput) {
  document.innerHTML = userInput;
}

console.log(loginUser("admin", "password123"));
