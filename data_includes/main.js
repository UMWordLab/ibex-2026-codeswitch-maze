// Adapted by Lisa Levinson from:
//  a PCIbex implementation of a simple Lexical Decision task for
// LINGUIST412 @ University of Massachusetts
// Brian Dillon, October 2021
// CC-BY

PennController.ResetPrefix(null); // Shorten command names (keep this)
PennController.DebugOff();

// Resources are hosted as ZIP files on a distant server

Sequence("completioncode", "setup", "instructions", 
            randomize("practice"),
            "post-practice",
            randomize("main.trial") ,
             "send" , "end" );

// generate completion code

newTrial("completioncode",
    newVar("completion")
        .global()
        .set(Math.floor((Math.random() * 10000) + 1))
)
.log( "completioncode" , getVar("completion"))

// Welcome screen and logging user's ID
newTrial("setup",
     // Automatically print all Text elements
    defaultText
        .cssContainer({"margin-bottom":"0em", "margin-left":"2em"})
        .css("font-size", "16px")
        .css("text-align", "left")
        .print()
    ,
    defaultTextInput
        .css("margin","1em")    // Add a 1em margin around this element
        .css("margin-left", "6em")
        .css("text-align", "left")
        .print()
        ,
    defaultDropDown
        .css("margin","1em")    // Add a 1em margin around this element
        .css("margin-left", "6em")
        .print()
        ,
    newText("Hi!")
    ,
    newText("To get started, we'll collect some basic information so that we can assign you credit and compare results across English language background groups.")
    ,
    newText("Enter your uniqname (<b>without the @umich.edu</b>):")
    ,
    // ID input
    newTextInput("inputID", "")
  //     .center()
    ,
    newText("Enter your full name:")
    ,
    // name input
    newTextInput("inputname", "")
  //     .center()
    ,
    newText("We will be using a 'secret code' to share your data so that you can find it but others cannot identify it as yours for all experiments run in this class. You should use the same code for all experiments, so create one and note it down (or add to a password keeper) to be able to find your results and use on other future experiments. If you have already created a code for another experiment, enter that one here. If you haven't created your code yet, please make one that is <b>at least 8 characters long</b>. This should be something relatively unique, but appropriate for sharing with the class on an open website. Data with missing, offensive, or inappropriate codes will not be posted (so you will not be able to see your result):")
    ,
    // ID input
    newTextInput("codeID", "")
    ,
    newText("Was <b>English</b> a primary or dominant language of your environment for most of your first ten years?")
    ,
    // English input
    newDropDown("inputEnglish" , "")
        .add( "yes" , "no" )
    ,
    newText("Was a <b>language other than English</b> a primary or dominant language of your environment for most of your first ten years? (including those bilingual with English)")
    ,
    // NonEnglish input
    newDropDown("inputNonEnglish" , "")
        .add( "yes" , "no" )
    ,
    newButton("Start")
        .center()
        .print()
        // Only validate a click on Start when inputID has been filled
        .wait( getTextInput("inputID").testNot.text("") )
    ,
    // Store the text from inputID into the Var element
    newVar("partID")
        .global()
        .set(getTextInput("inputID") )
    ,
    newVar("partName")
        .global()
        .set(getTextInput("inputname") )
    ,
    newVar("codeID")
        .global()
        .set(getTextInput("codeID") )
    ,
    newVar("English")
        .global()
        .set(getDropDown("inputEnglish") )
    ,
    newVar("NonEnglish")
        .global()
        .set(getDropDown("inputNonEnglish") )
)
//.log("partID", getVar("partID"))
//.log("codeID", getVar("codeID"))
.log("English", getVar("English"))
.log("NonEnglish", getVar("NonEnglish"))

// This is run at the beginning of each trial
Header(
    // Declare a global Var element "ID" in which we will store the participant's ID
    newVar("partID").global()    
)
.log( "partid" , getVar("partID") ) // Add the ID to all trials' results lines
.log( "partname" , getVar("partName") ) // Add the name to all trials' results lines
.log( "codeid" , getVar("codeID") ) // Add the ID to all trials' results lines


