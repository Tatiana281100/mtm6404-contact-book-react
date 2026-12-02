import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import App from './App'
import Contacts from './routes/Contacts'
import ContactDetails from './routes/ContactDetails'
import AddContact from './routes/AddContact'
import EditContact from './routes/EditContact'
import './index.css'

const router = createBrowserRouter([
    {
        path: '/',
        element: <App />,
        children: [
            {
                path: '/',
                element: <Contacts />
            },
            {
                path: '/contacts/:id',
                element: <ContactDetails />
            },
            {
                path: '/add',
                element: <AddContact />
            },
            {
                path: '/contacts/:id/edit',
                element: <EditContact />
            }
        ]
    }
])

ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
        <RouterProvider router={router} />
    </React.StrictMode>
)