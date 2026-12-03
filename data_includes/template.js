PennController.ResetPrefix(null); // makes commmand names simpler

// javascript function for custom trials 
mazeTrial = label => row => newTrial(label + "_" + row.item + "_" +row.condition,
        newController("Maze", {s: row.sentence, a: row.alternative, redo: true, time:1000, emess: "Incorrect.", rmess: "Please try again."})
        .print()
        .log()
        .wait()
        )
        .log("counter", __counter_value_from_server__)
        .log("item", row.item)       
        .log("condition", row.condition)
        .log("group", row.group)

// experimental stimuli and listed fillers
Template("maze_stimuli.csv", mazeTrial("stimuli"))
