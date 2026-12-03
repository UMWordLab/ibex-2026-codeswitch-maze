PennController.ResetPrefix(null); // makes commmand names simpler

// all variables being used
var items = [
    ["setcounter", "__SetCounter__", { }],
    ["sendresults", "__SendResults__", { }],
    ["sep", "MazeSeparator", { normalMessage: "Correct! Press any key to continue", errorMessage: "Incorrect! Press any key to continue." }],
    ["consent", "Form", { html: { include: "consent.html" } }],
    ["demo", "Form", { html: { include: "demo.html" }, validators: { age: function (s) { if (s.match(/^\d+$/)) return true; else return "Bad value for \u2018age\u2019";} } }],
    ["intro", "Form", { html: { include: "intro.html" } }],
    ["startpractice", Message, {consentRequired: false, html: ["div", ["p", "First you can do six practice sentences. Some of the sentences are completely in English and some of them will include a word switched into Spanish. This is called Code-Switching, which is the act of changing languages during speech or written communication."]]}],

    // practice items
    [["practice", 101], "Maze", {s:"The husband of the beautiful woman bought her roses and candy for her birthday.", a:"x-x-x arrived bad sum conducted shift breast eat basal net wedge am may maritime."}],
    [["practice", 102], "Maze", {s:"The paciente who the doctor treated became better after only a few treatments.", a:"x-x-x protect non sun assume liberal letter choose frame star lot art whatsoever."}],
    [["practice", 103], "Maze", {s:"Maya played with the blocks and the balls, but she soon got bored with them.", a:"x-x-x myself hear nor refers am nor loses, thy thy boys low creed risk dear."}],
    [["practice", 104], "Maze", {s:"The therapist set up a meeting with the upset woman and her esposo yesterday.", a:"x-x-x literally sea try sum matters male sky grows thick joy sum density obtaining."}],
    [["practice", 105], "Maze", {s:"The reporter had dinner yesterday with the baseball player who Kevin admired.", a:"x-x-x avoiding non stream molecules sand sum limiting ethnic sky Swear declare."}],
    [["practice", 107], "Maze", {s:"The mother of the prisoner sent him packages that contained galletas and novels.", a:"x-x-x killed dry may mentions acid why resorted tube dependent forbids sin sooner."}],
    
    // message that experiment is beginning
    ["starter", Message, {consentRequired: false, html: ["div", ["p", "Time to start the main portion of the experiment!"]]}],
    ["completion", "Form", {continueMessage: null, html: { include: "completion.html" } } ]
];
