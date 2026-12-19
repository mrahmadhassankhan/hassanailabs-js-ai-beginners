# Bonus exercise 4: a password checker

Write `password.js`. Run it like `node password.js MySecret42`. Print `strong` if the password is at least
10 characters long AND contains a digit, `ok` if it is at least 8 characters long, and `weak` otherwise.
Hint: check for a digit with `/[0-9]/.test(password)` (regular expressions come in the intermediate course),
or check each digit with `includes`.
A solution is in `bonus-solution.js`.
