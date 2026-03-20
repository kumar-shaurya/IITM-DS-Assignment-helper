\# IITM DS Assignment helper



A Chrome Extension designed to bridge the IITM Online Degree assignment portal with AI models like Gemini or ChatGPT. It automates the process of extracting complex questions (including math, code, and images) and performing the corresponding clicks based on AI-generated solutions.



\## Features



\* \*\*Advanced Extraction:\*\* Captures text, KaTeX/LaTeX math equations, code blocks, and image URLs.

\* \*\*Smart Clicking:\*\* Uses an index-based tagging system to accurately click radio buttons and checkboxes, even when they contain complex mathematical fractions.

\* \*\*NAT Support:\*\* Automatically fills Numerical Answer Type (NAT) fields and triggers the necessary browser events for the portal to save the data.

\* \*\*AI-Proof Parsing:\*\* Handles both individual objects and array-based responses for Multi-Select Questions (MSQ).

\* \*\*Staggered Execution:\*\* Clicks are performed with a 200ms delay to ensure stability and a human-like interaction profile.



\## Installation



Since this extension is not currently on the Chrome Web Store, it must be installed manually via Developer Mode:



1\. \*\*Download the Project:\*\* Download or clone this repository to your local machine.

2\. \*\*Extract Files:\*\* If downloaded as a ZIP, extract the folder. Ensure `manifest.json`, `content.js`, `popup.js`, and `popup.html` are in the same directory.

3\. \*\*Open Chrome Extensions:\*\* Navigate to `chrome://extensions` in your Google Chrome browser.

4\. \*\*Enable Developer Mode:\*\* Toggle the "Developer mode" switch in the top-right corner to \*\*ON\*\*.

5\. \*\*Load the Extension:\*\* Click the \*\*Load unpacked\*\* button in the top-left and select the folder containing the project files.

6\. \*\*Pin for Access:\*\* Click the puzzle icon in your Chrome toolbar and pin "IITM AI Helper" for easy access.



\## Usage Guide



\### Step 1: Scan and Copy

1\. Navigate to your assignment page on the IITM portal.

2\. Open the extension popup.

3\. Click \*\*1. COPY PROMPT\*\*. The extension will scan the page and copy a highly specific instructions-plus-data prompt to your clipboard.



\### Step 2: Get AI Solution

1\. Open \[Gemini](https://gemini.google.com) or \[ChatGPT](https://chat.openai.com).

2\. Paste the prompt and hit enter.

3\. The AI will provide a response starting with a JSON code block.



\### Step 3: Auto-Click

1\. Copy the \*\*entire\*\* response from the AI.

2\. Paste it into the text area within the extension popup.

3\. Click \*\*2. AUTO-CLICK\*\*.

4\. Watch the assignment page as the extension automatically selects the correct options and fills in NAT values.



\## Technical Details



\* \*\*Manifest V3:\*\* Built using the latest Chrome Extension standards.

\* \*\*Universal Matching:\*\* Configured to work across `\*.iitm.ac.in` domains.

\* \*\*Event Dispatching:\*\* Uses `input`, `change`, and `blur` events to ensure compatibility with Angular-based forms.



\## Disclaimer



This tool is intended for educational assistance and to streamline the interaction between assignment data and AI analysis. Users should verify all AI-generated answers before final submission.

