let count = 0;
let n=10
for (let i= 1; i <= n; i++) {
    if (i % 4 === 0 && i % 16 !== 0) {
        count++;
    }
}console.log(count);