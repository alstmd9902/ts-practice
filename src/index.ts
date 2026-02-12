//console.log("hello TypeScript");

// 1. string
let myString: string = "Hello TypeScript";
console.log("string:", myString);

// 2. number
let myNumber: number = 10;
console.log("Number:", myNumber);

// 3. boolean
let myBoolean: boolean = true;
console.log("Boolean:", myBoolean);

// 4. null
let myNull: null = null;
console.log("Null:", myNull);

// 5. any
let myAny: any = "initial value";
console.log("Any:", myAny);

// 6. myAny 값 변경 (number)
myAny = 123;
console.log("changed to number:", myAny);

// 7. myAny 값 변경 (boolean)
myAny = false;
console.log("changed to boolean:", myAny);
