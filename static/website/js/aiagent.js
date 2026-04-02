/* ==========================================================
   BluePeak AI Agent – Chat Widget
   File: static/website/js/aiagent.js
   ========================================================== */

(function () {
  "use strict";

  /* ── Config ────────────────────────────────────────────── */
  const API_URL = "/ai-agent/chat/";
  const SESSION_KEY = "bp_agent_session";

  /* ── Session ID (persisted per browser tab) ─────────────── */
  let sessionId = sessionStorage.getItem(SESSION_KEY);
  if (!sessionId) {
    sessionId = "session_" + Math.random().toString(36).slice(2) + Date.now();
    sessionStorage.setItem(SESSION_KEY, sessionId);
  }

  /* ── State ──────────────────────────────────────────────── */
  let isOpen = false;
  let isTyping = false;
  let greeted = false;

  /* ── Build Widget HTML ──────────────────────────────────── */
  const WIDGET_HTML = `

<!-- Floating Button -->
<button class="ai-agent-btn" id="aiAgentBtn" aria-label="Open AI assistant">
  <span class="ai-agent-dot" id="aiAgentDot"></span>

  <img class="icon-chat" src="${window.AI_AGENT_IMAGE_URL}" alt="chat" width="100" height="100" style="border-radius: 50%; object-fit: cover;" />

  <svg class="icon-close" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path d="M18.3 5.71a1 1 0 0 0-1.41 0L12 10.59 7.11 5.7A1 1 0 0 0 5.7 7.11L10.59 12l-4.89 4.89a1 1 0 1 0 1.41 1.41L12 13.41l4.89 4.89a1 1 0 0 0 1.41-1.41L13.41 12l4.89-4.89a1 1 0 0 0 0-1.4z"/>
  </svg>
</button>

<!-- Chat Window -->
<div class="ai-chat-window" id="aiChatWindow" role="dialog" aria-label="BluePeak AI Assistant">

  <div class="ai-chat-header">
    <div class="ai-chat-avatar">
      <img src="${window.AI_AGENT_IMAGE_URL}" alt="AI Agent" width="36" height="36" style="border-radius: 50%; object-fit: cover;" />
    </div>
    <div class="ai-chat-header-info">
      <h5>BluePeak AI Assistant</h5>
      <span><span class="ai-online-dot"></span>Online – ready to help</span>
    </div>
  </div>

  <!-- Messages -->
  <div class="ai-chat-messages" id="aiChatMessages"></div>

  <!-- Quick Replies -->
  <div class="ai-quick-replies" id="aiQuickReplies">
    <button class="ai-quick-btn" data-msg="What services do you offer?">Our Services</button>
    <button class="ai-quick-btn" data-msg="How can I book a free consultation?">Free Consultation</button>
    <button class="ai-quick-btn" data-msg="What are your contact details?">Contact Info</button>
    <button class="ai-quick-btn" data-msg="Tell me about residential construction">Residential</button>
  </div>

  <!-- Input -->
  <div class="ai-chat-input-area">
    <textarea
      class="ai-chat-input"
      id="aiChatInput"
      placeholder="Type a message…"
      rows="1"
      aria-label="Message input"
    ></textarea>
    <button class="ai-send-btn" id="aiSendBtn" aria-label="Send message">
      <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
      </svg>
    </button>
  </div>
</div> `;

  /* ── Inject HTML ─────────────────────────────────────────── */
  const container = document.createElement("div");
  container.innerHTML = WIDGET_HTML;
  document.body.appendChild(container);

  /* ── Element refs ────────────────────────────────────────── */
  const btn        = document.getElementById("aiAgentBtn");
  const dot        = document.getElementById("aiAgentDot");
  const window_    = document.getElementById("aiChatWindow");
  const messages   = document.getElementById("aiChatMessages");
  const input      = document.getElementById("aiChatInput");
  const sendBtn    = document.getElementById("aiSendBtn");
  const quickReps  = document.getElementById("aiQuickReplies");

  /* ── Toggle Chat ─────────────────────────────────────────── */
  function toggleChat() {
    isOpen = !isOpen;
    btn.classList.toggle("open", isOpen);
    window_.classList.toggle("visible", isOpen);

    if (isOpen) {
      dot.style.display = "none";
      if (!greeted) {
        greeted = true;
        setTimeout(() => addBotMessage(
          "👋 Hi there! I'm the BluePeak AI Assistant. Ask me anything about our construction services, projects, or how to get started!"
        ), 400);
      }
      input.focus();
    }
  }

  btn.addEventListener("click", toggleChat);

  /* ── Add Messages ────────────────────────────────────────── */
  function addBotMessage(text) {
    const div = document.createElement("div");
    div.className = "ai-msg bot";
    div.textContent = text;
    messages.appendChild(div);
    scrollToBottom();
  }

  function addUserMessage(text) {
    const div = document.createElement("div");
    div.className = "ai-msg user";
    div.textContent = text;
    messages.appendChild(div);
    scrollToBottom();
  }

  function showTyping() {
    const div = document.createElement("div");
    div.className = "ai-typing";
    div.id = "aiTyping";
    div.innerHTML = "<span></span><span></span><span></span>";
    messages.appendChild(div);
    scrollToBottom();
    isTyping = true;
  }

  function hideTyping() {
    const t = document.getElementById("aiTyping");
    if (t) t.remove();
    isTyping = false;
  }

  function scrollToBottom() {
    messages.scrollTop = messages.scrollHeight;
  }

  /* ── Send Message ────────────────────────────────────────── */
  async function sendMessage(text) {
    text = text.trim();
    if (!text || isTyping) return;

    // Hide quick replies after first user message
    quickReps.style.display = "none";

    addUserMessage(text);
    input.value = "";
    input.style.height = "auto";
    showTyping();

    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-CSRFToken": getCookie("csrftoken"),
        },
        body: JSON.stringify({ message: text, session_id: sessionId }),
      });

      const data = await res.json();
      hideTyping();

      if (data.reply) {
        addBotMessage(data.reply);
      } else {
        addBotMessage("Sorry, I couldn't process that. Please try again or call us at +91-1234567890.");
      }
    } catch (err) {
      hideTyping();
      addBotMessage("Oops! Something went wrong. Please try again shortly.");
      console.error("AI Agent error:", err);
    }
  }

  /* ── Event Listeners ─────────────────────────────────────── */
  sendBtn.addEventListener("click", () => sendMessage(input.value));

  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input.value);
    }
  });

  // Auto-resize textarea
  input.addEventListener("input", () => {
    input.style.height = "auto";
    input.style.height = Math.min(input.scrollHeight, 80) + "px";
  });

  // Quick reply buttons
  quickReps.addEventListener("click", (e) => {
    const btn_ = e.target.closest(".ai-quick-btn");
    if (btn_) sendMessage(btn_.dataset.msg);
  });

  /* ── CSRF helper ─────────────────────────────────────────── */
  function getCookie(name) {
    let cookieValue = null;
    if (document.cookie && document.cookie !== "") {
      const cookies = document.cookie.split(";");
      for (const c of cookies) {
        const cookie = c.trim();
        if (cookie.startsWith(name + "=")) {
          cookieValue = decodeURIComponent(cookie.slice(name.length + 1));
          break;
        }
      }
    }
    return cookieValue;
  }

  /* ── Show dot after 3 seconds to hint user ───────────────── */
  setTimeout(() => {
    if (!isOpen) dot.style.display = "block";
  }, 3000);
})();