//[1]Mode
// -> Default Value (done)
// -> LocalStorage value (done)
// -> Value Change (done)
// -> LocalStorage value Change (done)
// -> Text Change (done)
// -> Accuracy Change ()
// -> Correct Words Change ()

//[2]Time
// -> Default Value (done)
// -> LocalStorage value (done)
// -> Value Change (done)
// ==> remove all (done)
// ==> add default to e (done)
// -> LocalStorage value Change (done)
// -> Timer Change (done)


//[3]Timer
// -> run timer Change or input focus
// -> affect to Session complete
// -> border



//[4]Text
// -> affect to userText
// -> affect to Correct Words
// -> affect to Accuracy


// [5]UserText 
// => will write untill time end or press Enter key
// => check txt userText 

// -> affect to Correct Words
// -> affect to Accuracy
// -> 
// 

// [6]Restart
// -> scoreSession => hidden ()
// -> timer reload  (done)
// -> border => reload  (done)
// -> input value = Empty (done)
// -> scoreSession data (done)
// -> txtTest change (done)





// [7]Session Correct Words & WPM & Accuracy











// Start Levels
let level = {
    "easy": [
        "The old wooden cabin stood quietly at the edge of the forest, surrounded by tall pine trees that swayed gently in the breeze. Every summer, the family would visit for a few weeks, spending their days fishing by the lake and their evenings gathered around a warm fire. The children loved exploring the woods nearby, always finding new paths and small streams they had never noticed before. As the sun went down, the sky would turn orange and pink, painting a beautiful picture above the quiet hills.",
        "On Saturday mornings, the small town market came alive with color and sound. Vendors set up their stalls early, selling fresh vegetables, homemade bread, and sweet fruit picked that same morning. People walked slowly between the stalls, greeting neighbors and sampling different foods along the way. Children ran between the crowds while their parents chatted with old friends. By noon, the market square was full of laughter, and the smell of fresh coffee filled the air.",
        "Every winter, the small village became covered in a thick blanket of snow that sparkled under the pale morning light. Children would rush outside as soon as they woke up, eager to build snowmen and start snowball fights with their friends. Smoke rose gently from the chimneys of every house as families warmed themselves by the fire. In the evenings, the streets were quiet, lit only by the soft glow of streetlights reflecting off the snow.",
        "The little bakery on the corner of the street had been open for over thirty years, run by the same kind old woman who greeted every customer with a smile. Each morning, the smell of fresh bread and cinnamon rolls filled the entire street, drawing people in from blocks away. Regular customers often stopped just to chat, even if they were not planning to buy anything. The bakery had become more than a shop, it was a small piece of the neighborhood's heart."
    ],

    "medium": [
        "The rapid growth of remote work over the past several years has fundamentally changed how companies approach collaboration and productivity. Many organizations initially struggled to adapt their communication tools and management styles to accommodate distributed teams working across different time zones. Over time, businesses discovered that flexibility often led to higher employee satisfaction, though it also introduced new challenges around maintaining company culture and ensuring accountability without direct supervision.",
        "Climate scientists have spent decades collecting data from ice cores, ocean temperatures, and atmospheric samples in order to understand long term patterns in global weather systems. This research has revealed troubling trends, including rising average temperatures and increasingly unpredictable seasonal patterns. Governments and organizations around the world continue to debate the most effective strategies for reducing emissions while balancing economic growth and energy demands.",
        "The history of the printing press represents one of the most significant turning points in human communication, allowing information to spread faster and more widely than ever before. Prior to its invention, books were painstakingly copied by hand, making literacy a privilege reserved mostly for the wealthy and religious institutions. Once printed material became affordable and accessible, literacy rates increased dramatically across Europe, fueling movements in science, religion, and political thought.",
        "Modern software development relies heavily on collaborative version control systems that allow multiple developers to work on the same codebase simultaneously without overwriting each other's changes. These systems track every modification, allowing teams to review history, resolve conflicts, and roll back to previous states if something goes wrong. Understanding how to use these tools effectively has become an essential skill for anyone entering the technology industry."
    ],

    "hard": [
        "Quantum computing represents a fundamental departure from classical computational paradigms, leveraging phenomena such as superposition and entanglement to process information in ways that traditional binary systems cannot replicate. While classical bits exist in a definite state of either zero or one, quantum bits, or qubits, can exist in a probabilistic combination of both states simultaneously until measured. This property theoretically allows quantum computers to solve certain classes of problems, such as factoring large integers or simulating molecular interactions, exponentially faster than even the most powerful classical supercomputers currently in existence.",
        "The epistemological debate surrounding the reliability of empirical observation versus rationalist deduction has persisted throughout the history of Western philosophy, with figures such as Descartes and Hume representing opposing ends of this intellectual spectrum. Descartes argued that certainty could only be achieved through systematic doubt and pure reason, famously concluding that the very act of thinking proved one's existence. Hume, conversely, contended that all knowledge ultimately derives from sensory experience, and that even causality itself is merely a habitual inference rather than a demonstrable logical necessity.",
        "The intricate regulatory mechanisms governing gene expression involve a complex interplay of transcription factors, epigenetic modifications, and non coding RNA molecules that collectively determine which genes are activated or silenced within a given cell type. Aberrations in these regulatory pathways have been implicated in a wide range of pathological conditions, including oncogenesis, where uncontrolled cellular proliferation often results from mutations affecting tumor suppressor genes or oncogenes. Understanding these mechanisms at a molecular level remains one of the most promising frontiers in the development of targeted therapeutic interventions.",
        "Macroeconomic policy decisions, particularly those concerning monetary supply and interest rate adjustments, exert far reaching consequences that ripple through interconnected global financial systems in ways that are often difficult to predict with precision. Central banks must carefully calibrate their interventions, balancing the competing objectives of controlling inflation, maintaining employment levels, and fostering sustainable economic growth. Historical precedent suggests that overly aggressive tightening can precipitate recessions, while excessive accommodation risks fueling asset bubbles and long term structural imbalances within the broader economy."
    ]
};
// End Levels