newTrial("instructions",

    fullscreen(),
    
    newText(`<p>In this experiment, we want you to decide as quickly as possible while maintaining accuracy whether what you see is a word of English, or not.</p><p>
            If you think it IS a word, press the 'f' button.</p><p>
            If you think it IS NOT a word, press the 'j' button.</p><p>
            Try to respond as accurately and quickly as possible. If you wait more than 6 seconds, you will not be able to respond, and the experiment will move on.</p><p>
            Everyone accidentally answers correctly occasionally. However if your accuracy is below 60% (close to chance, what you might get if you are not paying attention), you will not receive assignment credit for your completion.
            Click the button below when you are ready to begin - first there will be a set of practice trials to warm up. During the practice trials, you will receive feedback on your accuracy and press a key to continue. The main trials will not provide feedback and will advance automatically to the next trial.`)
            .css("font-family", "Helvetica, sans-serif")
            .css("font-size", "16px")
            .print("center at 50%", "middle at 50%")
    ,
    newButton("Begin practice trials")
        .css("font-family", "Helvetica, sans-serif")
        .css("font-size", "16px")
        .center()
        .print("center at 50%", "bottom at 80%")
        .wait()
        .remove()
);

Template( "practice.csv",
    currentrow => 
    newTrial("practice",
 
     newText(`cross`,`+`)
            .css("font-family", "Helvetica, sans-serif")
            .css("font-size", "48px")
            .print("center at 50%", "middle at 50%"),
         newHtml("keyreminders", `
            <html>
            <head>
            <style>
              table {
                width: 100%;
                border-collapse: collapse;
              }
            
              th, td {
                padding: 8px;
              }
            
              th:nth-child(1), td:nth-child(1) {
                width: 20%;
              }
            
              th:nth-child(2), td:nth-child(2) {
                width: 60%;
              }
            
              th:nth-child(3), td:nth-child(3) {
                width: 20%;
              }
            </style>
            </head>
            <body>
              <table>
                <tr>
                  <th>WORD</th>
                  <th> </th>
                  <th>NON-WORD</th>
                </tr>
                <tr>
                  <td>f key</td>
                  <td> </td>
                  <td>j key</td>
                </tr>
              </table>
            </body>
            </html>     `)
            .css("font-family", "Helvetica, sans-serif")
            .css("font-size", "16px")
            .print("center at 50%", "bottom at 90%"),

    newTimer("wait1", 1000)
        .start()
        .wait(),
        
    getText(`cross`).remove(),
    
    newTimer("wait2", 500)
        .start()
        .wait(),
        
    newTimer("deadline", 6000)
        .start(),

    newVar("RT").global().set( v => Date.now() ),

    newText(currentrow.WORD)
      .css("font-family", "Helvetica, sans-serif")
      .css("font-size", "48px")
      .print("center at 50%", "middle at 50%"),

    newKey("cur.response", "F","J")
        .log("first")
        .callback( getTimer("deadline").stop()  )
        .callback( getVar("RT").set( v => Date.now() - v )),

    getTimer("deadline")
        .wait(),  
     // response feedback code   
    getKey("cur.response")
        .test.pressed()
        .success(getKey("cur.response").test.pressed(currentrow.FLEXICAL)
            .success( newText("success", "Correct! Press the spacebar to continue.").center().print())
            .failure(newText("negative feedback", "Incorrect response. Press the spacebar to continue.")
                .log()
                .print()
                .center()
                .cssContainer({"font-size": "160%", "color": "red"})
            )
        )
        .failure(newText("slow", "Response too slow or invalid key pressed. Press the spacebar to continue.")
            .log()
            .print()
            .center()
            .cssContainer({"font-size": "160%", "color": "red"})  
        )//.wait("first")
    ,
    getKey("cur.response").disable()
    ,
    // wait for spacebar press to continue
    newKey("space", " ").wait()
)
  .log( "Word"   , currentrow.WORD)
  .log( "Item"   , currentrow.ITEM)
  .log( "Condition"   , currentrow.COND)
  .log( "Correct"   , currentrow.FLEXICAL)
  .log( "Lexical_Decision"   , "NA")
  .log( "RT"   ,getVar("RT") )
  .log("English", getVar("English"))
  .log("NonEnglish", getVar("NonEnglish"))
);

newTrial("post-practice",

    fullscreen(),
    
    newText(`<p>Those were the practice trials. Now the main part of the experiment will begin. You will not receive feedback on accuracy during the main experiment, and if you wait longer than 6 seconds to respond, the next trial will appear automatically. Make sure to pay attention and aim for speed AND accuracy.</p>`)
            .css("font-family", "Helvetica, sans-serif")
            .css("font-size", "16px")
            .print("center at 50%", "middle at 50%")
    ,
    newButton("Start the experiment")
        .css("font-family", "Helvetica, sans-serif")
        .css("font-size", "16px")
        .center()
        .print("center at 50%", "bottom at 80%")
        .wait()
        .remove()
);

