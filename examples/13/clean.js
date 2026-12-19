const CHILD_AGE = 12;

function ticketPrice(age, isStudent) {
  if (age < 0) return null;
  if (age < CHILD_AGE) return 0;
  if (isStudent) return 5;
  return 10;
}

console.log(ticketPrice(8), ticketPrice(20, true), ticketPrice(40), ticketPrice(-1));
