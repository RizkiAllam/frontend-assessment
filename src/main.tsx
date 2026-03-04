import React from 'react';
import ReactDOM from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import FilterPage, { filterLoader } from './FilterPage';
import './index.css';

// Configure application routing with data loaders
const router = createBrowserRouter([
  {
    path: "/",
    element: <FilterPage />,
    // Attach loader to fetch initial region data before rendering
    loader: filterLoader,
  },
]);

// Bootstrap the React application
ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>,
);
