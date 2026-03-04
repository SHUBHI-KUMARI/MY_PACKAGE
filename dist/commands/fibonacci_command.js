"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class FibonacciCommand {
    constructor(program) {
        this.program = program;
    }
    register() {
        this.program
            .command("fibonacci <count>")
            .description("Print fibonacci sequence up to count")
            .action((count) => {
            const sequence = this.fibonacci(Number(count));
            console.log(Array.isArray(sequence) ? sequence.join(" ") : sequence);
        });
    }
    fibonacci(count) {
        if (!Number.isInteger(count) || count <= 0) {
            return "Please provide a positive integer";
        }
        const result = [];
        let a = 0;
        let b = 1;
        for (let i = 0; i < count; i++) {
            result.push(a);
            const next = a + b;
            a = b;
            b = next;
        }
        return result;
    }
}
module.exports = FibonacciCommand;
