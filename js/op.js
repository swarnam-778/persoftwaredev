let x = 10;
let a=x % 3
console.log(a)

let s = "my" + "string";
console.log(s); // mystring
console.log(1 + '2'); // '12'
console.log('1' + 2); // '12'

console.log( 6 - '2' ); // 4, converts '2' to a number
console.log( '6' / '2' ); // 3, converts both operands to numbers
console.log('3' + 2 - 1); //31

let apples = "5";
let grapes = "3";
//binary plus concatenates
console.log(apples+grapes)

//to sum convert to numbers
console.log(+apples + +grapes)
// the longer variant, but also valid
//alert( Number(apples) + Number(grapes) ); // 5

let b = 0;
let counter = 1;
b = ++counter; // (*)

console.log(b); // 2
let cnt = 3;
cnt++;
console.log(cnt); // 2

let countr = 0;
countr++;
console.log( countr );
++countr;

console.log( countr ); // 2, the lines above did the same

//If you would like to increase a value and immediately use the result of the operator,
 //you need the prefix form:
 let cnt1 = 0 ;
 ++cnt1;
 console.log("cnt1  " + +cnt1);

 //you need the prefix form:
 let cntpostfix = 0 ;
  console.log("cntpostfix  " + cntpostfix++);
 console.log("cntpostfix newvalue " + cntpostfix);

 let counter3 = 1;
console.log(2 * ++counter3); //4 Statement A

let counter4 = 1;
console.log(2 * counter4++); //2 Statement B
