class UppercaseCommand {
    program;

    constructor(program) {
        this.program = program;
    }

    register() {
        this.program
            .command("uppercase <text>")
            .description("Convert text to uppercase")
            .action((text: string) => {
                console.log(this.toUppercase(text));
            });
    }

    toUppercase(text: string) {
        return text.toUpperCase();
    }
}

module.exports = UppercaseCommand;
