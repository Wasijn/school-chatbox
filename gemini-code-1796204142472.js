const SCRIPT_URL = "DAN_LINK_WEB_APP_CUA_BAN_VAO_DAY";

const toggleBtn = document.getElementById("chat-toggle");
const closeBtn = document.getElementById("chat-close");
const chatBox = document.getElementById("chat-box");
const chatForm = document.getElementById("chat-form");
const messagesEl = document.getElementById("chat-messages");
const sendBtn = document.getElementById("send-btn");

toggleBtn.addEventListener("click", () => {
  chatBox.classList.remove("hidden");
  toggleBtn.classList.add("hidden");
});

closeBtn.addEventListener("click", () => {
  chatBox.classList.add("hidden");
  toggleBtn.classList.remove("hidden");
});

function appendMessage(text, type = "bot-msg") {
  const div = document.createElement("div");
  div.className = `msg ${type}`;
  div.textContent = text;
  messagesEl.appendChild(div);
  messagesEl.scrollTop = messagesEl.scrollHeight;
}

chatForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const contact = document.getElementById("contact").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !contact || !message) return;

  sendBtn.disabled = true;
  sendBtn.textContent = "Đang gửi...";
  appendMessage(`${name}: ${message}`, "user-msg");

  try {
    await fetch(SCRIPT_URL, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ name, contact, message })
    });

    appendMessage("Đã gửi tin nhắn về Gmail của nhà trường. Cảm ơn bạn!");
    chatForm.reset();
  } catch (error) {
    appendMessage("Gửi thất bại, vui lòng thử lại sau.");
  } finally {
    sendBtn.disabled = false;
    sendBtn.textContent = "Gửi về Gmail";
  }
});