Template( "maze_stimuli.csv",
    currentrow => 
    newTrial("main.trial",
        
        newText(`cross`,`+`)
                .css("font-family", "Helvetica, sans-serif")
                .css("font-size", "48px")
                .print("center at 50%", "middle at 50%"),
    
         newHtml("keyreminders", `
            <html>
            <head>
            <style>
              table {
                width: 100%;
                border-collapse: collapse;
              }
            
              th, td {
                padding: 8px;
              }
            
              th:nth-child(1), td:nth-child(1) {
                width: 20%;
              }
            
              th:nth-child(2), td:nth-child(2) {
                width: 60%;
              }
            
              th:nth-child(3), td:nth-child(3) {
                width: 20%;
              }
            </style>
            </head>
            <body>
              <table>
                <tr>
                  <th>WORD</th>
                  <th> </th>
                  <th>NON-WORD</th>
                </tr>
                <tr>
                  <td>f key</td>
                  <td> </td>
                  <td>j key</td>
                </tr>
              </table>
            </body>
            </html>     `)
                .css("font-family", "Helvetica, sans-serif")
                .css("font-size", "16px")
                .print("center at 50%", "bottom at 90%"),
    
        newTimer("wait3", 1000)
            .start()
            .wait(),
            
        getText(`cross`).remove(),
        
        newTimer("wait4", 500)
            .start()
            .wait(),
            
        newTimer("deadline", 6000)
            .start(),
    
        newVar("RT").global().set( v => Date.now() ),
    
        newText(currentrow.WORD)
          .css("font-family", "Helvetica, sans-serif")
          .css("font-size", "48px")
          .print("center at 50%", "middle at 50%"),
    
        newKey("cur.response", "F","J")
            .log("first")
            .callback( getTimer("deadline").stop()  )
            .callback( getVar("RT").set( v => Date.now() - v )),
    
        getTimer("deadline")
            .wait()  
        
    )
  .log( "Word"   , currentrow.WORD)
  .log( "Item"   , currentrow.ITEM)
  .log( "Condition"   , currentrow.COND)
  .log( "Correct"   , currentrow.FLEXICAL)
  .log( "Lexical_Decision"     , currentrow.LEXICAL_DECISION)
  .log( "RT"   ,getVar("RT") )
  .log("English", getVar("English"))
  .log("NonEnglish", getVar("NonEnglish"))
);

SendResults("send")

newTrial("end",
    exitFullscreen(),
    defaultText
        .cssContainer({"margin-bottom":"0em", "margin-left":"1em"})
        .css("font-size", "16px")
        .css("text-align", "left")
        .print()
    ,
      newText("<p>You have completed the English decision study. You should print or screenshot this confirmation for your records in case of any grading discrepancies, but you should not submit it to Canvas - grading will be based on the saved data.</p>")
          .center()
          .print()
      ,
      newVar("uniqname")
          .set( getVar("partID") ) // Fetch ID first, then insert it into the link
          .set( v => "<p> Your uniqname is "+v+". </p>" )
      ,
      newText("getuniqname")
          .text( getVar("uniqname") ) 
          .center()
          .print()
      ,
      newVar("fullname")
        .set( getVar("partName") ) // Fetch ID first, then insert it into the link
        .set( v => "<p> Your name is "+v+". </p>" )
      ,
      newText()
        .text( getVar("fullname") ) 
        .center()
        .print()
      ,
      newVar("completiontimeset")
//          .set ( v => "<p>Completion time: "+Date()+"</p>")
          .set ("<p>Completion time: "+Date()+"</p>")
      ,
    // base64 encoding of uniqname
      newVar("completiontext")
          .set( getVar(("partID")))  // Fetch uniqname ID first, then insert it into the text
      //  .set( v => "<p>Your completion code is "+v+". </p>" )
          .set( v => "<p>Your completion code is "+btoa(v + "lexdec")+". </p>" ) // add exp label 'lexdec' to the encoding
      ,
    newText("completiontext_text")
        .text( getVar("completiontext") ) 
        .center()
        .print()
    ,
    newText("completiontime_text")
        .text( getVar("completiontimeset"))
        .center()
        .print()
    ,
      newButton("waitforever").wait() // Not printed: wait on this page forever
  ).setOption("countsForProgressBar",false);
  
  code = undefined // make it harder to fetch the code by other means

// var items = [
// this is the actual completion with timestamp
//    ["completion", "Form", {continueMessage: null, html: { include: "completion.html" } } ]

// ];
