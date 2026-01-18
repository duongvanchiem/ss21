function demPhanTuLaSo(n, arr) {
    if (n < 0) {
        console.log("Số lượng phần tử không được âm");
        return;
    }

    if (n === 0) {
        console.log("Mảng không có phần tử");
        return;
    }

    let count = 0;

    for (let i = 0; i < n; i++) {
        if (!isNaN(Number(arr[i]))) {
            count++;
        }
    }

    if (count === 0) {
        console.log("Không có phần tử nào là số");
    } else {
        console.log(count);
    }
}

// Test
demPhanTuLaSo(5, ['a', '-2', 'd', '5', 'e']); // 3
demPhanTuLaSo(3, ['a', 'c', 'd']);           // Không có phần tử nào là số
demPhanTuLaSo(0, []);                        // Mảng không có phần tử
demPhanTuLaSo(-1, []);                       // Số lượng phần tử không được âm
