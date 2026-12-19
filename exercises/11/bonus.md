# Bonus exercise 11: a countdown and three requests

1. Write `countdown.js`: print 3, 2, 1 one second apart with `setInterval`, then print "Go!" and stop the interval
   with `clearInterval`.
2. In the same file, start the practice server from `examples/11/server.js` in a second terminal, then fetch
   `/quote` three times **one after another** with `await` in a `for` loop, and time it with `console.time`.

Intermediate lesson 7 shows how to send the three requests at the same time with `Promise.all`.
A solution is in `bonus-solution.js`.
