// 1. Add Two Numbers
function add() {
  let a = Number(a1.value);
  let b = Number(b1.value);
  if (isNaN(a) || isNaN(b)) { o1.innerText = "Enter valid numbers"; return; }
  o1.innerText = "Sum: " + (a + b);
}

// 2. Find Maximum
function findMax() {
  let arr = maxArr.value.split(",").map(Number);
  o2.innerText = "Max: " + Math.max(...arr);
}

// 3. Even or Odd
function evenOdd() {
  let n = Number(eo.value);
  o3.innerText = n % 2 === 0 ? "Even" : "Odd";
}

// 4. Factorial
function factorial() {
  let n = Number(fact.value);
  let f = 1;
  for (let i=1; i<=n; i++) f *= i;
  o4.innerText = "Factorial: " + f;
}

// 5. Linear Search
function linearSearch() {
  let arr = lsArr.value.split(",").map(Number);
  let key = Number(lsKey.value);
  let pos = arr.indexOf(key);
  o5.innerText = pos >= 0 ? "Found at position " + pos : "Not found";
}

// 6. Bubble Sort
function bubbleSort() {
  let arr = bsArr.value.split(",").map(Number);
  for(let i=0;i<arr.length;i++){
    for(let j=0;j<arr.length-i-1;j++){
      if(arr[j]>arr[j+1]){
        [arr[j],arr[j+1]]=[arr[j+1],arr[j]];
      }
    }
  }
  o6.innerText = "Sorted: " + arr.join(", ");
}

// 7. Reverse String
function reverseString() {
  o7.innerText = rs.value.split("").reverse().join("");
}

// 8. Palindrome
function palindrome() {
  let str = palin.value.replace(/\s+/g, '').toLowerCase();
  let rev = str.split("").reverse().join("");
  o8.innerText = str === rev ? "Palindrome" : "Not palindrome";
}

// 9. Average
function average() {
  let arr = avgArr.value.split(",").map(Number);
  let sum = arr.reduce((a,b)=>a+b,0);
  o9.innerText = "Average: " + (sum/arr.length);
}

// 10. Fibonacci
function fibonacci() {
  let n = Number(fibN.value);
  let res = [];
  let a=0,b=1;
  for(let i=0;i<n;i++){
    res.push(a);
    [a,b] = [b,a+b];
  }
  o10.innerText = res.join(", ");
}
