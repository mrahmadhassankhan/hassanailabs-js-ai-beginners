function ticketPrice(age, student) {
  let price;
  if (age >= 0) {
    if (age < 12) {
      price = 0;
    } else {
      if (student) {
        price = 5;
      } else {
        price = 10;
      }
    }
  } else {
    price = null;
  }
  return price;
}
console.log(ticketPrice(8), ticketPrice(20, true), ticketPrice(40), ticketPrice(-1));
