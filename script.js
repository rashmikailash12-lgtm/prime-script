let a = [1, 2, 3, 4, 5, 6, 7];

for (let i = 0; i < a.length; i++) {
    let n = a[i];

    if (n < 2) {
        continue;
    }

    let flag = 1;

    for (let k = 2; k <= n - 1; k++) {
        if (n % k == 0) {
            flag = 0;
            break;
        }
    }

    if (flag == 1) {
        console.log("" + n);
    }
}