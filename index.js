
let a = 5, b = 3, c = 2, d = 4, e = 1;
let m = 6, n = 2, p = 3, q = 1;
let x = 2, y = 3;

// 1. r = a + b - c * d
let t1 = c * d;
let t2 = a + b;
let r = t2 - t1;
console.log("1) r =", r);

// 2. x = (m * n) / (p + q) - r
t1 = m * n;
t2 = p + q;
t3 = t1 / t2;
x = t3 - r;
console.log("2) x =", x);

// 3. total = (a + b + c) * (d - e)
t1 = a + b;
t2 = t1 + c;
t3 = d - e;
let total = t2 * t3;
console.log("3) total =", total);

// 4. val = a * (b + c / d) - e
t1 = c / d;
t2 = b + t1;
t3 = a * t2;
let val = t3 - e;
console.log("4) val =", val);

// 5. z = (x + y) * (a - b) / (c + d)
t1 = x + y;
t2 = a - b;
t3 = t1 * t2;
t4 = c + d;
let z = t3 / t4;
console.log("5) z =", z);
