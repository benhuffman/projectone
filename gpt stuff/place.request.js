const sessionId = Math.random().toString(36).slice(2); // basic random session ID
    const chatDiv = document.getElementById("chat2");
    const sendBtn = document.getElementById("send");
    const promptBox = document.getElementById("prompt");

    sendBtn.addEventListener("click", async () => {
      const message = promptBox.value.trim();
      if (!message) return;

      // Display user message
      chatDiv.innerHTML += `<div class="user"><b>You:</b> ${message}</div>`;
      chatDiv.innerHTML += `<div class="assistant"><b>Assistant:</b> <span id="current-response"></span></div>`;
      chatDiv.scrollTop = chatDiv.scrollHeight;

      promptBox.value = "";

      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sessionId, message })
      });

      const reader = response.body.getReader();
      const decoder = new TextDecoder("utf-8");
      const currentResponseEl = document.getElementById("current-response");

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value);
        const lines = chunk.split("\n\n");

        for (const line of lines) {
          if (line.startsWith("data: ")) {
            const data = line.replace("data: ", "").trim();
            if (data === "[DONE]") return;
            if (data === "[ERROR]") {
              currentResponseEl.textContent += "\n(Error from server)";
              return;
            }
            currentResponseEl.textContent += data;
            chatDiv.scrollTop = chatDiv.scrollHeight;
          }
        }
      }
    });