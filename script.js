const text = document.getElementById("textToSpeech");
const btn = document.getElementById("convertBtn");
const error = document.querySelector(".error_para");

btn.addEventListener("click", function () {
  const speechSynth = window.speechSynthesis;
  const enterText = text.value.trim();

  if (!enterText.length) {
    error.textContent = "⚠️ Please enter some text to convert.";
    return;
  }

  error.textContent = "";
  const newUtter = new SpeechSynthesisUtterance(enterText);
  speechSynth.speak(newUtter);

  btn.textContent = "🔊 Sound is playing...";
  setTimeout(() => {
    btn.textContent = "Play Converted Sound";
  }, 4000);
});
