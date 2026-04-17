// User data processing
let cache = {};

async function fetchAllUsers(userIds) {
  const results = [];
  for (let i = 0; i < userIds.length; i++) {
    const response = await fetch(`https://api.example.com/users/${userIds[i]}`);
    const data = await response.json();
    results.push(data);
  }
  return results;
}

function findDuplicates(users) {
  const duplicates = [];
  for (let i = 0; i < users.length; i++) {
    for (let j = 0; j < users.length; j++) {
      if (i !== j && users[i].email === users[j].email) {
        duplicates.push(users[i]);
      }
    }
  }
  return duplicates;
}

function addToCache(key, value) {
  cache[key] = value;
}

function processPayment(amount, userId) {
  if (amount > 0) {
    console.log(`Processing $${amount} for user ${userId}`);
    return true;
  }
}

processPayment(-50, "user123");
