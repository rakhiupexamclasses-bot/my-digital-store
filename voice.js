function startVoice() {
  const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

  if (!SpeechRecognition) {
    showMessage("Voice typing इस ब्राउज़र में उपलब्ध नहीं है।");
    return;
  }

  if (!navigator.onLine) {
    showMessage("Internet connection नहीं है।");
    return;
  }

  const recognition = new SpeechRecognition();

  function getLanguage() {
    const keys = [
      "selectedLanguage",
      "appLanguage",
      "findoraLanguage"
    ];

    for (const key of keys) {
      const value = localStorage.getItem(key);
      if (value) return value;
    }

    return "hi-IN";
  }

  const languageMap = {
    Hindi: "hi-IN",
    English: "en-IN",
    Bengali: "bn-IN",
    Tamil: "ta-IN",
    Telugu: "te-IN",
    Marathi: "mr-IN",
    Gujarati: "gu-IN",
    Punjabi: "pa-IN",
    Urdu: "ur-IN"
  };

  const selected = getLanguage();
  recognition.lang = languageMap[selected] || selected;

  recognition.continuous = false;
  recognition.interimResults = false;

  recognition.onstart = function () {
    showMessage("🎙 बोलिए...");
  };

  recognition.onresult = function (event) {
    const words = event.results[0][0].transcript;
    const search = document.getElementById("search");

    if (search) {
      search.value = words;
      search.dispatchEvent(new Event("input"));
    }
  };

  recognition.onerror = function (event) {
    if (event.error === "no-speech") {
      showMessage("आपने कुछ नहीं बोला।");
    } else if (event.error === "network") {
      showMessage("Internet connection नहीं है।");
    } else {
      showMessage("दोबारा कोशिश करें।");
    }
  };

  recognition.start();
}