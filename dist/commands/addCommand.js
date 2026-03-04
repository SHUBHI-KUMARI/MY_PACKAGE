"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class AddCommand {
    constructor(program) {
        this.program = program;
    }
    register() {
        this.program
            .command("add <n1> <n2>")
            .description("Add two numbers")
            .action((n1, n2) => {
            console.log(this.add(Number(n1), Number(n2)));
        });
    }
    add(n1, n2) {
        return n1 + n2;
    }
}
module.exports = AddCommand;
