# Explaination

## Story

The quicksort algorythm was developed 1959 by a British computer scientist Tony Hoare, published 1961.
Its slightly faster than merge and heapsort, because it is more performant and the process is more efficient.

## Why does it work so well?

The logic is very simple. You start with an array of random ordered numbers. 
Instead of comparing all numbers with each other, you first pick a pivot. 
A pivot is a randomly picked number in the array. For example, it can be the first
or the last one. The idea behind the pivot is easy, you can now compare every 
number in the array with the pivot, that mean you have now a Point of Comparison.

For example: 

[3, 2, 5, 4, 1]

Now we can decide which pivot we want to pick. Will pick the last number as the pivot.
In our case its number 1. Now we compare every single number except the pivot itself with the pivot.

This means: 

- 3 > 1 -> true
- 2 > 1 -> true
- 5 > 1 -> true

## Program Flowchart

```mermaid
flowchart TD
    A([Start: quicksort array]) --> B{Is the array length<br/>less than or equal to 1?}

    B -- Yes --> C[Return the array]
    C --> Z([End])

    B -- No --> D[Create empty left<br/>and right arrays]
    D --> E[Select the last element<br/>as the pivot]
    E --> F[i = 0]

    F --> G{i smaller array.length - 1?}
    G -- Yes --> H[value = array i]
    H --> I{Is value smaller<br/>than the pivot?}

    I -- Yes --> J[Add value to left]
    I -- No --> K[Add value to right]

    J --> L[Increase i by 1]
    K --> L
    L --> G

    G -- No --> M[Sort left using Quicksort]
    M --> N[Sort right using Quicksort]
    N --> O[Combine sorted left, pivot,<br/>and sorted right]
    O --> P[Return the result]
    P --> Z
```

## Meaning of the Symbols

| Symbol | Meaning |
|---|---|
| Rounded rectangle | Start or end |
| Rectangle | Process or instruction |
| Diamond | Decision or condition |
| Arrow | Direction of the program flow |

## Example

Input:

```text
[1, 3, 2, 1, 5, 6, 7]
```

During the first call, the final number, `7`, is selected as the pivot. All the remaining numbers are smaller than `7`, so they are added to `left`. The algorithm then calls itself again for both `left` and `right`.

Output:

```text
[1, 1, 2, 3, 5, 6, 7]
```
# quicksort
