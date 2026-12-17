const generatebutton=document.querySelector("#generate-btn");
const challengeDisplay=document.querySelector("#challenge-display");
const completeButton=document.querySelector("#complete-btn");
const practiceList=document.querySelector("#practice-list");
const completedCount=document.querySelector("#completed-count");
const totalCount=document.querySelector("#total-count");
const clearHistoryButton=document.querySelector("#clear-history-btn");
const historyEmpty=document.querySelector("#history-empty");
const timerDisplay=document.querySelector("#timer-display");
const startTimerButton=document.querySelector("#start-timer");
const pauseTimerButton=document.querySelector("#pause-timer");
const resetTimerButton=document.querySelector("#reset-timer");
const bpmDisplay=document.querySelector("#bpm-display");
const decreaseBpmButton=document.querySelector("#decrease-bpm");
const increaseBpmButton=document.querySelector("#increase-bpm");
const startMetronomeButton=document.querySelector("#start-metronome");
const stopMetronomeButton=document.querySelector("#stop-metronome");
let bpm =80;
bpmDisplay.textContent=`${bpm}BPM`;
let seconds =0;
let timerInterval=null;
let currentExercise= null;
console.log(generatebutton);
console.log(challengeDisplay);

const exercise=[

{
  name: "Single-Stroke Roll",
  category: "Rudiments" ,
  instruction: "Play a single-stroke roll for 30 seconds, focusing on evenness and control.",
  duration: "1min.30secs"
},

{
name:"Double-Strokes Roll",
category:"Rudiments",
instruction:"Play a double-stroke roll for 30 seconds, focusing on evenness and control.",
duration:"1min.30secs"
},

{
name:"Paradiddle",
category:"Rudiments",
instruction:"Play the paradiddle pattern (R L R R L R L L) slowly, focusing on accuracy and even strokes.",
duration:"2mins"
},

{
name:"Double Paradiddle",
category:"Rudiments",
instruction:"Play the double paradiddle pattern (R L R L R R, L R L R L L) slowly, focusing on accuracy and even strokes.",
duration:"2mins"
},

{
name:"Flam",
category:"Rudiments",
instruction:"- A quiet, short stroke played just before the main note. A louder stroke played immediately after the grace note.",
duration:"2mins"
},

{
name:"Flam Tap",
category:"Rudiments",
instruction:"Practise alternating flam taps slowly (R L R R, L R L L), maintaining consistent spacing between the flam and tap. Focus on control and smooth movement.",
duration:"2mins"
},


{
name:"Flam Accent",
category:"Rudiments",
instruction:"Practise the flam accent pattern (R L R, L R L) slowly, focusing on evenness and control.",
duration:"2mins"
},

{
  name:"Five Stroke Roll",
  category:"Rudiments",
  instruction:"Play the five-stroke roll pattern (R L R L R, L R L R L) slowly, focusing on evenness and control.",
  duration:"2mins"
},

{
  name:"Six Stroke Roll",
  category:"Rudiments",
  instruction:"Play the six-stroke roll pattern (R L R L R L, L R L R L R) slowly, focusing on evenness and control.",
  duration:"2mins"
},

{
name:"Accent Control",
category:"Rudiments",
instruction:"Practise accent control by playing a series of notes with varying dynamics (soft, medium, loud) while maintaining consistent timing and technique.",
duration:"2mins"

},

{

  name:"Rudiment Combinations",
  category:"Rudiments",
  instruction:"Combine different rudiments (e.g., paradiddle, flam, roll) into a short exercise, focusing on smooth transitions and control.",
  duration:"2mins"
},

{
  name:"Rudiment Speed Challenge",
  category:"Rudiments",
  instruction:"Set a metronome to a comfortable tempo and gradually increase the speed while maintaining accuracy and control.",
  duration:"2mins"
},
];
totalCount.textContent= exercise.length;
const completeExercises =[

];


console.log(exercise.length);

