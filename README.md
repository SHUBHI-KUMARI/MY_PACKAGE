# SESDWorkshop CLI

A custom Node.js + TypeScript command-line tool built with `commander` and an OOP command architecture.

## Features

- OOP-style command classes in the `commands/` folder
- Centralized registration through `CLI_Enogine/cli_engine.ts`
- 18 ready-to-use CLI commands (math, string utilities, joke API, project init)

## Project Structure

```text
SESDWorkshop/
├── cli.ts
├── CLI_Enogine/
│   └── cli_engine.ts
├── commands/
│   ├── greet_command.ts
│   ├── addCommand.ts
│   ├── subtract_command.ts
│   ├── multiply_command.ts
│   ├── divide_command.ts
│   ├── power_command.ts
│   ├── square_command.ts
│   ├── cube_command.ts
│   ├── factorial_command.ts
│   ├── fibonacci_command.ts
│   ├── reverse_command.ts
│   ├── palindrome_command.ts
│   ├── uppercase_command.ts
│   ├── lowercase_command.ts
│   ├── wordcount_command.ts
│   ├── date_command.ts
│   ├── joke_command.ts
│   └── init_ts.ts
└── package.json
```

## Installation

```bash
npm install
```

## Build

```bash
npx tsc
```

## Run CLI

From project root:

```bash
node dist/cli.js --help
```

## Command List

- `greet <name>` → Prints a greeting
- `add <n1> <n2>` → Adds two numbers
- `subtract <n1> <n2>` → Subtracts second number from first
- `multiply <n1> <n2>` → Multiplies two numbers
- `divide <n1> <n2>` → Divides first by second
- `power <base> <exponent>` → Calculates exponent
- `square <n>` → Square of a number
- `cube <n>` → Cube of a number
- `factorial <n>` → Factorial of non-negative integer
- `fibonacci <count>` → Fibonacci sequence of given length
- `reverse <text>` → Reverses text
- `palindrome <text>` → Checks palindrome
- `uppercase <text>` → Converts text to uppercase
- `lowercase <text>` → Converts text to lowercase
- `wordcount <text>` → Counts words in text
- `date-now` → Shows local date and time
- `joke` → Fetches a random joke from API
- `init-ts <foldername>` → Creates a new TypeScript starter folder

## Examples

```bash
node dist/cli.js greet Shubhi
node dist/cli.js add 10 5
node dist/cli.js factorial 6
node dist/cli.js reverse hello
node dist/cli.js joke
node dist/cli.js init-ts my-ts-app
```

## OOP Command Pattern

Each command in `commands/` follows this pattern:

- constructor accepts the `program`
- `register()` defines command name/options/action
- helper methods contain business logic

This keeps command logic modular and easy to extend.
