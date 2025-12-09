/**
 * @param {number[]} arr
 * @param {number} k
 * @return {number}
 */
var findKthPositive = function (arr, k) {
    if (arr.length === 0) return k;

    for (let i = 0; i < arr.length; i++) {
        const element = arr[i];
        const missingCount = element - (i + 1);
        if (missingCount >= k) {
            return i + k;
        }
    }
    const last = arr[arr.length - 1];
    const missingTillLast = last - arr.length;
    return last + (k - missingTillLast);
};

console.log(findKthPositive([1, 2, 3, 4], 6));