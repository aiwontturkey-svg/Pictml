
const form = document.getElementById("chatForm");
const input = document.getElementById("messageInput");
const chat = document.getElementById("chat");
const modelSelect = document.getElementById("modelSelect");
const sendButton = form.querySelector("button");

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const message = input.value.trim();
  const model = modelSelect.value;

  if (!message) return;

  addMessage(message, "user");

  input.value = "";
  input.disabled = true;
  sendButton.disabled = true;

  const loading = addMessage("Pic думает...", "ai");

  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        message: message,
        model: model
      })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Ошибка сервера");
    }

    loading.textContent = data.reply || "Пустой ответ";

  } catch (error) {
    loading.textContent = "Ошибка: " + error.message;
  } finally {
    input.disabled = false;
    sendButton.disabled = false;
    input.focus();
    chat.scrollTop = chat.scrollHeight;
  }
});

function addMessage(text, type) {
  const element = document.createElement("div");

  element.className = "message " + type;
  element.textContent = text;

  chat.appendChild(element);
  chat.scrollTop = chat.scrollHeight;

  return element;
                      }
