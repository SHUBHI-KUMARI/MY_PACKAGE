"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class SquareCommand {
    constructor(program) {
        this.program = program;
    }
    register() {
        this.program
            .command("square <n>")
            .description("Get square of a number")
            .action((n) => {
            console.log(this.square(Number(n)));
        });
    }
    square(n) {
        return n * n;
    }
}
module.exports = SquareCommand;
