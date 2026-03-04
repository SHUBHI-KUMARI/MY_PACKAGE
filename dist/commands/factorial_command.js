"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class FactorialCommand {
    constructor(program) {
        this.program = program;
    }
    register() {
        this.program
            .command("factorial <n>")
            .description("Get factorial of a non-negative integer")
            .action((n) => {
            console.log(this.factorial(Number(n)));
        });
    }
    factorial(n) {
        if (!Number.isInteger(n) || n < 0) {
            return "Please provide a non-negative integer";
        }
        let result = 1;
        for (let i = 2; i <= n; i++) {
            result *= i;
        }
        return result;
    }
}
module.exports = FactorialCommand;
