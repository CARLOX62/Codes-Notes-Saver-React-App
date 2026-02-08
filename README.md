# CodeNotes Saver React App

A modern, responsive web application for saving and managing code snippets and notes. Built with React, Redux Toolkit, and Tailwind CSS, this app allows users to create, edit, view, and share code pastes effortlessly.

## Features

- **Create Pastes**: Easily create new code snippets with titles and content.
- **Edit Pastes**: Update existing pastes directly from the home page.
- **View Pastes**: Read-only view for individual pastes.
- **Search Pastes**: Filter pastes by title for quick access.
- **Delete Pastes**: Remove unwanted pastes with a single click.
- **Copy to Clipboard**: Copy paste content or share links instantly.
- **Share Pastes**: Generate shareable links for individual pastes.
- **Responsive Design**: Optimized for desktop and mobile devices.
- **Toast Notifications**: User-friendly feedback for actions like copying and sharing.

## Tech Stack

- **Frontend**: React 19, React Router DOM
- **State Management**: Redux Toolkit
- **Styling**: Tailwind CSS
- **Build Tool**: Vite (with Rolldown)
- **Linting**: ESLint
- **Notifications**: React Toastify

## Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/CARLOX62/Codes-Notes-Saver-React-App.git
   cd codenotes-saver-react-app
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`.

## Usage

- **Home Page (/)**: Create new pastes or edit existing ones by appending `?pasteId=<id>` to the URL.
- **Pastes Page (/pastes)**: View all saved pastes, search by title, and perform actions like edit, view, delete, copy, or share.
- **View Paste (/pastes/:id)**: View a specific paste in read-only mode.

Note: This app uses local storage via Redux, so data persists only during the session. Refreshing the page will clear all pastes.

## Build for Production

To build the app for production:

```bash
npm run build
```

The built files will be in the `dist` directory, ready for deployment to any static hosting service like Vercel, Netlify, or GitHub Pages.

## Scripts

- `npm run dev`: Start the development server.
- `npm run build`: Build the app for production.
- `npm run preview`: Preview the production build locally.
- `npm run lint`: Run ESLint to check for code issues.

## Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository.
2. Create a new branch for your feature or bug fix.
3. Make your changes and commit them.
4. Push to your fork and submit a pull request.

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.

## Acknowledgments

- Built with [Vite](https://vitejs.dev/) for fast development.
- Styled with [Tailwind CSS](https://tailwindcss.com/) for modern UI.
- State managed with [Redux Toolkit](https://redux-toolkit.js.org/).
