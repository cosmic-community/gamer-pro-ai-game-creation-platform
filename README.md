# Gamer Pro - AI Game Creation Platform

![Gamer Pro Platform](https://imgix.cosmicjs.com/1d05ecb0-e06d-11f0-84d2-31fd66a06e0b-photo-1580894894513-541e068a3e2b-1766541967971.jpg?w=1200&h=300&fit=crop&auto=format,compress)

A revolutionary AI-powered game creation platform built with Astro and powered by Cosmic CMS. Watch as specialized AI agents collaborate in real-time to transform your game ideas into fully-functional projects.

## ✨ Features

- 🤖 **Multi-Agent AI System**: Specialized AI agents (Architect Prime, CodeWeaver, PixelForge, QualityGuard) working in parallel
- 📊 **Real-Time Project Tracking**: Live progress monitoring with task dependencies and completion percentages
- 🎯 **Game Template Library**: Pre-configured templates for various genres (RPG, Platformer, FPS, Strategy, etc.)
- 📁 **File System Browser**: Interactive explorer for generated game files with categorization
- 🎨 **Modern Gaming UI**: Dark theme with vibrant accents and smooth animations
- 📱 **Fully Responsive**: Optimized for desktop, tablet, and mobile devices
- ⚡ **Lightning Fast**: Server-side rendering with Astro for optimal performance
- 🔗 **CMS-Powered**: All content managed through Cosmic CMS

## Clone this Project

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=694b48856d538c4d2c70c6a8&clone_repository=694b4cad6d538c4d2c70c6f8)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "A website that can create  games using AI you give it a prompt and then it will create you a super detailed game Like super super detailed it'll go in create multiple files and then it'll have this thing called AI Agents where like different AI agents will do different tasks and it'll create super complicated video games for you like super super complicated it'll take your prompt and make it a reality no matter how complicated the prompt It's the most advanced AI game creator of all time"

### Code Generation Prompt

> "Set up an Astro website powered by my existing content"

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## 🛠️ Technologies Used

- **Astro** - Modern static site generator with partial hydration
- **TypeScript** - Type-safe JavaScript for robust code
- **Tailwind CSS** - Utility-first CSS framework for rapid UI development
- **Cosmic CMS** - Headless CMS for content management
- **Cosmic SDK** - Official JavaScript SDK for Cosmic API integration

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ or Bun runtime
- A Cosmic account with the Gamer Pro bucket
- Basic knowledge of Astro and TypeScript

### Installation

1. Clone this repository:
```bash
git clone <your-repo-url>
cd gamer-pro-astro
```

2. Install dependencies:
```bash
bun install
```

3. Create your environment variables file:
```bash
cp .env.example .env
```

4. Add your Cosmic credentials to `.env`:
```env
COSMIC_BUCKET_SLUG=gamer-pro-production
COSMIC_READ_KEY=your_read_key_here
COSMIC_WRITE_KEY=your_write_key_here
```

5. Start the development server:
```bash
bun run dev
```

6. Open your browser to `http://localhost:4321`

## 📚 Cosmic SDK Examples

### Fetching Game Projects

```typescript
import { cosmic } from '@/lib/cosmic'

// Get all active game projects with related data
const { objects: projects } = await cosmic.objects
  .find({
    type: 'game-projects'
  })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)
```

### Fetching AI Agents

```typescript
// Get all AI agents with their current tasks
const { objects: agents } = await cosmic.objects
  .find({
    type: 'ai-agents'
  })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)
```

### Fetching Project Tasks

```typescript
// Get tasks with dependencies
const { objects: tasks } = await cosmic.objects
  .find({
    type: 'project-tasks'
  })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)
```

## 🎨 Cosmic CMS Integration

This application uses the following Cosmic object types:

### Game Projects
Main project objects tracking game generation progress, active agents, tasks, and generated files.

### AI Agents
Specialized AI agents with different capabilities (System Architect, Code Generator, Art Creator, Testing & QA).

### Project Tasks
Individual tasks assigned to agents with dependencies, progress tracking, and status updates.

### Game Files
Generated files organized by type (source code, assets, configuration, documentation).

### Game Templates
Pre-configured templates for different game genres with recommended agents and feature sets.

## 🌐 Deployment Options

### Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone)

1. Click the deploy button above
2. Connect your GitHub repository
3. Add your environment variables:
   - `COSMIC_BUCKET_SLUG`
   - `COSMIC_READ_KEY`
   - `COSMIC_WRITE_KEY`
4. Deploy!

### Deploy to Netlify

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start)

1. Click the deploy button above
2. Connect your GitHub repository
3. Add your environment variables in Netlify's dashboard
4. Deploy!

### Environment Variables Setup

For production deployment, configure these environment variables in your hosting platform:

```env
COSMIC_BUCKET_SLUG=gamer-pro-production
COSMIC_READ_KEY=your_production_read_key
COSMIC_WRITE_KEY=your_production_write_key
```

## 📖 Documentation

- [Astro Documentation](https://docs.astro.build)
- [Cosmic Documentation](https://www.cosmicjs.com/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [TypeScript Documentation](https://www.typescriptlang.org/docs)

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.

<!-- README_END -->