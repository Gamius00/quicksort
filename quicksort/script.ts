/* The quicksort algorythm */

/* This can be replaced by some input files */
const input = [1, 3, 2, 1, 5, 6, 7]

/* Quicksort Function */
const quicksort = (array: number[]): number[] => {
  /* Checks if the given array is smaller or one, if yes return it. */
  if (array.length <= 1) { return array }

  /* The left part of the given array (the part with smaller numbers)*/
  const left: number[] = []
  /* The right part of the given array (the part with bigger numbers)*/
  const right: number[] = []

  /* The pivot of the array, this is a number which is picked for oriantation for other numbers. */
  const pivot = array[array.length - 1]

  /* Loop for every number in the given array */
  for (let i = 0; i < array.length - 1; i++) {
    const value = array[i]

    /* Checks if number is indexed number is smaller than pivot.
    If true, push on the left side to the smaller numbers */
    if (value < pivot) {
      left.push(value)
    }

    /* If the number is not smaller it have to be equal or bigger, than push to the right (bigger) array */
    else {
      right.push(value)
    }
  }

  console.log("Test:", array, left, right)

  /* This is the key of quicksort. The function is recursive, that mean it calls itself.
  You can find more information in the README. */
  return [...quicksort(left) ,pivot, ...quicksort(right)]
}

console.log(quicksort(input))

export {}
