class SquareCommand {
    program;

    constructor(program) {
        this.program = program;
    }

    register() {
        this.program
            .command("square <n>")
            .description("Get square of a number")
            .action((n: string) => {
                console.log(this.square(Number(n)));
            });
    }

    square(n: number) {
        return n * n;
    }
}

module.exports = SquareCommand;
