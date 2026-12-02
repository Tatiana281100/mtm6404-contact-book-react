import { useState, useEffect } from 'react'
import { collection, query, onSnapshot, orderBy } from 'firebase/firestore'
import db from '../db.js'
import { Link } from 'react-router-dom'

function Contacts() {
    const [contacts, setContacts] = useState([])
    const [search, setSearch] = useState('')

    useEffect(() => {
        const q = query(
        collection(db, 'contacts'),
        orderBy('lastName')
    )
    
        const unsubscribe = onSnapshot(q, (snapshot) => {
            const data = []
        
            snapshot.forEach((doc) => data.push({
                id: doc.id,
                firstName: doc.data().firstName,
                lastName: doc.data().lastName,
                email: doc.data().email
            }))

            setContacts(data)
        })
        
        return unsubscribe
    }, [])

    function searchHandler(e) {
        setSearch(e.target.value)
    }

    function clearSearch() {
        setSearch('')
    }

    const filteredContacts = contacts.filter((contact) => {
        const fullName = contact.firstName + ' ' + contact.lastName

        return fullName.toLowerCase().includes(search.toLowerCase())
    })

    return (
        <section className="contacts-page">
        <h2>All Contacts</h2>

        <Link to="/add" className="add-contact-button">
            + Add New Contact
        </Link>

        <p className="contacts-count">
            {contacts.length} contacts in your notebook
        </p>

        <div className="search-section">
            <label htmlFor="search">
                Find someone
            </label>
            
            <input
                id="search"
                type="text"
                placeholder="Search by name..."
                value={search}
                onChange={searchHandler}
            />
            
            <button onClick={clearSearch}>
                Clear
            </button>
        </div>

        <p className="search-results">
            Showing {filteredContacts.length} of {contacts.length} contacts
        </p>

        {filteredContacts.length === 0 && (
            <div className="empty-state">
                <h3>No contacts found</h3>
                <p>Try searching for a different name.</p>
                <button onClick={clearSearch}>
                    Show all contacts
                </button>
            </div>
        )}
        
        <div className="contacts-list">
            {filteredContacts.map((contact) => (
                <article className="contact-card" key={contact.id}>
                    <h3>
                        <Link to={'/contacts/' + contact.id}>
                        {contact.firstName} {contact.lastName}
                        </Link>
                    </h3>
                    
                    <p>{contact.email}</p>
                </article>
            ))}
        </div>
    </section>
)}

export default Contacts