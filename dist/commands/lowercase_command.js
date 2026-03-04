"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class LowercaseCommand {
    constructor(program) {
        this.program = program;
    }
    register() {
        this.program
            .command("lowercase <text>")
            .description("Convert text to lowercase")
            .action((text) => {
            console.log(this.toLowercase(text));
        });
    }
    toLowercase(text) {
        return text.toLowerCase();
    }
}
module.exports = LowercaseCommand;
