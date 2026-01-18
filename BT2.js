function timSoLonNhat(arr) {
    if (arr.length === 0) {
        console.log("Không có số lớn nhất");
        return;
    }

    let max = arr[0];
    let index = 0;

    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i];
            index = i;
        }
    }

    console.log("Số lớn nhất:", max);
    console.log("Vị trí:", index);
}

// Test
timSoLonNhat([1,2,3,4,5,6]);
timSoLonNhat([]);
