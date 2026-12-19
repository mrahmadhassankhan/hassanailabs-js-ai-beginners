async function getQuote(url) {
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`Request failed: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.log("Could not get a quote:", error.message);
    return null;
  }
}

console.log(await getQuote("http://localhost:3011/quote"));
console.log(await getQuote("http://localhost:3011/wrong"));
console.log(await getQuote("http://localhost:4999/quote"));
