function copyToClipboard(text, statusEl) {
    const textArea = document.createElement("textarea");
    textArea.value = text;
    document.body.appendChild(textArea);
    textArea.select();
    try {
        document.execCommand('copy');
        statusEl.innerText = "Prompt Copied! Paste to AI.";
        statusEl.style.color = "#2196F3";
    } catch (err) {
        statusEl.innerText = "Copy failed.";
    }
    document.body.removeChild(textArea);
}

document.getElementById('copyBtn').addEventListener('click', async () => {
    const status = document.getElementById('status');
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

    chrome.tabs.sendMessage(tab.id, { action: "GET_ALL_QUESTIONS" }, (response) => {
        if (!response || !response.questions) return;

        // IMPROVED PROMPT: Explicitly forbids arrays [1, 2]
        let prompt = `Act as an expert IITM Tutor. Solve these questions perfectly.
CRITICAL: Your response MUST start with a JSON block.
For Multiple Select (MSQ), DO NOT use arrays. Provide a separate object for EACH correct option.

FORMAT EXAMPLE (If Q0 has options 1 and 2 correct):
[
  {"qId": 0, "optionIndex": 1},
  {"qId": 0, "optionIndex": 2},
  {"qId": 1, "text": "value"}
]

QUESTIONS TO SOLVE:\n`;

        response.questions.forEach(q => {
            prompt += `\n[Q${q.id}] ${q.text}\n`;
            if(q.code) prompt += `CODE:\n${q.code}\n`;
            if(q.options.length > 0) {
                prompt += `Options:\n` + q.options.map((o, i) => `${i}: ${o}`).join('\n') + '\n';
            } else if (q.isNAT) {
                prompt += `(NAT Question: provide numerical "text" answer)\n`;
            }
        });

        copyToClipboard(prompt, status);
    });
});

document.getElementById('applyBtn').addEventListener('click', async () => {
    const input = document.getElementById('aiInput').value;
    const status = document.getElementById('status');
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

    try {
        const jsonMatch = input.match(/\[[\s\S]*\]/);
        if (!jsonMatch) throw new Error();
        const rawAnswers = JSON.parse(jsonMatch[0]);
        
        // SMARTER PARSER: If AI still sends an array, we flatten it
        let finalAnswers = [];
        rawAnswers.forEach(ans => {
            if (Array.isArray(ans.optionIndex)) {
                ans.optionIndex.forEach(idx => {
                    finalAnswers.push({ qId: ans.qId, optionIndex: idx });
                });
            } else {
                finalAnswers.push(ans);
            }
        });

        status.innerText = "Applying...";
        finalAnswers.forEach((ans, index) => {
            setTimeout(() => {
                chrome.tabs.sendMessage(tab.id, {
                    action: "CLICK_SPECIFIC",
                    qId: ans.qId,
                    optionIndex: ans.optionIndex,
                    text: ans.text,
                    isNAT: ans.text !== undefined
                });
                if(index === finalAnswers.length - 1) status.innerText = "Done!";
            }, index * 200);
        });
    } catch (e) {
        status.innerText = "Error: JSON invalid.";
    }
});