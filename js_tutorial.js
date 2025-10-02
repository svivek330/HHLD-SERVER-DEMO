//// Primitive Types/Value Types: string, number, boolean, undefined
//// Refrence Types : Objects, Arrays, Symbol, Functions
//// Array and Functions are of type object only

//// Execution Context
// 1.) Memory Phase - variable environment
// 2.) Code Phase - thread of execution

//// Hoisting : Accesssing variables and function before defining them
// Temporal Dead Zone : Time between Memory Phase and code phase before their definition
//// Declaring variable ways: const, let, var(you can use variables before definition)
//// const and let are block scoped
//// var is function scoped

//// Lexical Scope : variable used inside a function 
// will be first searched inside function and then outside

// Functions = First class functions
// Hihger order functions : Takes functions as argument or 
///  return functions. 
/// Function + Lexical Scope = Closure   ( a declared outside)

let a;
function outer()
{
    a =100;
    function inner()
    {
        console.log(a);
    }

    return inner;
}

let returnedFuncVar = outer();
a=20;
console.log(returnedFuncVar);
returnedFuncVar();


///Promises: An Elegant way to handle async operations
/// 3 States : Pending, fulfilled, Rejected

function getData()
{
    return new Promise((resolve, reject) =>
    {
        setTimeout(()=>{resolve('data fetched');},
    5000);
    });
}

async function fetchData() {
    try{
        const result = await getData();
        console.log(result);
       } catch(error)
       {
        console.error(error);
       }
}

fetchData();

//// Common Higher Order Functions : 1.) Map 2.) Filter 3.) Reduce
const nums = [1,2,3,4,5];
console.log(nums);
const doubleNums = nums.map((num) => 2*num);
console.log(doubleNums);

const evens = nums.filter((num)=>num%2==0);
console.log(evens);

const sum = nums.reduce((acc, num)=> acc + num,0);
console.log(sum);