class BubbleSort {
  sort(a: number[]) {
    for (let i = 0; i < a.length; i++) {
      for (let j = i + 1; j < a.length; j++) {
        if (a[i] < a[j]) {
          a[j] = a[i];
        }
      }
    }
  }
}

const a = [12, 4, 52, 90, 13, 53, 66];
const bubbleSort = new BubbleSort();
bubbleSort.sort(a);