// Start mode & time Section
let modeBtn = document.querySelectorAll(".mode button");
let timeBtn = document.querySelectorAll(".time button");

let timerBorder  = document.querySelector(".timer .border")
let timerCounter = document.querySelector(".timeleft .counter")
let timerSeconds = document.querySelector(".timeleft .seconds")
let flagTimer = true;
let counter; // to clearTimer
let matchTxt=0;// to contain num of Match string 
// End mode & time Section









// Start userInput Section
let txtTest =document.querySelector(".txtTest");
let input  = document.querySelector(".userTxt") ;

// End userInput Section









// Start Restart Section
let typing = document.querySelector(".typing")
let resBtn = document.querySelector(".restart");
// End Restart Section








// Start Score Section
let scoreSession = document.querySelector(".score-session");
let scoreNum     = document.querySelector(".score-number");
let scoretxt     = document.querySelector(".score-word")   

let wpmNum = document.querySelector(".wpm-number");

let accuracyNum  = document.querySelector(".accuracy-number");
let accuracytxt  = document.querySelector(".accuracy-word")   

// End Score Section




// Start WPM info
let wpmInfo =document.querySelector(".wpm-info");
let ShowWpmInfo =document.querySelector(".wmp-toggle");
// End WPM info







// Don't Repeat Your Self => DRY
// ==========================================================

if(!window.localStorage.getItem("lvls") && !window.localStorage.getItem("timer")){
    defaultMode ();
    defaultTimer ();
}
else if (!window.localStorage.getItem("lvls")) {defaultMode ();}
else if (!window.localStorage.getItem("timer")) {defaultTimer ();}
else if (window.localStorage.getItem("lvls") && window.localStorage.getItem("timer")){
    let lv=window.localStorage.getItem("lvls");
    let te=window.localStorage.getItem("timer");
    createTxt (lv);
    createTimer (te);
    modeBtn.forEach((e)=>{if(e.dataset.mode== lv){changeDefaultMode(e);}});
    timeBtn.forEach((e)=>{if(e.dataset.timer ==te){changeDefaultTime(e);}});
}
// ==========================================================






// ================================
// Input
input.addEventListener("input",function(){
    if(flagTimer){
        stopWatchCounter();
        flagTimer=false;
    }

    checkInput(input.value.split(" "));
    typing.innerHTML = "Typing...";
})


// ================================
// To Stop When User Finish
input.addEventListener("keydown",function(e){
    if(e.key  === "Enter" ){
        e.preventDefault();
        input.disabled = true;
        clearInterval(counter); // Stop the timer
        correctWords ();
        typing.innerHTML = "End";
    }
});
// 


function checkInput(val){
    let wordCase = window.localStorage.getItem("lvls");
    let txt = txtTest.innerHTML.split(" ");
    let c = 0;
    for (let i = 0; i < txt.length; i++) {

        if(txt[i] === val[i]){c++;}
    }
    matchTxt = c;
}
// ================================












