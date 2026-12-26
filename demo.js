

// const map1 = new Map();

// const key1 = {
//     'name': 'naman'
// }

// //api -> log study 

// map1.set(key1, 2); 
// map1.set('naman', 5)

// ///above that is a api call
// // console.log(map1)

// console.log(map1.get(key1))

// console.log(map1.keys())
// const extractedKey1= map1.keys().next().value;
// console.log(extractedKey1);

// // console.log(typeof map1.keys())

// // for(keys in map1){
// //     console.log(keys)
// // }

// console.log([...map1.keys()][0])




// async function random(){
//     console.log('I am doing something')
// }
// random();

// //duplciate the code in terms of a promise -> promises???


// function random2(){
//     return new Promise((resolve,reject) => {
//          console.log('I am doing something')
//          resolve();
//     })
// }
// random2();

// let shouldRun = true;
// setTimeout(() => {
//   shouldRun = false;
// }, 1000);
// while (shouldRun) {
//   console.log("Running");
// }
//it will keep on printing Running -> //blocking code -> and setTimeout will never get a 
//chance to get executed 


//maybe we have done before
// function x(){
    
//   for (var i = 1; i <= 10; i++){
//     //i = 11
//     setTimeout(function (){
//         console.log(i); //i?? 11 * 10
//     }, i * 1000);
//   }
//   console.log("Learn") // 11 11 11 * 10
// }
// x();

let a =10; 
function outer(){ 
  function inner(){
    console.log(a);
  }
  return inner;
}

var close = outer(); 
close();