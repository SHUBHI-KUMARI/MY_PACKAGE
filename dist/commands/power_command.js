"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class PowerCommand {
    constructor(program) {
        this.program = program;
    }
    register() {
        this.program
            .command("power <base> <exponent>")
            .description("Raise base to exponent")
            .action((base, exponent) => {
            console.log(this.power(Number(base), Number(exponent)));
        });
    }
    power(base, exponent) {
        return Math.pow(base, exponent);
    }
}
module.exports = PowerCommand;
