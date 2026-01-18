function hienThiKyTuSo(n, arr) {
    if (n === 0) {
        console.log("Không có ký tự số");
        return;
    }

    let result = [];

    for (let i = 0; i < n; i++) {
        if (arr[i] >= '0' && arr[i] <= '9') {
            result.push(arr[i]);
        }
    }

    if (result.length === 0) {
        console.log("Không có ký tự số");
    } else {
        console.log(result.join(" "));
    }
}

// Test
hienThiKyTuSo(4, ['c', '2', 'd', '3']); // 2 3
hienThiKyTuSo(0, []);                  // Không có ký tự số
