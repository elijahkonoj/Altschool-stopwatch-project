//Get elements from DOM
const span = document.getElementById('clock');
const startBtn = document.getElementById('startBtn');
const stopBtn = document.getElementById('stopBtn');
const resetBtn = document.getElementById('resetBtn');
const lapsBtn = document.getElementById('lapsBtn');
const lapsList = document.getElementById('lapsList');
const themeToggle = document.getElementById('themeToggle');

//Initialize variables
let startTime = 0;
let updatedTime = 0;
let difference = 0;
let timerInterval;
let running = false;
let  lapTimes = 0;

//Function to update time
function updateTime() {
    updatedTime = new Date().getTime();
    difference = updatedTime - startTime;
    const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((difference % (1000 * 60)) / 1000);
    const milliseconds = Math.floor((difference % 1000) / 10);

//Format time and update display
    span.innerHTML = 
        (hours < 10 ? '0' + hours : hours) + ':' +
        (minutes < 10 ? '0' + minutes : minutes) + ':' +
        (seconds < 10 ? '0' + seconds : seconds) + ':' +
        (milliseconds < 10 ? '0' + milliseconds : milliseconds); 
        

}

//add event listeners to buttons
startBtn.addEventListener('click', function() {
    if (!running) {
        startTime = new Date().getTime() - difference;
        timerInterval = setInterval(updateTime, 10);
        running = true;
    }
});

stopBtn.addEventListener('click', function() {
    if (running) {
        clearInterval(timerInterval);
        running = false;
    }
});

resetBtn.addEventListener('click', function() {
    clearInterval(timerInterval);
    running = false;
    difference = 0;
    span.innerHTML = '00:00:00:00';
    lapsList.innerHTML = '';
});

lapsBtn.addEventListener('click', function() {
    if (running) {
        const lapItem = document.createElement('li');
        lapItem.textContent = `lap ${++lapTimes}: ${span.innerHTML}`;
        lapsList.appendChild(lapItem);
    }
});

// Initialize theme based on toggle state  
document.body.classList.add("light");

themeToggle.addEventListener("change", () => {
  if (themeToggle.checked) {
    document.body.classList.remove("light");
    document.body.classList.add("dark");
  } else {
    document.body.classList.remove("dark");
    document.body.classList.add("light");
  }
});




