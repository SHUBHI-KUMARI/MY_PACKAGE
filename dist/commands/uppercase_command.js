"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class UppercaseCommand {
    constructor(program) {
        this.program = program;
    }
    register() {
        this.program
            .command("uppercase <text>")
            .description("Convert text to uppercase")
            .action((text) => {
            console.log(this.toUppercase(text));
        });
    }
    toUppercase(text) {
        return text.toUpperCase();
    }
}
module.exports = UppercaseCommand;
