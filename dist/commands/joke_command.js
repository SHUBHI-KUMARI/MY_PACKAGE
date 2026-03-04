"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const axios = require("axios");
class JokeCommand {
    constructor(program) {
        this.program = program;
    }
    register() {
        this.program
            .command("joke")
            .description("Get a random joke")
            .action(async () => {
            await this.showJoke();
        });
    }
    async showJoke() {
        try {
            const response = await axios.get("https://official-joke-api.appspot.com/random_joke");
            const joke = response.data;
            console.log(`${joke.setup} ${joke.punchline}`);
        }
        catch (error) {
            console.log("Could not fetch joke right now.");
        }
    }
}
module.exports = JokeCommand;
