// Initialize the application
document.addEventListener("DOMContentLoaded", () => {
  loadModels();
  loadHistory();
  setupEventListeners();
});

// Load available models
async function loadModels() {
  try {
    const res = await fetch("/api/models");
    const models = await res.json();
    
    const model1Select = document.getElementById("model1");
    const model2Select = document.getElementById("model2");
    
    models.forEach((model, index) => {
      const option1 = document.createElement("option");
      option1.value = model;
      option1.textContent = model;
      model1Select.appendChild(option1);
      
      const option2 = document.createElement("option");
      option2.value = model;
      option2.textContent = model;
      model2Select.appendChild(option2);
    });
    
    // Set default selections
    if (models.length >= 2) {
      model2Select.value = models[1];
    }
    
    updateModelBadges();
  } catch (err) {
    console.error("Failed to load models:", err);
  }
}

// Setup event listeners for sliders
function setupEventListeners() {
  document.getElementById("temperature").addEventListener("input", (e) => {
    document.getElementById("tempValue").textContent = parseFloat(e.target.value).toFixed(2);
  });
  
  document.getElementById("maxTokens").addEventListener("input", (e) => {
    document.getElementById("tokensValue").textContent = e.target.value;
  });
  
  document.getElementById("topP").addEventListener("input", (e) => {
    document.getElementById("topPValue").textContent = parseFloat(e.target.value).toFixed(2);
  });
  
  document.getElementById("model1").addEventListener("change", updateModelBadges);
  document.getElementById("model2").addEventListener("change", updateModelBadges);
}

// Update model badges
function updateModelBadges() {
  const model1 = document.getElementById("model1").value;
  const model2 = document.getElementById("model2").value;
  
  document.getElementById("model1Badge").textContent = model1 || "Model 1";
  document.getElementById("model2Badge").textContent = model2 || "Model 2";
}

// Send message to both models
async function sendMessage() {
  const systemPrompt = document.getElementById("systemPrompt").value;
  const userPrompt = document.getElementById("userPrompt").value;
  const model1 = document.getElementById("model1").value;
  const model2 = document.getElementById("model2").value;
  const temperature = document.getElementById("temperature").value;
  const maxTokens = document.getElementById("maxTokens").value;
  const topP = document.getElementById("topP").value;
  
  if (!userPrompt.trim()) {
    alert("Please enter a user prompt");
    return;
  }
  
  // Show loading state
  const output1 = document.getElementById("output1");
  const output2 = document.getElementById("output2");
  
  output1.className = "output-content loading";
  output1.innerHTML = '<span class="spinner"></span>Generating response from ' + model1 + '...';
  
  output2.className = "output-content loading";
  output2.innerHTML = '<span class="spinner"></span>Generating response from ' + model2 + '...';
  
  try {
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        systemPrompt,
        userPrompt,
        model1,
        model2,
        temperature,
        maxTokens,
        topP
      })
    });
    
    const data = await res.json();
    
    if (!res.ok) {
      output1.className = "output-content";
      output1.textContent = "Error: " + (data.error || "Unknown error");
      output2.className = "output-content";
      output2.textContent = "Error: " + (data.error || "Unknown error");
      return;
    }
    
    // Display responses
    output1.className = "output-content";
    output1.textContent = data.reply1 || "No response";
    
    output2.className = "output-content";
    output2.textContent = data.reply2 || "No response";
    
    // Reload history
    loadHistory();
  } catch (err) {
    output1.className = "output-content";
    output1.textContent = "Error: " + err.message;
    output2.className = "output-content";
    output2.textContent = "Error: " + err.message;
  }
}

// Load chat history
async function loadHistory() {
  try {
    const res = await fetch("/api/history");
    const history = await res.json();
    const historyList = document.getElementById("historyList");
    
    if (history.length === 0) {
      historyList.innerHTML = '<div class="empty-history">No chat history yet</div>';
      return;
    }
    
    historyList.innerHTML = history
      .slice()
      .reverse()
      .map(entry => `
        <div class="history-item">
          <div class="history-item-content">
            <div class="history-item-time">${new Date(entry.timestamp).toLocaleString()}</div>
            <div class="history-item-text"><strong>User:</strong> ${escapeHtml(entry.userPrompt.substring(0, 100))}${entry.userPrompt.length > 100 ? '...' : ''}</div>
            <div class="history-item-models">${entry.model1} | ${entry.model2}</div>
          </div>
          <button class="history-delete-btn" onclick="deleteHistoryEntry(${entry.id})">Delete</button>
        </div>
      `)
      .join("");
  } catch (err) {
    console.error("Failed to load history:", err);
  }
}

// Delete specific history entry
async function deleteHistoryEntry(id) {
  if (!confirm("Delete this chat entry?")) return;
  
  try {
    await fetch(`/api/history/${id}`, { method: "DELETE" });
    loadHistory();
  } catch (err) {
    alert("Failed to delete: " + err.message);
  }
}

// Clear all history
async function clearHistory() {
  if (!confirm("Clear all chat history? This cannot be undone.")) return;
  
  try {
    await fetch("/api/history", { method: "DELETE" });
    loadHistory();
  } catch (err) {
    alert("Failed to clear history: " + err.message);
  }
}

// Clear form
function clearForm() {
  document.getElementById("userPrompt").value = "";
  document.getElementById("output1").className = "output-content";
  document.getElementById("output1").textContent = "Waiting for input...";
  document.getElementById("output2").className = "output-content";
  document.getElementById("output2").textContent = "Waiting for input...";
}

// Escape HTML to prevent XSS
function escapeHtml(str) {
  if (!str) return "";
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}
