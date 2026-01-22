const searchBox = document.querySelector(".search_box");
const aiResults = document.getElementById("ai-results");
const aiResponse = document.getElementById("ai-response");

let typingTimer;

searchBox.addEventListener("keyup", () => {
  clearTimeout(typingTimer);

  typingTimer = setTimeout(() => {
    const query = searchBox.value.trim();
    if (query.length > 3) {
      getAISuggestion(query);
    }
  }, 800);
});

async function getAISuggestion(query) {
  aiResults.classList.remove("hidden");
  aiResponse.innerHTML = "Thinking... 🤔";

  try {
    const res = await fetch("http://localhost:3000/ai-search", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query })
    });

    const data = await res.json();
    aiResponse.innerHTML = data.reply;
  } catch (error) {
    aiResponse.innerHTML = "AI service unavailable.";
  }
}
