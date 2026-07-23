# TaxFil Frontend

This is the frontend client for the **TaxFil** web application. It provides a premium, secure, and intuitive interface for Indian taxpayers to prepare their Income Tax Returns for AY 2026-27.

## Key Architecture

- **React + Vite**: Fast, modern frontend tooling.
- **Tailwind CSS**: Utility-first styling utilized heavily for glassmorphism, responsive layouts, and a clean "financial" aesthetic.
- **Hybrid UI Pattern**: A custom architectural pattern where all data entry screens support three modes simultaneously:
  - View/Imported mode (shows provenance badges like `Prefill JSON` or `Manual`)
  - Edit mode (to override imported values)
- **Component Driven**: Reusable components like `DocumentImport.tsx` handles drag-and-drop file uploads, PDF password unlocking flows, and API integration.

## Available Scripts

In the project directory, you can run:

### `npm install`
Installs all required dependencies.

### `npm run dev`
Runs the app in development mode.
Open [http://localhost:5173](http://localhost:5173) to view it in the browser.
The page will reload if you make edits.

### `npm run build`
Builds the app for production to the `dist` folder.
It correctly bundles React in production mode and optimizes the build for the best performance.

## Routing
- `/`: Onboarding screen (routes to `/login` if no active session)
- `/login`: PAN-based authentication
- `/wizard`: The ITR form recommendation questionnaire
- `/dashboard`: The main Filing Workspace containing Personal Info, Income Sources, and the Document Review screens.
