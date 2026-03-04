class MultiplyCommand {
    program;

    constructor(program) {
        this.program = program;
    }

    register() {
        this.program
            .command("multiply <n1> <n2>")
            .description("Multiply two numbers")
            .action((n1: string, n2: string) => {
                console.log(this.multiply(Number(n1), Number(n2)));
            });
    }

    multiply(n1: number, n2: number) {
        return n1 * n2;
    }
}

module.exports = MultiplyCommand;
