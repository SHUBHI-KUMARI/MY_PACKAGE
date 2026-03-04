"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class SubtractCommand {
    constructor(program) {
        this.program = program;
    }
    register() {
        this.program
            .command("subtract <n1> <n2>")
            .description("Subtract second number from first")
            .action((n1, n2) => {
            console.log(this.subtract(Number(n1), Number(n2)));
        });
    }
    subtract(n1, n2) {
        return n1 - n2;
    }
}
module.exports = SubtractCommand;
