# 📖 Grokking Algorithms — AI Book Assistant

An AI-powered chatbot that answers questions from the **Grokking Algorithms** book using n8n automation, Groq AI, and a modern React frontend.

![React](https://img.shields.io/badge/React-18-blue?logo=react)
![Vite](https://img.shields.io/badge/Vite-5-purple?logo=vite)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3-teal?logo=tailwindcss)
![DaisyUI](https://img.shields.io/badge/DaisyUI-4-yellow)
![n8n](https://img.shields.io/badge/n8n-Workflow-orange)
![Groq](https://img.shields.io/badge/Groq-LLaMA3-green)
![Netlify](https://img.shields.io/badge/Deployed-Netlify-00C7B7?logo=netlify)

---

## 🚀 Live Demo

🌐 **[grokking-algorithms-book-assintant.netlify.app](https://grokking-algorithms-book-assintant.netlify.app/)**

> Type any question about algorithms — binary search, recursion, sorting, hash tables — and get an instant AI-powered answer from the book!

---

## ✨ Features

- 💬 **Chat interface** — conversation history with user and bot bubbles
- 📖 **PDF-powered** — reads directly from Grokking Algorithms book
- 🤖 **AI answers** — powered by Groq's LLaMA 3.3 70B model
- ⚡ **Suggested questions** — quick-start buttons for common topics
- 🌙 **Dark / Light mode** — toggle with one click
- ⌨️ **Typing animation** — animated dots while the bot thinks
- 📝 **Markdown rendering** — bold, lists, and headings rendered beautifully

---

## 🏗️ Architecture

```
React App (Frontend)
      │
      │ HTTP POST { question }
      ▼
n8n Webhook (Node 1)
      │
      ▼
HTTP Request — downloads PDF from Google Drive (Node 2)
      │
      ▼
Extract from File — extracts text from PDF (Node 3)
      │
      ▼
AI Agent + Groq LLaMA 3.3 (Node 4)
      │
      ▼
Respond to Webhook — sends answer back (Node 5)
      │
      ▼
React App displays the answer
```

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18 + Vite |
| Styling | Tailwind CSS + DaisyUI |
| Markdown | react-markdown |
| Automation | n8n (cloud) |
| AI Model | Groq — LLaMA 3.3 70B Versatile |
| Data Source | Grokking Algorithms PDF (Google Drive) |

---

## 📦 Installation

### Prerequisites
- Node.js 18+
- npm or yarn
- n8n cloud account (free)
- Groq API key (free)

### 1. Clone the repository

```bash
git clone https://github.com/your-username/grokking-algorithms-bot.git
cd grokking-algorithms-bot
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set your webhook URL

Open `src/App.jsx` and replace the webhook URL with your own n8n webhook:

```js
const WEBHOOK_URL = "https://your-n8n-instance.app.n8n.cloud/webhook/your-id";
```

### 4. Run the app

```bash
npm run dev
```

Open your browser at `http://localhost:5173`

---

## ⚙️ n8n Workflow Setup

1. Create a free account at [n8n.io](https://n8n.io)
2. Create a new workflow with these nodes:

| # | Node | Purpose |
|---|---|---|
| 1 | Webhook | Receives the question from React |
| 2 | HTTP Request | Downloads the PDF from Google Drive |
| 3 | Extract from File | Extracts text from the PDF |
| 4 | AI Agent + Groq | Generates an answer using LLaMA 3.3 |
| 5 | Respond to Webhook | Sends the answer back to React |

3. Get a free Groq API key from [console.groq.com](https://console.groq.com)
4. Use model: `llama-3.3-70b-versatile`
5. Publish the workflow and copy the Production URL

---

## 💡 Example Questions

- What is binary search?
- Explain Big O notation
- What is a linked list?
- How does quicksort work?
- What is a hash table?
- What is recursion?
- What is Dijkstra's algorithm?

---

## 📁 Project Structure

```
faq-bot-pro/
├── public/
├── src/
│   ├── App.jsx        # Main application component
│   └── index.css      # Tailwind + DaisyUI styles
├── vite.config.js     # Vite configuration
├── package.json
└── README.md
```

---

## 🔮 Future Improvements

- [ ] Vector database integration (Pinecone) for full book search
- [ ] Support for multiple books
- [ ] Save chat history
- [ ] Voice input support
- [x] Deploy to Netlify ✅

---

## 👨‍💻 Author

**Omar Alsheikh**

- 🌐 Live project: [grokking-algorithms-book-assintant.netlify.app](https://grokking-algorithms-book-assintant.netlify.app/)
- Built as part of an Advanced AI course assignment.

---

## 📄 License

This project is for educational purposes only.
The Grokking Algorithms book belongs to its respective author and publisher.
