document.addEventListener("DOMContentLoaded", function () {

  const searchInput = document.getElementById("search");
  const cards = document.querySelectorAll(".app-card");

  // Search apps
  function searchApps() {
    if (!searchInput) return;

    const query = searchInput.value.toLowerCase().trim();

    cards.forEach(function (card) {
      card.style.display =
        card.innerText.toLowerCase().includes(query) ? "flex" : "none";
    });
  }

  if (searchInput) {
    searchInput.addEventListener("input", searchApps);
  }

  // Category selection
  document.querySelectorAll(".categories button").forEach(function (button) {

    button.addEventListener("click", function () {

      const category = button.textContent.trim().toLowerCase();

      document.querySelectorAll(".categories button").forEach(function (item) {
        item.classList.remove("active");
      });

      button.classList.add("active");

      cards.forEach(function (card) {
        const text = card.innerText.toLowerCase();

        card.style.display =
          category === "all" || text.includes(category) ? "flex" : "none";
      });

    });

  });

  // Bottom navigation
  document.querySelectorAll(".bottom-nav button").forEach(function (button) {

    button.addEventListener("click", function () {

      document.querySelectorAll(".bottom-nav button").forEach(function (item) {
        item.classList.remove("active");
      });

      button.classList.add("active");

    });

  });

});


// Message function
function showMessage(message) {
  let box = document.getElementById("voiceMessage");

  if (!box) {
    box = document.createElement("div");
    box.id = "voiceMessage";
    box.style.cssText =
      "position:fixed;bottom:80px;left:50%;transform:translateX(-50%);background:#222;color:white;padding:12px 18px;border-radius:25px;z-index:9999;";
    document.body.appendChild(box);
  }

  box.textContent = message;
  box.style.display = "block";

  clearTimeout(window.voiceMessageTimer);

  window.voiceMessageTimer = setTimeout(function () {
    box.style.display = "none";
  }, 3000);
}


// Voice typing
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

  recognition.lang = languageMap[getLanguage()] || getLanguage();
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
      search.dispatchEvent(new Event("input", { bubbles: true }));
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