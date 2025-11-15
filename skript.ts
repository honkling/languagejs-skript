import type { HLJSApi, Language, LanguageFn, Mode } from "highlight.js";

var skript = function (
    keywords: ((string | string[] | Record<string, string | RegExp | string[]>) & (string | string[] | Record<string, string | string[]>)) = {
        keyword: [
            "set", "add", "subtract", "remove", "give", "take", "to", "from", "player",
            "send", "message", "victim", "attacker", "play", "the", "true", "false"
        ],
        control: [
            "function", "loop", "while", "if", "else"
        ]
    }
): LanguageFn {
    return (hljs): Language => {
        const EVENTS: Mode = {
            scope: "event",
            match: /on [\w ]+:(?=\s*\n)/
        }

        const STRINGS: Mode = {
            scope: "string",
            begin: "\"",
            end: "\"",
            illegal: "\\n",
            contains: [{
                begin: "\"\""
            }]
        }

        const VARIABLES: Mode = {
            scope: "variable",
            begin: "{",
            end: "}"
        }

        return {
            name: "Skript",
            case_insensitive: true,
            isCompiled: false,
            keywords,
            contains: [
                EVENTS,
                STRINGS,
                VARIABLES,
                hljs.NUMBER_MODE,
                hljs.COMMENT("#", "\\n")
            ]
        }
    }
}