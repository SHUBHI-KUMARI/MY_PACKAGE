class ReverseCommand {
    program;

    constructor(program) {
        this.program = program;
    }

    register() {
        this.program
            .command("reverse <text>")
            .description("Reverse a string")
            .action((text: string) => {
                console.log(this.reverse(text));
            });
    }

    reverse(text: string) {
        return text.split("").reverse().join("");
    }
}

module.exports = ReverseCommand;
