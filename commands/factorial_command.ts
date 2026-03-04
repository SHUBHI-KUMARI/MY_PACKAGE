class FactorialCommand {
    program;

    constructor(program) {
        this.program = program;
    }

    register() {
        this.program
            .command("factorial <n>")
            .description("Get factorial of a non-negative integer")
            .action((n: string) => {
                console.log(this.factorial(Number(n)));
            });
    }

    factorial(n: number) {
        if (!Number.isInteger(n) || n < 0) {
            return "Please provide a non-negative integer";
        }

        let result = 1;
        for (let i = 2; i <= n; i++) {
            result *= i;
        }
        return result;
    }
}

module.exports = FactorialCommand;
