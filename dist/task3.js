"use strict";
function memoize(fn) {
    let cache = {};
    return function (...args) {
        let key = JSON.stringify(args);
        if (Object.hasOwn(cache, key)) {
            return cache[key];
        }
        else {
            cache[key] = fn(...args);
            return cache[key];
        }
    };
}
const slowAdd = (a, b) => {
    return a + b;
};
const memoAdd = memoize(slowAdd);
console.log(memoAdd(1, 2)); // возвращает 3
console.log(memoAdd(1, 2)); // из кэша, возвращает 3
