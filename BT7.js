function timSoChanLonNhat(n, arr) {
    if (n < 0) {
        console.log("Số lượng phần tử không được nhỏ hơn 0");
        return;
    }

    if (n === 0) {
        console.log("Mảng không có phần tử nào");
        return;
    }

    let maxEven = null;

    for (let i = 0; i < n; i++) {
        if (arr[i] % 2 === 0) {
            if (maxEven === null || arr[i] > maxEven) {
                maxEven = arr[i];
            }
        }
    }

    if (maxEven === null) {
        console.log("Không có số chẵn trong mảng");
    } else {
        console.log(maxEven);
    }
}

// Test
timSoChanLonNhat(6, [2, 4, 6, 1, 8, 9]); // 8
timSoChanLonNhat(0, []);                // Mảng không có phần tử nào
timSoChanLonNhat(-1, []);               // Số lượng phần tử không được nhỏ hơn 0
