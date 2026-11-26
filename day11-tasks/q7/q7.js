// EXTRA: write deepEqual(a, b) for plain objects and arrays without libraries.

function deepEqual(a, b) {
  if (a === b) {
    return true;
  }

  if (a === null || b === null) {
    return false;
  }

  if (typeof a !== typeof b) {
    return false;
  }

  if (typeof a !== "object") {
    return false;
  }

  if (Array.isArray(a) !== Array.isArray(b)) {
    return false;
  }

  const keysA = Object.keys(a);
  const keysB = Object.keys(b);

  if (keysA.length !== keysB.length) {
    return false;
  }

  for (const key of keysA) {
    if (!Object.hasOwn(b, key)) {
      return false;
    }

    if (!deepEqual(a[key], b[key])) {
      return false;
    }
  }
  return true;
}

console.log(deepEqual({name: "Asha"}, {name: "Asha"}));
console.log(deepEqual([1, 2], [1, 2]));
console.log(deepEqual({user: {age: 21}}, {user: {age: 21}}));
console.log(deepEqual({name: "Asha"}, {name: "Ravi"}));
console.log(deepEqual([1, 2], [1, 3]));
console.log(deepEqual({a: 1}, {a: 1, b: 2}));
