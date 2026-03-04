"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class ReverseCommand {
    constructor(program) {
        this.program = program;
    }
    register() {
        this.program
            .command("reverse <text>")
            .description("Reverse a string")
            .action((text) => {
            console.log(this.reverse(text));
        });
    }
    reverse(text) {
        return text.split("").reverse().join("");
    }
}
module.exports = ReverseCommand;
