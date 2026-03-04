"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const { execSync } = require("child_process");
class Init_TS {
    constructor(program) {
        this.program = program;
    }
    register() {
        this.program
            .command("init-ts <foldername>")
            .action((foldername) => this.initTs(foldername));
    }
    initTs(foldername) {
        this.run(`mkdir ${foldername}`);
        this.run(`cd ${foldername} && npm init -y`);
        this.run(`cd ${foldername} && npm install typescript -D nodemon @types/node `);
        this.run(`cd ${foldername} && npx tsc --init`);
        this.run(`cd ${foldername} && touch index.ts`);
    }
    run(command) {
        execSync(command, { stdio: "inherit" }); // jo bhi step follow karna hai usko run karne ke liye,console mein aajaata ye command use karenge
    }
}
module.exports = Init_TS;
