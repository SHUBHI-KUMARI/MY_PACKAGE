class PowerCommand {
    program;

    constructor(program) {
        this.program = program;
    }

    register() {
        this.program
            .command("power <base> <exponent>")
            .description("Raise base to exponent")
            .action((base: string, exponent: string) => {
                console.log(this.power(Number(base), Number(exponent)));
            });
    }

    power(base: number, exponent: number) {
        return Math.pow(base, exponent);
    }
}

module.exports = PowerCommand;
