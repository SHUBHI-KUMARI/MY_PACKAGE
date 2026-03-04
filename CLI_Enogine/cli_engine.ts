// pehle library chahiye commander

const {Command} = require("commander")

class CLI_Engine {
    program;

    constructor(){
        this.program = new Command();
    }
    registerCommands(commands){ // commands basically list hai
        commands.forEach((commandClass) => {
            const commandInstance = new commandClass(this.program); // sabka instance bnayenge
            commandInstance.register(); // register method call karenge
        }
    )

}

run(){
    this.program.parse();
}
}

module.exports = CLI_Engine;