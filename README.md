## Dev Sandbox – Testing & AI Playground

This repository is a **sandbox project used only for experimenting**, especially with **AI-related tools and examples**, and for **demoing to developers how to implement features or use AI in their own projects**.

It is **not intended for production use**. Feel free to break things, try new ideas, and use it as a playground.

Under the hood it currently contains a minimal full-stack monorepo using **Angular (standalone, signals)** for the frontend and **NestJS** for the backend.

- **Client (Angular)**: `client` on port **4200**
- **Server (NestJS)**: `server` on port **3000**
- **API Global Prefix**: `/api`

### Prerequisites

- Node.js 18+ and npm

### Installation

From the repository root:

```bash
npm install
npm run install:all
```

This will install root dev tools and dependencies in both `server` and `client`.

### Running the Applications

- **Backend (NestJS)**:

```bash
npm run server
```

The API will be available at `http://localhost:3000/api/products`.

- **Frontend (Angular)**:

```bash
npm run client
```

The app will be available at `http://localhost:4200`.

- **Run both concurrently**:

```bash
npm run dev
```

### Project Structure

- `server`: NestJS backend
  - `src/app.module.ts`
  - `src/main.ts`
  - `src/products/products.module.ts`
  - `src/products/products.controller.ts`
  - `src/products/products.service.ts`
  - `src/products/interfaces/product.interface.ts`
- `client`: Angular frontend (standalone components, signals, Tailwind/SCSS styling)
  - `src/main.ts`
  - `src/app/product-list.component.ts`
  - `src/app/product.service.ts`
  - `src/styles.scss`

### Notes

- TypeScript is configured with **strict** mode in both projects.
- CORS is enabled in the NestJS app for `http://localhost:4200`.
- All API routes are prefixed with `/api`.

