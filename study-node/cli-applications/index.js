import { Command } from "commander";

const program = new Command();


program
    .command("greet <name>")
    .description("Greet a person who is loggin in to the system")
    .action((name) => {
        console.log(`Hello ${name}`)
    })

program.parse(process.argv)