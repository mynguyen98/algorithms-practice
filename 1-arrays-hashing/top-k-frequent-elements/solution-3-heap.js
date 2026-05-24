/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
export function topKFrequent(nums, k) {
  const freq = new Map();
  for (const num of nums) freq.set(num, (freq.get(num) ?? 0) + 1);

  const heap = [...freq.entries()];

  const siftDown = (start, end) => {
    let root = start;
    while (true) {
      const left = root * 2 + 1;
      const right = root * 2 + 2;
      let smallest = root;
      if (left <= end && heap[left][1] < heap[smallest][1]) smallest = left;
      if (right <= end && heap[right][1] < heap[smallest][1]) smallest = right;
      if (smallest === root) break;
      [heap[root], heap[smallest]] = [heap[smallest], heap[root]];
      root = smallest;
    }
  };

  // min-heap of size k
  const end = heap.length - 1;
  for (let i = Math.floor(end / 2); i >= 0; i--) siftDown(i, end);

  for (let i = heap.length - 1; i >= k; i--) {
    [heap[0], heap[i]] = [heap[i], heap[0]];
    siftDown(0, i - 1);
  }

  return heap.slice(0, k).map(([num]) => num);
}
