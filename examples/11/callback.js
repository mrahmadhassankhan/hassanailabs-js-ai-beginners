function cook(dish, done) {
  console.log("Cooking", dish);
  setTimeout(() => done(`${dish} is ready`), 500);
}

cook("rice", (message) => {
  console.log(message);
  cook("curry", (message2) => {
    console.log(message2);
  });
});
