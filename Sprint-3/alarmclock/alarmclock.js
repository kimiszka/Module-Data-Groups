function setAlarm() {
  const input = document.getElementById("alarmSet");
  const heading = document.getElementById("timeRemaining");

  let timeLeft = Number(input.value);

  document.body.classList.remove("flash");

  document.getElementById("stop").addEventListener("click", function () {
    document.body.classList.remove("flash");
  }, { once: true }); 

  // shows the time right away
  let minutes = Math.floor(timeLeft / 60);
  let seconds = timeLeft % 60;
  heading.innerText = "Time Remaining: " + String(minutes).padStart(2, "0") + ":" + String(seconds).padStart(2, "0")
  
  // every second, do this:
  const intervalId = setInterval(function () {
    timeLeft = timeLeft - 1;

    minutes = Math.floor(timeLeft / 60);
    seconds = timeLeft % 60;
    heading.innerText = "Time Remaining: " + String(minutes).padStart(2, "0") + ":" + String(seconds).padStart(2, "0")

  if (timeLeft <= 0 ) {
    clearInterval(intervalId);
    playAlarm();
    document.body.style.backgroundColor = "red";
    document.body.classList.add("flash");
  }
  }, 1000);
}

// DO NOT EDIT BELOW HERE

var audio = new Audio("alarmsound.mp3");

function setup() {
  document.getElementById("set").addEventListener("click", () => {
    setAlarm();
  });

  document.getElementById("stop").addEventListener("click", () => {
    pauseAlarm();
  });
}

function playAlarm() {
  audio.play();
}

function pauseAlarm() {
  audio.pause();
}

window.onload = setup;