// Set Default Mode For Empty Storge
// ================================
function defaultMode (){
    modeBtn.forEach((e)=>{
        if(e.classList.contains("default")){
            let it= e.dataset.mode;
            createTxt (it);
            setLevelStorage (it);
        };
    });
}
function defaultTimer (){
    timeBtn.forEach((t)=>{
        if(t.classList.contains("default")){
            let it = t.dataset.timer;
            createTimer (it);
            setTimerStorage (it);
        }
    });
}
// ===================================












// Change Default Mode/Time
// ===================================
function changeDefaultMode(e){
    modeBtn.forEach((b)=>{b.classList.remove("default")});
    e.classList.add("default");
};
function changeDefaultTime(e){
    timeBtn.forEach((b)=>{b.classList.remove("default")});
    e.classList.add("default");
};
// ===================================
















// Change Mode/Time
// ===================================
function modeChange(){
    modeBtn.forEach((e) => {
        e.addEventListener("click",function(){
            let it = this.dataset.mode;
            createTxt (it);
            setLevelStorage (it);
            changeDefaultMode(e);
            resetTime();
            input.value='';
        });
    });
};



function timerChange(){
    timeBtn.forEach((e) => {
        e.addEventListener("click",function(){
            let it =this.dataset.timer;
            changeDefaultTime(e);
            setTimerStorage (it);
            resetTime();
            input.value = '';
        });
    });
}
modeChange();
timerChange();
// ===================================












// Create Text and Timer
// ===================================
function createTxt (it){
    txtTest.innerHTML= level[it][Math.floor(Math.random() * level[it].length)];
    input.setAttribute("maxlength", txtTest.innerHTML.length);
};
function createTimer (it){
    timerCounter.innerHTML= it;
};
// ===================================









// Local Storage 
// ================================
function setLevelStorage (it){ window.localStorage.setItem("lvls",it)}
function setTimerStorage (it){ window.localStorage.setItem("timer",it)}
// ================================














// Start Timer Counter 
// ================================
function stopWatchCounter(){
    counter = setInterval(function(){
        if(+timerCounter.innerHTML > 0 ){
            timerCounter.innerHTML--;
            borderCounter ();
        }
        else {
            input.disabled = true;
            clearInterval(counter);
            correctWords ();
            typing.innerHTML = "End";
        }
    },1000);
}
function borderCounter (){

    let totalTime = window.localStorage.getItem("timer");
    let timeLeft = Number(timerCounter.innerHTML);

    let percent  = (timeLeft / totalTime) * 100;
    let color = percent >= 25 ? "var(--gold)" : "red";

    timerBorder.style.background = `conic-gradient(${color} ${percent}% ,var(--card)0)`;
    /*  paints colors around  div as a circle */
}
// ================================











//Start Typing  & Restart 
// ================================
resBtn.addEventListener("click",function(){
    resetTime();
    input.value='';

    let x = window.localStorage.getItem("lvls");
    createTxt (x);
});
function resetTime(){
    clearInterval(counter);
    timerCounter.innerHTML=window.localStorage.getItem("timer");
    typing.innerHTML = "Start Typing...";
    scoreSession.classList.add("timefinish");
    wpmInfo.classList.add("timefinish");
    
    input.disabled=false;
    flagTimer=true;
    matchTxt = 0;
    timerBorder.style.background = `conic-gradient(var(--gold) 100% ,var(--card)0)`;
}



// ================================
//End Typing  & Restart 
























// Start send Number of Correct Words & count WPM & Accuracy 
// ================================
function correctWords (){
    scoreNum.innerHTML=matchTxt || 0;

    let tot =  window.localStorage.getItem("timer")- Number(timerCounter.innerHTML)
    let wpm = Math.round( matchTxt  / (tot / 60));
    wpmNum.innerHTML = wpm ||0;



    let typedWord = input.value.trim().length ? input.value.trim().split(" ").length : 0;

    let acc =typedWord ? Math.round((matchTxt /typedWord )*100) :0;
    accuracyNum.innerHTML = `${acc}%`;
    scoreSession.classList.remove("timefinish");
}



ShowWpmInfo.addEventListener("click",function(){
    wpmInfo.classList.toggle("timefinish");
});


// End send Number of Correct Words  & count WPM & Accuracy
// ================================






















