function memoize<T extends (...args: any[]) => any>(fn: T): T {
  let cache: { [key: string]: ReturnType<T> } = {};

  return function (...args: Parameters<T>): ReturnType<T> {
    let key = JSON.stringify(args);

    if (Object.hasOwn(cache, key)) {
      return cache[key];
    } else {
      cache[key] = fn(...args);
      return cache[key];
    }
  } as T;
}

const slowAdd = (a: number, b: number): number => {
  return a + b;
};

const memoAdd = memoize(slowAdd);
console.log(memoAdd(1, 2)); // возвращает 3
console.log(memoAdd(1, 2)); // из кэша, возвращает 3

