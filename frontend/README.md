# Sri Sai Krupa School - Frontend

React-based frontend application for Sri Sai Krupa Music Dance and Hobby School.

## Tech Stack

- **React 18** with TypeScript
- **Vite** - Lightning-fast build tool
- **Material UI (MUI)** - UI component library
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **React Hook Form** - Form handling

## Project Structure

```
src/
├── components/       # Reusable UI components
├── pages/           # Page components
├── contexts/        # React contexts (Auth, etc.)
├── hooks/           # Custom React hooks
├── services/        # API services
├── types/           # TypeScript type definitions
├── theme/           # MUI theme configuration
├── config/          # App configuration
└── utils/           # Utility functions
```

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Environment Variables

Create `.env.development` and `.env.production` files:

```env
VITE_API_BASE_URL=http://localhost:8080/api
VITE_APP_NAME=Sri Sai Krupa School
VITE_ENV=development
```

## Available Scripts

- `npm run dev` - Start development server (http://localhost:3000)
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Features

The homepage field note uses an original, locally bundled [dance and keyboard rehearsal illustration](./src/pages/rehearsal-room.svg); the login page keeps its guitar study.

The header and footer share the [school seal](./src/components/SchoolSeal.tsx), an arched dancer-and-strings stamp displayed beside the school name.

- ✅ User registration with course enrollment
- ✅ User and Admin authentication (JWT)
- All routes share a responsive typewriter-style school notebook layout with misty blue (`#e3e8e9`) and nude (`#bca88e`) accents. Reuse [NotebookPage](./src/components/NotebookPage.tsx) and the [shared notebook styles](./src/notebook.css) for new pages. Profile, My Courses, and Admin remain protected coming-soon pages.
- ✅ Home page with course showcase
- ✅ Responsive design with Material UI
- ✅ Protected routes for authenticated users
- ✅ Light theme optimized for traditional school

## Deployment to AWS S3

```bash
# Build the application
npm run build

# Upload dist/ folder to S3 bucket
aws s3 sync dist/ s3://your-bucket-name --delete

# Configure S3 bucket for static website hosting
# Set index.html as index document and error document
```

## API Integration

The frontend connects to the Spring Boot backend via REST API. All API calls are handled through:

- `src/services/apiClient.ts` - Axios instance with interceptors
- `src/services/authService.ts` - Authentication APIs
- `src/services/courseService.ts` - Course management APIs

## Architecture Highlights

- **Feature-based structure** - Organized by features, not file types
- **Custom hooks** - Reusable logic (useApi, useCourses, etc.)
- **Context API** - Global state management for auth
- **TypeScript** - Type-safe development
- **Path aliases** - Clean imports (@components, @services, etc.)

## License

Proprietary - Sri Sai Krupa School
