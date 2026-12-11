
const form = document.getElementById("chatForm");
const input = document.getElementById("messageInput");
const chat = document.getElementById("chat");
const welcome = document.getElementById("welcome");

function addMessage(text, type) {
  const message = document.createElement("div");
  message.className = "message " + type;
  message.textContent = text;
  chat.appendChild(message);
  window.scrollTo(0, document.body.scrollHeight);
}

form.addEventListener("submit", async function(event) {
  event.preventDefault();

  const text = input.value.trim();

  if (!text) return;

  welcome.style.display = "none";

  addMessage(text, "user");
  input.value = "";

  const loading = document.createElement("div");
  loading.className = "message ai";
  loading.textContent = "Pic думает...";
  chat.appendChild(loading);

  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ message: text })
    });

    if (!response.ok) {
      throw new Error("Ошибка сервера");
    }

    const data = await response.json();

    loading.textContent =
      data.reply || "Pic пока не получил ответ.";

  } catch (error) {
    loading.textContent =
      "Не удалось подключиться к Pic AI. Проверь сервер.";
  }
});
