const msg = { role: "user", text: "Hi there", likes: 0 };
console.log(msg.role, msg["text"]);
const field = "likes";
msg[field] = 5;
msg.time = "10:30";
delete msg.likes;
console.log(msg);
console.log("text" in msg, "likes" in msg, Object.hasOwn(msg, "time"));
