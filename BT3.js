function demSoNguyenAm(n, arr) {
    if (n < 0) {
        console.log("Số lượng phần tử không hợp lệ");
        return;
    }

    if (n === 0) {
        console.log("Mảng không có phần tử");
        return;
    }

    let count = 0;

    for (let i = 0; i < n; i++) {
        if (arr[i] < 0 && Number.isInteger(arr[i])) {
            count++;
        }
    }

    console.log(count);
}

// Test
demSoNguyenAm(5, [1, -2, 5, -1, -9]);     // 3
demSoNguyenAm(3, [-1.1, 2.2, -2]);       // 1
demSoNguyenAm(0, []);                    // Mảng không có phần tử
demSoNguyenAm(-2, []);                   // Số lượng phần tử không hợp lệ
