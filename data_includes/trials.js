PennController.ResetPrefix(null); // makes commmand names simpler

// trial to collect participant ID

// Welcome screen and logging user's ID
newTrial("IDentry",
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
)
.log("partID", getVar("partID"))
.log("partName", getVar("partName"))

// header to log ID on every trial
// run at the beginning of each trial
Header(
    newVar("partID").global() 
)
.log("partid", getVar("partID")); // log ID for each trial

//bilingual scale
newTrial("bilingualscale",
    newHtml("scale_html", "bilingualscale.html")
        .center()
        .log()
        .checkboxWarning("You must agree before continuing.")
        .radioWarning("You need to select an option.")
        .inputWarning("This field is required.")
        .print()
    ,
    newButton("continue", "Continue")
        .css("font-size","medium")
        .center()
        .print()
        .wait(    
            getHtml("scale_html").test.complete()
            .failure( getHtml("scale_html").warn())
            ,
            newTimer("waitDemo", 500)
                .start()
                .wait()
            )
)

newTrial("end",
    exitFullscreen(),
    defaultText
        .cssContainer({"margin-bottom":"0em", "margin-left":"1em"})
        .css("font-size", "16px")
        .css("text-align", "left")
        .print()
    ,
      newText("<p>You have completed the bilingual maze study. You should print or screenshot this confirmation for your records in case of any grading discrepancies, but you should not submit it to Canvas - grading will be based on the saved data.</p>")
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
      ,      ,    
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
