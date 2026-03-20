chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === "GET_ALL_QUESTIONS") {
        const containers = document.querySelectorAll('mat-card, .gcb-question-row, .qt-mc-question');
        const allData = [];
        const seenTexts = new Set();

        containers.forEach((container) => {
            const questionBox = container.querySelector('app-question-content, .qt-question, .qtext');
            if (!questionBox) return;

            const qText = questionBox.innerText.trim();
            if (seenTexts.has(qText.substring(0, 100))) return; 
            seenTexts.add(qText.substring(0, 100));

            const qId = allData.length;
            container.setAttribute('data-q-idx', qId);

            // Extract Options
            const options = [];
            const optionElements = container.querySelectorAll('mat-radio-button, mat-checkbox, .gcb-mcq-choice');
            optionElements.forEach((el, oIndex) => {
                el.setAttribute('data-opt-idx', `${qId}-${oIndex}`);
                const mathNode = el.querySelector('annotation[encoding="application/x-tex"]');
                const text = mathNode ? `[MATH: ${mathNode.textContent}]` : el.innerText.trim();
                if (text) options.push(text);
            });

            // Extract NAT Input
            const natInput = container.querySelector('input[type="number"], .qt-numeric, input[role="spinbutton"]');
            if (natInput) natInput.setAttribute('data-nat-idx', qId);

            // Extract Code
            let codeStr = "";
            const codeLines = container.querySelectorAll('.CodeMirror-line, pre code');
            if (codeLines.length > 0) {
                codeStr = Array.from(codeLines).map(l => l.textContent).join('\n');
            }

            allData.push({
                id: qId,
                text: qText,
                code: codeStr,
                options: options,
                isNAT: !!natInput
            });
        });
        sendResponse({ questions: allData });
    }

    if (request.action === "CLICK_SPECIFIC") {
        if (request.isNAT) {
            const input = document.querySelector(`[data-nat-idx="${request.qId}"]`);
            if (input) {
                input.focus();
                input.value = request.text;
                input.dispatchEvent(new Event('input', { bubbles: true }));
                input.dispatchEvent(new Event('change', { bubbles: true }));
                input.dispatchEvent(new Event('blur', { bubbles: true }));
                input.style.backgroundColor = "rgba(46, 204, 113, 0.2)";
            }
        } else {
            const target = document.querySelector(`[data-opt-idx="${request.qId}-${request.optionIndex}"]`);
            if (target) {
                const inner = target.querySelector('button, input, .mat-mdc-radio-touch-target, label') || target;
                inner.click();
                target.style.outline = "3px solid #2ecc71";
            }
        }
    }
    return true;
});