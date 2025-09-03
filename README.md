# OrangeX Universe - Next.js Landing Page

This is a modern and visually rich landing page for a fictional cryptocurrency trading platform, "OrangeX Universe". The project is built with Next.js and features a variety of modern web technologies to create an engaging and immersive user experience.

## Project Structure

The project follows a standard Next.js App Router structure:

```
.
├── public/               # Static assets
├── src/
│   ├── app/              # Main application folder for App Router
│   │   ├── globals.css   # Global styles
│   │   ├── layout.tsx    # Root layout
│   │   └── page.tsx      # Main landing page
│   ├── components/
│   │   ├── layout/       # Header and Footer components
│   │   ├── sections/     # Components for each section of the landing page
│   │   ├── three/        # Three.js 3D components
│   │   └── ui/           # Reusable UI components (from ShadCN)
│   ├── hooks/            # Custom React hooks
│   └── lib/              # Utility functions
├── package.json          # Project dependencies and scripts
├── next.config.ts        # Next.js configuration
├── tailwind.config.ts    # Tailwind CSS configuration
└── tsconfig.json         # TypeScript configuration
```

## Tools and Frameworks

- **Framework:** [Next.js](https://nextjs.org/) (using the App Router)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **UI Components:** [ShadCN/UI](https://ui.shadcn.com/)
- **3D Graphics:** [Three.js](https://threejs.org/)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Linting & Formatting:** ESLint and Prettier (integrated with Next.js)

## Getting Started

To run the project locally, follow these steps:

### 1. Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later recommended)
- [npm](https://www.npmjs.com/) or [Yarn](https://yarnpkg.com/)

### 2. Installation

Clone the repository and install the dependencies:

```bash
git clone <repository-url>
cd <project-directory>
npm install
```

### 3. Running the Development Server

Start the local development server:

```bash
npm run dev
```

The application will be available at [http://localhost:9002](http://localhost:9002).

### 4. Building for Production

To create a production-ready build, run:

```bash
npm run build
```

This will generate an optimized version of the application in the `.next` directory.

### 5. Running in Production Mode

To start the application in production mode, run:

```bash
npm run start
```

This will serve the production build of the application.
