"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class WordCountCommand {
    constructor(program) {
        this.program = program;
    }
    register() {
        this.program
            .command("wordcount <text>")
            .description("Count words in text")
            .action((text) => {
            console.log(this.wordCount(text));
        });
    }
    wordCount(text) {
        if (!text.trim()) {
            return 0;
        }
        return text.trim().split(/\s+/).length;
    }
}
module.exports = WordCountCommand;