generatebutton.addEventListener("click", function() {
  showRandomExercise();
console.log("Button clicked");
});
completeButton.addEventListener("click", function() {
  if (currentExercise === null){
    return;
  }
completeExercises.push(currentExercise);
completedCount.textContent=completeExercises.length;
const historyItem = document.createElement("li");
const completionDate=new Date();
historyItem.textContent=`${currentExercise.name} - ${completionDate.toLocaleString()}`;
practiceList.appendChild(historyItem);
historyEmpty.style.display ="none";

completeButton.disabled = true;
});

clearHistoryButton.addEventListener("click", function() {
  practiceList.innerHTML="";
   historyEmpty.style.display="block";
  completeExercises.length=0;
  completedCount.textContent= completeExercises.length;
});

  function showRandomExercise() {
let randomIndex;
do {
  randomIndex = Math.floor(Math.random() * exercise.length);
} while(exercise[randomIndex]===currentExercise);
 currentExercise =exercise[randomIndex];
  challengeDisplay.textContent= exercise[randomIndex].name;
   document.querySelector("#category-name").textContent= exercise[randomIndex].category;
    document.querySelector("#exercise-instruction").textContent= exercise[randomIndex].instruction;
    document.querySelector("#practice-duration").textContent= exercise[randomIndex].duration;
    completeButton.disabled=false;
} showRandomExercise();
function startTimer(){
  if (timerInterval !==null){
    return;
  }

  timerInterval= setInterval(function(){
    seconds++;
    let minutes =Math.floor(seconds /60);
    let remainingSeconds = seconds%60;
    timerDisplay.textContent=`${String(minutes).padStart(2, "0")}:${String(remainingSeconds).padStart(2, "0")}`;
    console.log(seconds);
  },1000);
}
startTimerButton.addEventListener("click", function(){
  startTimer();
});
pauseTimerButton.addEventListener("click", function() {
  clearInterval(timerInterval);
  timerInterval =null;
});
resetTimerButton.addEventListener("click", function(){
  clearInterval(timerInterval);
  timerInterval =null;
  seconds =0;
  timerDisplay.textContent="00:00";
});
increaseBpmButton.addEventListener("click", function() {
  if (bpm <300){
  bpm +=1;
  bpmDisplay.textContent=`${bpm} BPM`;
  updateMetronome();
  }
});

decreaseBpmButton.addEventListener("click", function() {
  if (bpm >40){
bpm -=1;
bpmDisplay.textContent =`${bpm} BPM`;
updateMetronome();
  }
});


let audioContext =null;
let metronomeInterval=null;

function playBeat(){  

  beatCount++;

  const oscillator =audioContext.createOscillator();
  const gain=audioContext.createGain();

  oscillator.connect(gain);
  gain.connect(audioContext.destination);

  if (beatCount===1){
    oscillator.frequency.value=1200;
  } else {
    oscillator.frequency.value=800;
  }
console.log("Beat:", beatCount, "Frequency:", oscillator.frequency.value);

  gain.gain.value=0.3;

  oscillator.start();
  oscillator.stop(audioContext.currentTime + 0.1);

  if (beatCount===4) {
    beatCount=0;
  }
}
function startMetronome(){
  if (metronomeInterval !==null){
    return;
  }
  if (audioContext===null){
    audioContext =new AudioContext();
  }

  audioContext.resume();
  
beatCount =0;

  playBeat();
  let interval =60000 / bpm;

  metronomeInterval = setInterval(function() {
    playBeat();
  
  }, interval);
}

startMetronomeButton.addEventListener("click", function(){
  startMetronome();
});

function stopMetronome(){
  clearInterval(metronomeInterval);
  metronomeInterval= null;

}
stopMetronomeButton.addEventListener("click", function(){

stopMetronome();
});
function updateMetronome(){
  if (metronomeInterval !==null){
    clearInterval(metronomeInterval);
  
    let interval =60000/bpm;
    metronomeInterval = setInterval(function(){
   playBeat();
    }, interval);
  }
}
let beatCount =0;
