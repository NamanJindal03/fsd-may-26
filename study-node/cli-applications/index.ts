// console.log(process.argv); //
// /* 
//     2 custom argumetns 
//     const string1 = 'platform staging website-name english'
//     const arr1 = string1.split(' ');
//     const process.argv = ['', '', ...arr1];

// */

// // console.log(process.argv.length);
// // console.log(process.version);
// // console.log(process.platform);
// // console.log(process.cwd());
// // console.log(process.env);



// //the first 2 variables are automatically injected by the node 

// const var1 = [
//   '/Users/namanjindal/.nvm/versions/node/v24.13.1/bin/node',
//   '/Users/namanjindal/Documents/pw/fsd-may-26/study-node/cli-applications/index.ts',
//   'website-name',
//   'english',
// ]

// const userDefinedArguments = var1.slice(2);

// ///
// const websiteIndex = userDefinedArguments.indexOf('website-name'); //why this approach?????
// const websiteName = userDefinedArguments[websiteIndex + 1];
// console.log(websiteName)


// // websiteName = userDefinedArguemnts[1] - wrong (correct only in 1 situation)
// // platform  = userDefinedArguemnts[3] - wrong (correct only in 1 situation)

// //



// console.log(process.argv)

// const currentArg = process.argv;

// const userDefinedArguments = currentArg.slice(2);

// const websiteIndex = userDefinedArguments.indexOf('website-name'); //why this approach?????
// const websiteName = userDefinedArguments[websiteIndex + 1];
// const platformIndex = userDefinedArguments.indexOf('platform'); //why this approach?????
// const platformName = userDefinedArguments[platformIndex + 1];
// console.log(websiteName)
// console.log(platformName)

//calculator -> 
//sum ko handle 

// npx tsx index.ts add 10 20 subtract 80 20
// 30 60

// const userInput = process.argv;
// const userArguments = userInput.slice(2);

// const addIndex = userArguments.indexOf('add') 
// const subIndex = userArguments.indexOf('sub') 
// if(addIndex !== -1 ){
//     const var1: number= parseInt(userArguments[addIndex + 1]);
//     const var2: number = parseInt(userArguments[addIndex + 2]);
//     if(!Number.isFinite(var1) || !Number.isFinite(var2)){
//         console.error('wrong command, number is not finite')
//         process.exit(1); //process.exit 0 exit 1 exit -> 0 exiteed with success; 1 exited with error
//     }
//     let sum = var1 + var2;
//     console.log(sum);
// }

// if(subIndex !== -1){
//     const subIndex = userArguments.indexOf('sub');
//     const var1: number = parseInt(userArguments[subIndex + 1]);
//     const var2: number = parseInt(userArguments[subIndex + 2]);
//     let dif = var1 - var2;
//     console.log(dif);
// }


//normal coding application-> production applciaiton => website -> 
// above things are sufficient 


//cli application -> 
// 1. above is very tedious -> 
// 2. currently we are not handling real time inputs 

//start -> bich user question -> answer -> next question 
//real interactive applciation -> 

//tedious -> 



///readline -> method -> node 

// import readline from "node:readline";

// const rl = readline.createInterface({
//     input: process.stdin,
//     output: process.stdout
// })


// //method present -> user wait -> and process active -> repsond back
// // rl.question("what is your name: ", (answer) => {
// //     console.log(`Hello ${answer}`)

// //     rl.close()
// // })

// rl.question("what is your name: ", (answer) => {
//     console.log(`Hello ${answer}`)
//     setTimeout(() => {
//         rl.question("what is your age: ", (answer2) => {
//             console.log(`Ohh wow! ${answer2}`)

//             rl.close()

//         })
//     }, 500)
// })
//callback enter enter enter -< 

//deal ??? tarikaa??? promises

// import Readline from "node:readline/promises";
// const rl = Readline.createInterface({
//     input: process.stdin,
//     output: process.stdout
// })

// async function main(){
//     const name = await rl.question("what is your name");

//     console.log('Nice to meet you', name)

//     const age = await rl.question("and your age is?")

//     console.log('Wow! you do not look', age)

//     rl.close()
// }
// main();


// import { Command } from "commander";

// const program = new Command();

// program
//     .name('greetings')
//     .description("this is a handler to do all type of greetings")
//     .version('1.0.0')

// program
//     .command("greet <name>")
//     // .description("Greet a person who is loggin in to the system")
//     .action((name: string) => {
//         console.log(`Hello ${name}`)
//     })

// program
//     .command("add <num1> <num2>")
//     .description("add 2 numbers")
//     .action((num1: string) => {
//         const num1Integer = parseInt(num1);
//         // const num2Integer = parseInt(num2);
//         console.log(num1Integer );
//     })

// program.parse(process.argv)

import chalk from "chalk";
console.log(chalk.green("Operation is a success"));
console.log(chalk.red("entered into a terrible error"))

console.log(chalk.bold("this is going to be a bold thing"))
console.log(chalk.italic("this is going to be a bold thing"))

console.log(chalk.yellow.italic("this is going to be a bold thing"))
console.log(chalk.bgRgb(100,100,100).red.italic("this is going to be a bold thing"))

