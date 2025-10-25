
 arr = [10, 5, 8, 20, 2];

 arr.sort((a,b)=> a - b )

 let secondLargest = arr[1]
 let secondSmallest = arr[arr.length - 2]

 console.log("Second Largest :", secondLargest)
 console.log("Second Smallest:", secondSmallest)