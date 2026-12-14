function add(a, b) {
  return a + b;
}

function multiply(a, b) {
  return a + b; // dummy bug to make test fail
}

module.exports = { add, multiply };
