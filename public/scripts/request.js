var contentsCache = [];

console.log("request.js loaded");

async function main(prompt) {
  const response = await fetch("/api/stream", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: contentsCache
    }),
  });

  if (!response.ok) {
    console.error("Request failed:", response.status, await response.text());
    return;
  }

  // Get the full response as text
  const data = await response.json(); //I'm assuming we need to call await again because .json() takes a while? Nope, its because .json() does
  console.log(data);
  // console.log(data.candidates[0].content.parts[0].text);
  return data.candidates[0].content.parts[0].text;
}

// Run a quick test
// main("Write a cute story about cats.");

//THIS WOULD BE FOR THE RESPONSE
// data.candidates[0].content.role
// data.candidates[0].content.parts[0].text;
// {"role":"model", "parts":[{ "text": data.candidates[0].content.parts[0].text}]}


//THIS WOULD BE FOR THE USER
// data.candidates[0].content.role
// data.candidates[0].content.parts[0].text;
// {"role":"model", "parts":[{ "text": data.candidates[0].content.parts[0].text}]}


const userInput = document.getElementById('prompt');
  let currentValue = userInput.value; // initial value (empty string if nothing typed)

  userInput.addEventListener('input', () => {
    currentValue = userInput.value;
  });


//ADD TO CHAT SECTION
  const input = document.getElementById('prompt');
  const send = document.getElementById('send');
  const msgs = document.getElementById('messages');
  const chatWindow2 = document.getElementById('chatWindow');

  function appendMessage(kind, text) {
    const wrapper = document.createElement('div');
    wrapper.className = 'msg';
    const bubble = document.createElement('div');
    bubble.className = 'bubble ' + (kind === 'user' ? 'user' : 'bot');
    bubble.textContent = text;
    if (kind === 'user') {
      wrapper.style.justifyContent = 'flex-end';
      wrapper.appendChild(bubble);
    } else {
      wrapper.appendChild(bubble);
    }
    msgs.appendChild(wrapper);
    // scroll to bottom
    chatWindow2.scrollTop = chatWindow2.scrollHeight;
  }

  send.addEventListener('click', async () => {
    const v = input.value.trim();

   

    input.value = "";
    if (!v) return;
    //first lets append user input
    contentsCache.push({"role": "user", "parts": [{"text": v}]});
    // console.log(contentsCache);
    appendMessage('user', v);

    //get a response and append ai output
    let response = await main(v);
    contentsCache.push({"role": "model", "parts": [{"text": response}]});

    // const parsedResponse = parseResponse(response);
    // for (const part of parseResponse(parsedResponse)) {
    //   if (part.type === "text") {
    //     // renderText(part.content);
    //     console.log("TEXT BLOCK");
    //   } else if (part.type === "code") {
    //     // renderCodeBlock(part.language, part.content);
    //     console.log("TEXT BLOCK");
    //   }
    // }






  let parts = [];
  let lastIndex = 0;
  let match;
  const text = response; // full text from ChatGPT
  const codeBlockRegex = /```(\w+)?\n([\s\S]*?)```/g;


  while ((match = codeBlockRegex.exec(text)) !== null) {
    // Capture the text *before* this code block
    if (match.index > lastIndex) {
      parts.push({
        type: "text",
        content: text.slice(lastIndex, match.index)
      });
    }

    // Capture the code block itself
    parts.push({
      type: "code",
      language: match[1] || "plaintext",
      content: match[2]
    });

    // Update where we are in the string
    lastIndex = codeBlockRegex.lastIndex;
  }

  // Capture any text *after* the final code block
  if (lastIndex < text.length) {
    parts.push({
      type: "text",
      content: text.slice(lastIndex)
    });
  }

  // console.log(parts);

      // console.log(contentsCache);
      parts.forEach(function(part) {
          console.log(part);
      });

      appendMessage('bot', response);

});

  // allow Enter to send
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      send.click();
    }

  });


  function parseResponse(response) {
  const regex = /```(\w+)?\n([\s\S]*?)```/g;
  let parts = [];
  let lastIndex = 0;
  let match;

  while ((match = regex.exec(response)) !== null) {
    if (match.index > lastIndex) {
      parts.push({ type: "text", content: response.slice(lastIndex, match.index) });
    }
    parts.push({ type: "code", language: match[1], content: match[2] });
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < response.length) {
    parts.push({ type: "text", content: response.slice(lastIndex) });
  }

  return parts;
}
