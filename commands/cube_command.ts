class CubeCommand {
    program;

    constructor(program) {
        this.program = program;
    }

    register() {
        this.program
            .command("cube <n>")
            .description("Get cube of a number")
            .action((n: string) => {
                console.log(this.cube(Number(n)));
            });
    }

    cube(n: number) {
        return n * n * n;
    }
}

module.exports = CubeCommand;
