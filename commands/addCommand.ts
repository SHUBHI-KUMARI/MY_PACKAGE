class AddCommand {
    program

    constructor(program) {
        this.program = program;
    }

    register() {
        this.program
            .command("add <n1> <n2>")
            .description("Add two numbers")
            .action((n1: string, n2: string) => {
                console.log(this.add(Number(n1), Number(n2)));
            });
    }

    add(n1: number, n2: number) {
        return n1 + n2;
    }
}

module.exports = AddCommand;
