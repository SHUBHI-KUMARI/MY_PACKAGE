class LowercaseCommand {
    program;

    constructor(program) {
        this.program = program;
    }

    register() {
        this.program
            .command("lowercase <text>")
            .description("Convert text to lowercase")
            .action((text: string) => {
                console.log(this.toLowercase(text));
            });
    }

    toLowercase(text: string) {
        return text.toLowerCase();
    }
}

module.exports = LowercaseCommand;
