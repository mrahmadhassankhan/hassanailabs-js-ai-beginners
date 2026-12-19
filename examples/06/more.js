const name = "Sara";
const key = "favourite";
const user = {
  name,
  address: { city: "Lima", zip: "15001" },
  [key + "Colour"]: "green",
  greet() {
    return `Hi, I am ${this.name}`;
  },
  get initial() {
    return this.name[0];
  },
};
console.log(user.address.city, user.favouriteColour, user.greet(), user.initial);
