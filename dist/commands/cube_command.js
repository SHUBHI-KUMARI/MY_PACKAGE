"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class CubeCommand {
    constructor(program) {
        this.program = program;
    }
    register() {
        this.program
            .command("cube <n>")
            .description("Get cube of a number")
            .action((n) => {
            console.log(this.cube(Number(n)));
        });
    }
    cube(n) {
        return n * n * n;
    }
}
module.exports = CubeCommand;
