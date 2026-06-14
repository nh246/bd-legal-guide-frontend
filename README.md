# BD Legal Guide Frontend

This project is the frontend for the BD Legal Guide application.

## Features
- React + React Router setup
- Tailwind CSS styling
- Clerk authentication integration
- Admin / user dashboard pages

## Getting Started

### Install dependencies
npm install

### Run locally
npm start

The app will open in your browser at the local development URL shown by Create React App.

### Build for production
npm run build

## Deployment
This project is ready to deploy on Vercel.

1. Push this repository to GitHub.
2. Import the repository in Vercel.
3. Set the build command to `npm run build`.
4. Set the output directory to `build`.
5. Add the required environment variables, such as:
   - `REACT_APP_CLERK_PUBLISHABLE_KEY`

## Notes
- The app uses environment variables for sensitive configuration.
- Make sure you add your own Clerk publishable key before deploying.
