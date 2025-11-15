"use strict";
var skript = function(keywords = {
  keyword: [
    "set",
    "add",
    "subtract",
    "remove",
    "give",
    "take",
    "to",
    "from",
    "player",
    "send",
    "message",
    "victim",
    "attacker",
    "play",
    "the",
    "true",
    "false"
  ],
  control: [
    "function",
    "loop",
    "while",
    "if",
    "else"
  ]
}) {
  return (hljs) => {
    const EVENTS = {
      scope: "event",
      match: /on [\w ]+:(?=\s*\n)/
    };
    const STRINGS = {
      scope: "string",
      begin: '"',
      end: '"',
      illegal: "\\n",
      contains: [{
        begin: '""'
      }]
    };
    const VARIABLES = {
      scope: "variable",
      begin: "{",
      end: "}"
    };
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
    };
  };
};
