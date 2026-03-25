# JarvisX - Neural Core Assistant

JarvisX (codenamed **Tron**) is a production-grade, local-first AI assistant designed for high-performance task management and emergency communication. Featuring a **Neon Glass Obsidian** aesthetic, it provides a premium interface for interacting with local LLMs via Ollama.

## ✨ Key Features

- **🧠 Neural Core (Local LLM)**: Powered by `llama3.2` via Ollama for zero-latency, private AI interaction.
- **⚡ Direct Neural Bypass**: Specialized inference path for immediate, non-buffered messaging.
- **📅 Smart Task & Schedule**: High-velocity task management using Prisma/SQLite.
- **🚨 Emergency Core**: Integrated system for scheduled messages and emergency alerts.
- **💎 Premium Aesthetic**: Modern UI with high-contrast neon accents and glassmorphism.

## 🛠️ Technology Stack

- **Framework**: Next.js 16 (App Router + Turbopack)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4 + Framer Motion
- **Database**: Prisma + SQLite
- **Intelligence**: AI SDK + Ollama (Local)

---

## 🚀 Getting Started

### 1. Prerequisites

Ensure you have the following installed:
- [Node.js](https://nodejs.org/) (v20+)
- [Ollama](https://ollama.com/) (Local LLM Server)

### 2. Install Dependencies

```bash
npm install
```

### 3. Initialize Neural Models (Ollama)

Run the provided script to pull the optimized 1B model, or manually pull llama3.2:

```bash
# Using the project script
node pull-model.js

# Or manually
ollama pull llama3.2
```

### 4. Database Setup

Synchronize the local SQLite database with the Prisma schema:

```bash
npx prisma generate
npx prisma db push
```

### 5. Launch Surface

Start the development server:

```bash
npm run dev
```

The interface will be available at **[http://localhost:3101](http://localhost:3101)**.

---

## 🧬 Diagnostic Tools

The project includes built-in scripts to verify system health:

- **Check Database**: `node check-db.js`
- **Test Ollama Connection**: `node test-ollama.js`

## 📦 Deployment & Production

To build for production:

```bash
npm run build
npm start
```

## 🔒 License

Apache-2.0 - Built by Antigravity Core.
