#!/usr/bin/env node
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const cli_engine = require("./CLI_Enogine/cli_engine");
const Greet_command = require("./commands/greet_command");
const AddCommand = require("./commands/addCommand");
const SubtractCommand = require("./commands/subtract_command");
const MultiplyCommand = require("./commands/multiply_command");
const DivideCommand = require("./commands/divide_command");
const PowerCommand = require("./commands/power_command");
const SquareCommand = require("./commands/square_command");
const CubeCommand = require("./commands/cube_command");
const FactorialCommand = require("./commands/factorial_command");
const FibonacciCommand = require("./commands/fibonacci_command");
const ReverseCommand = require("./commands/reverse_command");
const PalindromeCommand = require("./commands/palindrome_command");
const UppercaseCommand = require("./commands/uppercase_command");
const LowercaseCommand = require("./commands/lowercase_command");
const WordCountCommand = require("./commands/wordcount_command");
const DateCommand = require("./commands/date_command");
const JokeCommand = require("./commands/joke_command");
const InitTsCommand = require("./commands/init_ts");
const engine = new cli_engine();
engine.registerCommands([
    Greet_command,
    AddCommand,
    SubtractCommand,
    MultiplyCommand,
    DivideCommand,
    PowerCommand,
    SquareCommand,
    CubeCommand,
    FactorialCommand,
    FibonacciCommand,
    ReverseCommand,
    PalindromeCommand,
    UppercaseCommand,
    LowercaseCommand,
    WordCountCommand,
    DateCommand,
    JokeCommand,
    InitTsCommand
]);
engine.run();
