class PalindromeCommand {
    program;

    constructor(program) {
        this.program = program;
    }

    register() {
        this.program
            .command("palindrome <text>")
            .description("Check whether text is palindrome")
            .action((text: string) => {
                console.log(this.isPalindrome(text) ? "Yes" : "No");
            });
    }

    isPalindrome(text: string) {
        const normalized = text.toLowerCase().replace(/[^a-z0-9]/g, "");
        return normalized === normalized.split("").reverse().join("");
    }
}

module.exports = PalindromeCommand;
