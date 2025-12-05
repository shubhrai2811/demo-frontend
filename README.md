# 🚀 Nebula - Next.js Demo App

A stunning, modern Next.js demo application featuring glassmorphism design, smooth animations, and Docker support.

![Next.js](https://img.shields.io/badge/Next.js-14+-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5+-blue?style=flat-square&logo=typescript)
![Docker](https://img.shields.io/badge/Docker-Ready-2496ED?style=flat-square&logo=docker)

## ✨ Features

- **Modern Dark Theme** - Sleek dark mode with vibrant accent colors
- **Glassmorphism Effects** - Beautiful frosted glass UI elements
- **Animated Backgrounds** - Smooth gradient blob animations
- **Fully Responsive** - Looks great on all devices
- **TypeScript** - Full type safety
- **Docker Ready** - Production-ready containerization

---

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** 18.17 or later - [Download](https://nodejs.org/)
- **npm** (comes with Node.js)
- **Docker** (optional) - [Download](https://www.docker.com/products/docker-desktop/)

---

## 🛠️ Getting Started

### Option 1: Local Development

1. **Clone the repository** (if applicable):
   ```bash
   git clone <repository-url>
   cd demo-app
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

The page auto-updates as you edit files.

---

### Option 2: Docker Deployment

1. **Build and run with Docker Compose** (recommended):
   ```bash
   docker compose up --build
   ```

2. **Or build manually with Docker**:
   ```bash
   # Build the image
   docker build -t nebula-app .

   # Run the container
   docker run -p 3000:3000 nebula-app
   ```

3. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

4. **Stop the container**:
   ```bash
   docker compose down
   ```

---

## 📁 Project Structure

```
demo-app/
├── src/
│   ├── app/
│   │   ├── about/
│   │   │   └── page.tsx      # About page
│   │   ├── globals.css       # Global styles & theme
│   │   ├── layout.tsx        # Root layout
│   │   └── page.tsx          # Home page
│   └── components/
│       └── Navbar.tsx        # Navigation component
├── public/                   # Static assets
├── Dockerfile               # Docker configuration
├── docker-compose.yml       # Docker Compose config
└── package.json
```

---

## 🎨 Customization

### Colors & Theme

Edit `src/app/globals.css` to customize:

```css
:root {
  --accent-primary: #6366f1;    /* Primary accent */
  --accent-secondary: #8b5cf6;  /* Secondary accent */
  --accent-tertiary: #ec4899;   /* Third accent */
}
```

### Adding New Pages

Create a new folder in `src/app/` with a `page.tsx` file:

```bash
src/app/contact/page.tsx  →  /contact
src/app/blog/page.tsx     →  /blog
```

---

## 📜 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |

---

## 🐳 Docker Commands

| Command | Description |
|---------|-------------|
| `docker compose up --build` | Build and start container |
| `docker compose up -d` | Start in background |
| `docker compose down` | Stop container |
| `docker compose logs -f` | View logs |

---

## 📄 License

MIT License - feel free to use this for your own projects!

---

Built with ❤️ using Next.js
