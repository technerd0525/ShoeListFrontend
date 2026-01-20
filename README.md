# Shoes Frontend

Built with React + Vite

## Setup Instructions

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file in the root directory (optional):
```bash
# On Windows (cmd):
copy env.example .env

# On Windows (PowerShell):
Copy-Item env.example .env

# On Linux/Mac:
cp env.example .env
```

Or manually create a `.env` file with this content:
```
VITE_API_URL=http://localhost:3001/api
```

3. Start the development server:
```bash
npm run dev
```

The app will open at `http://localhost:3000`

4. Build for production:
```bash
npm run build
```

5. Preview production build:
```bash
npm run preview
```

## Features

- User authentication (Login/Register)
- View list of shoes
- Add new shoes
- Delete shoes
- Clean and modern UI

## Environment Variables

- `VITE_API_URL` - Backend API URL (default: http://localhost:3001/api)

Note: Vite uses `VITE_` prefix for environment variables instead of `REACT_APP_`
