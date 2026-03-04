"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class DivideCommand {
    constructor(program) {
        this.program = program;
    }
    register() {
        this.program
            .command("divide <n1> <n2>")
            .description("Divide first number by second")
            .action((n1, n2) => {
            const result = this.divide(Number(n1), Number(n2));
            console.log(result);
        });
    }
    divide(n1, n2) {
        if (n2 === 0) {
            return "Cannot divide by zero";
        }
        return n1 / n2;
    }
}
module.exports = DivideCommand;
