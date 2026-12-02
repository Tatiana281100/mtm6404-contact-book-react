import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
    collection,
    query,
    onSnapshot,
    orderBy,
    doc,
    updateDoc
} from 'firebase/firestore'
import db from '../db.js'

function Contacts() {
    const [contacts, setContacts] = useState([])
    const [search, setSearch] = useState('')
    const [category, setCategory] = useState('All')
    const [sortOrder, setSortOrder] = useState('lastName-asc')
    const [view, setView] = useState('cards')
    const [loading, setLoading] = useState(true)

    const categories = [
        'All',
        'Favorites',
        'Friends',
        'Family',
        'College',
        'Work',
        'Other'
    ]

    useEffect(() => {
        const q = query(
            collection(db, 'contacts'),
            orderBy('lastName')
        )

        const unsubscribe = onSnapshot(q, (snapshot) => {
            const data = []

            snapshot.forEach((document) => {
                data.push({
                    ...document.data(),
                    id: document.id
                })
            })

            setContacts(data)
            setLoading(false)
        })

        return unsubscribe
    }, [])

    function searchHandler(e) {
        setSearch(e.target.value)
    }

    function sortHandler(e) {
        setSortOrder(e.target.value)
    }

    function clearSearch() {
        setSearch('')
    }

    function resetFilters() {
        setSearch('')
        setCategory('All')
        setSortOrder('lastName-asc')
    }

    function favoriteHandler(contact) {
        updateDoc(doc(db, 'contacts', contact.id), {
            favorite: !contact.favorite
        })
    }

    const favoriteContacts = contacts.filter(
        (contact) => contact.favorite
    )

    const friends = contacts.filter(
        (contact) => contact.category === 'Friends'
    )

    const family = contacts.filter(
        (contact) => contact.category === 'Family'
    )

    const college = contacts.filter(
        (contact) => contact.category === 'College'
    )

    const work = contacts.filter(
        (contact) => contact.category === 'Work'
    )

    const filteredContacts = contacts.filter((contact) => {
        const fullName = contact.firstName + ' ' + contact.lastName
        const nickname = contact.nickname || ''
        const contactCategory = contact.category || 'Other'

        const matchesSearch =
            fullName.toLowerCase().includes(search.toLowerCase()) ||
            nickname.toLowerCase().includes(search.toLowerCase())

        let matchesCategory = true

        if (category === 'Favorites') {
            matchesCategory = contact.favorite === true
        } else if (category !== 'All') {
            matchesCategory = contactCategory === category
        }

        return matchesSearch && matchesCategory
    })

    filteredContacts.sort((a, b) => {
        let first = a.lastName.toLowerCase()
        let second = b.lastName.toLowerCase()

        if (
            sortOrder === 'firstName-asc' ||
            sortOrder === 'firstName-desc'
        ) {
            first = a.firstName.toLowerCase()
            second = b.firstName.toLowerCase()
        }

        if (
            sortOrder === 'lastName-desc' ||
            sortOrder === 'firstName-desc'
        ) {
            if (first < second) {
                return 1
            } else if (first > second) {
                return -1
            }
        } else {
            if (first < second) {
                return -1
            } else if (first > second) {
                return 1
            }
        }

        return 0
    })

    return (
        <section className="contacts-page">

            <div className="contacts-heading">
                <span className="section-label">
                    My little collection of people
                </span>

                <h2>All Contacts</h2>

                <p>
                    A notebook full of little connections
                </p>

                <Link
                    to="/add"
                    className="add-contact-button"
                >
                    + Add New Contact
                </Link>
            </div>

            <section className="notebook-statistics">
                <h3>My Notebook in Numbers</h3>

                <div className="statistics-grid">

                    <button
                        type="button"
                        className="stat-card stat-total"
                        onClick={() => setCategory('All')}
                    >
                        <span className="stat-icon">♡</span>
                        <strong>{contacts.length}</strong>
                        <span>Contacts</span>
                    </button>

                    <button
                        type="button"
                        className="stat-card stat-favorites"
                        onClick={() => setCategory('Favorites')}
                    >
                        <span className="stat-icon">★</span>
                        <strong>{favoriteContacts.length}</strong>
                        <span>Favorites</span>
                    </button>

                    <button
                        type="button"
                        className="stat-card stat-friends"
                        onClick={() => setCategory('Friends')}
                    >
                        <span className="stat-icon">✿</span>
                        <strong>{friends.length}</strong>
                        <span>Friends</span>
                    </button>

                    <button
                        type="button"
                        className="stat-card stat-family"
                        onClick={() => setCategory('Family')}
                    >
                        <span className="stat-icon">♥</span>
                        <strong>{family.length}</strong>
                        <span>Family</span>
                    </button>

                    <button
                        type="button"
                        className="stat-card stat-college"
                        onClick={() => setCategory('College')}
                    >
                        <span className="stat-icon">✎</span>
                        <strong>{college.length}</strong>
                        <span>College</span>
                    </button>

                    <button
                        type="button"
                        className="stat-card stat-work"
                        onClick={() => setCategory('Work')}
                    >
                        <span className="stat-icon">✦</span>
                        <strong>{work.length}</strong>
                        <span>Work</span>
                    </button>

                </div>
            </section>

            <section className="contacts-controls">

                <div className="search-section">
                    <label htmlFor="search">
                        Find someone
                    </label>

                    <input
                        id="search"
                        type="text"
                        placeholder="Search by name or nickname..."
                        value={search}
                        onChange={searchHandler}
                    />

                    <button
                        type="button"
                        onClick={clearSearch}
                    >
                        Clear
                    </button>
                </div>

                <div className="category-section">
                    <h3>Little Circles</h3>

                    <div className="category-tabs">
                        {categories.map((item) => (
                            <button
                                type="button"
                                key={item}
                                className={category === item
                                    ? 'category-tab active'
                                    : 'category-tab'}
                                onClick={() => setCategory(item)}
                                aria-pressed={category === item}
                            >
                                {item === 'Favorites'
                                    ? '★ Favorites'
                                    : item}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="display-controls">

                    <div className="sort-section">
                        <label htmlFor="sortOrder">
                            Sort by
                        </label>

                        <select
                            id="sortOrder"
                            value={sortOrder}
                            onChange={sortHandler}
                        >
                            <option value="lastName-asc">
                                Last Name A-Z
                            </option>

                            <option value="lastName-desc">
                                Last Name Z-A
                            </option>

                            <option value="firstName-asc">
                                First Name A-Z
                            </option>

                            <option value="firstName-desc">
                                First Name Z-A
                            </option>
                        </select>
                    </div>

                    <div className="view-section">
                        <span>View</span>

                        <button
                            type="button"
                            className={view === 'cards' ? 'active' : ''}
                            onClick={() => setView('cards')}
                            aria-pressed={view === 'cards'}
                        >
                            Polaroids
                        </button>

                        <button
                            type="button"
                            className={view === 'list' ? 'active' : ''}
                            onClick={() => setView('list')}
                            aria-pressed={view === 'list'}
                        >
                            List
                        </button>
                    </div>

                    <button
                        type="button"
                        className="reset-filters-button"
                        onClick={resetFilters}
                    >
                        Reset Filters
                    </button>

                </div>

            </section>

            {loading && (
                <p className="loading-message">
                    Opening your little notebook...
                </p>
            )}

            {!loading && (
                <div className="results-heading">
                    <p className="search-results">
                        Showing {filteredContacts.length} of
                        {' '}{contacts.length} contacts
                    </p>

                    <span className="current-category">
                        {category}
                    </span>
                </div>
            )}

            {!loading && filteredContacts.length === 0 && (
                <div className="empty-state">
                    <span className="empty-icon">♡</span>

                    <h3>No contacts found</h3>

                    <p>
                        Try a different search or category
                    </p>

                    <button
                        type="button"
                        onClick={resetFilters}
                    >
                        Show All Contacts
                    </button>

                    <Link to="/add">
                        Add a New Contact
                    </Link>
                </div>
            )}

            <div className={'contacts-list view-' + view}>

                {filteredContacts.map((contact) => (
                    <article
                        className={'contact-card color-' + (contact.color || 'cream')}
                        key={contact.id}
                    >

                        <button
                            type="button"
                            className={contact.favorite
                                ? 'card-favorite selected'
                                : 'card-favorite'}
                            onClick={() => favoriteHandler(contact)}
                            aria-label={contact.favorite
                                ? 'Remove from favorites'
                                : 'Add to favorites'}
                            aria-pressed={contact.favorite === true}
                        >
                            {contact.favorite ? '★' : '☆'}
                        </button>

                        <Link
                            className="contact-photo-link"
                            to={'/contacts/' + contact.id}
                        >
                            <div className="contact-photo">

                                {contact.avatar ? (
                                    <img
                                        src={'/images/' + contact.avatar}
                                        alt={contact.firstName + ' ' + contact.lastName}
                                        className="avatar-image"
                                        width="140"
                                        height="140"
                                        loading="lazy"
                                    />
                                ) : (
                                    <div className="contact-initials">
                                        {contact.firstName[0]}
                                        {contact.lastName[0]}
                                    </div>
                                )}

                            </div>
                        </Link>

                        <div className="contact-card-information">

                            <span className="contact-category">
                                {contact.category || 'Other'}
                            </span>

                            <h3>
                                <Link to={'/contacts/' + contact.id}>
                                    {contact.firstName}
                                    {' '}{contact.lastName}
                                </Link>
                            </h3>

                            {contact.nickname && (
                                <p className="contact-nickname">
                                    "{contact.nickname}"
                                </p>
                            )}

                            <p className="contact-email">
                                {contact.email}
                            </p>

                            {contact.phone && (
                                <p className="contact-phone">
                                    {contact.phone}
                                </p>
                            )}

                            {contact.birthday && (
                                <p className="contact-birthday">
                                    ♡ {contact.birthday}
                                </p>
                            )}

                            <div className="card-actions">
                                <Link
                                    className="view-contact-link"
                                    to={'/contacts/' + contact.id}
                                >
                                    View Contact
                                </Link>

                                <Link
                                    className="quick-edit-link"
                                    to={'/contacts/' + contact.id + '/edit'}
                                >
                                    Edit
                                </Link>
                            </div>

                        </div>

                    </article>
                ))}

            </div>

            <div className="contacts-bottom-note">
                <span>✿ ♡ ★ ♡ ✿</span>

                <p>
                    Collect moments, not just names
                </p>
            </div>

        </section>
    )
}

export default Contacts