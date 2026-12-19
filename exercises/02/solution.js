// Exercise 2: a message card. Replace every ____ and run: node check.js
const firstName = "Sara";      // TODO 1: your first name
const topic = "AI chatbots";   // TODO 2: something you want to learn

let level = "beginner";
level = level.toUpperCase();   // TODO 3: a method that turns it into BEGINNER

// TODO 4: a template literal that gives: Hi Sara! Topic: AI. Level: BEGINNER.
const card = `Hi ${firstName}! Topic: ${topic}. Level: ${level}.`;
console.log(card);
console.log(card.length);      // TODO 5: how many characters card has
