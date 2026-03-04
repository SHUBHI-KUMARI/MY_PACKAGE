"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class MultiplyCommand {
    constructor(program) {
        this.program = program;
    }
    register() {
        this.program
            .command("multiply <n1> <n2>")
            .description("Multiply two numbers")
            .action((n1, n2) => {
            console.log(this.multiply(Number(n1), Number(n2)));
        });
    }
    multiply(n1, n2) {
        return n1 * n2;
    }
}
module.exports = MultiplyCommand;
