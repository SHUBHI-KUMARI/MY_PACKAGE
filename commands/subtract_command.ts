class SubtractCommand {
    program;

    constructor(program) {
        this.program = program;
    }

    register() {
        this.program
            .command("subtract <n1> <n2>")
            .description("Subtract second number from first")
            .action((n1: string, n2: string) => {
                console.log(this.subtract(Number(n1), Number(n2)));
            });
    }

    subtract(n1: number, n2: number) {
        return n1 - n2;
    }
}

module.exports = SubtractCommand;
