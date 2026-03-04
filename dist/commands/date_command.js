"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class DateCommand {
    constructor(program) {
        this.program = program;
    }
    register() {
        this.program
            .command("date-now")
            .description("Show current local date and time")
            .action(() => {
            console.log(this.getDateNow());
        });
    }
    getDateNow() {
        return new Date().toLocaleString();
    }
}
module.exports = DateCommand;
