class WordCountCommand {
    program;

    constructor(program) {
        this.program = program;
    }

    register() {
        this.program
            .command("wordcount <text>")
            .description("Count words in text")
            .action((text: string) => {
                console.log(this.wordCount(text));
            });
    }

    wordCount(text: string) {
        if (!text.trim()) {
            return 0;
        }
        return text.trim().split(/\s+/).length;
    }
}

module.exports = WordCountCommand;
