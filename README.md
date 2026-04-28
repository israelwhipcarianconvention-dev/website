# Acro Convation React Website

This project is a React-based site for the Acro Convation event, including:

- A main page with event and competition data
- A clearing payments page with Israeli payment methods simulated in the UI

## Setup

1. Run `npm install`
2. Run `npm run dev`
3. Open the local Vite URL shown in the terminal

## Backend server

This project includes a Node.js backend for registration storage and MySQL persistence.

1. Copy `server/.env.example` to `server/.env` and update the database credentials.
2. Install server dependencies with `cd server && npm install`.
3. Start the backend using `cd server && npm run dev` or `npm start`.
4. The frontend sends registration requests to `/api/register` and the Vite dev server proxies them to the backend.

## Files

- `index.html` - React entry point
- `src/main.jsx` - app bootstrap
- `src/App.jsx` - page routing and layout
- `src/pages/AllData.jsx` - main event data page
- `src/pages/ClearingPayments.jsx` - payment clearing page
- `src/data/paymentMethods.js` - Israeli payment method definitions
- `styles.css` - global styling

## Notes

This is a static frontend demo. The payment page uses local state to simulate payment selection and confirmation for Israeli payment methods such as Paybox, Bit, bank transfer, and local card networks.
