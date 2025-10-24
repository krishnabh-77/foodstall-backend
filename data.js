const fs = require("fs");
const { randomUUID } = require("crypto");

// Sample Data
const cities = ["Dehradun", "Roorkee"];
const areas = {
  Dehradun: ["Rajpur Road", "Garhi Cantt", "Clock Tower", "Prem Nagar", "ISBT"],
  Roorkee: ["Civil Lines", "Solanipuram", "Purvawali", "Ram Nagar", "Transport Nagar"]
};
const foodItems = ["momos", "chaat", "kulfi", "pani puri", "samosa", "tandoori momo", "spring roll", "noodles", "dosa", "kathi roll"];
const names = ["Ankit", "Deepak", "Sakshi", "Rahul", "Neha", "Mohit", "Simran", "Karan", "Priya", "Rohit"];
const surnames = ["Sharma", "Verma", "Khan", "Rawat", "Patel"];

function randomDate() {
  const date = new Date();
  date.setDate(date.getDate() - Math.floor(Math.random() * 10));
  return date.toISOString();
}

function randomFromArray(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function generateObjectId() {
  return randomUUID().replace(/-/g, "").slice(0, 24);
}

// Generate Users
const users = [];
for (let i = 0; i < 10; i++) {
  users.push({
    _id: generateObjectId(),
    name: `${randomFromArray(names)} ${randomFromArray(surnames)}`,
    user_type: i < 5 ? "newcomer" : "local",
    city: randomFromArray(cities)
  });
}

// Generate Food Stalls
const stalls = [];
for (let i = 0; i < 50; i++) {
  const city = randomFromArray(cities);
  const area = randomFromArray(areas[city]);
  const selectedFoods = Array.from({ length: Math.ceil(Math.random() * 2 + 1) }, () => randomFromArray(foodItems));
  stalls.push({
    _id: generateObjectId(),
    name: `${randomFromArray(names)} ${randomFromArray(["Stall", "Corner", "Point", "Foods"])}`,
    location: {
      city,
      area,
      latitude: +(29.8 + Math.random() * 0.6).toFixed(6),
      longitude: +(77.8 + Math.random() * 0.3).toFixed(6)
    },
    food_type: [...new Set(selectedFoods)],
    description: `Famous for ${selectedFoods.join(", ")} in ${area}, ${city}.`,
    recommended_by: [],
    created_at: randomDate()
  });
}

// Generate Queries & Answers
const queries = [];
const answers = [];

const newcomers = users.filter(u => u.user_type === "newcomer");
const locals = users.filter(u => u.user_type === "local");

for (let i = 0; i < 20; i++) {
  const newcomer = randomFromArray(newcomers);
  const food = randomFromArray(foodItems);

  const queryId = generateObjectId();

  const query = {
    _id: queryId,
    user_id: newcomer._id,
    question_text: `Where can I find best ${food} in ${newcomer.city}?`,
    location: newcomer.city,
    timestamp: randomDate()
  };
  queries.push(query);

  const local = randomFromArray(locals);
  const recommendedStall = stalls.find(s => s.location.city === newcomer.city) || randomFromArray(stalls);

  const answer = {
    _id: generateObjectId(),
    query_id: queryId,
    user_id: local._id,
    answer_text: `Try ${recommendedStall.name} at ${recommendedStall.location.area} — best ${food} in town!`,
    timestamp: randomDate()
  };
  answers.push(answer);
}

// Save to JSON files
fs.writeFileSync("users.json", JSON.stringify(users, null, 2));
fs.writeFileSync("local_stalls.json", JSON.stringify(stalls, null, 2));
fs.writeFileSync("queries.json", JSON.stringify(queries, null, 2));
fs.writeFileSync("answers.json", JSON.stringify(answers, null, 2));

console.log("✅ Data generated and saved as JSON files!");
