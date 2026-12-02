import { useState, useEffect } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import { doc, getDoc, deleteDoc } from 'firebase/firestore'
import db from '../db.js'

function ContactDetails() {
    const params = useParams()
    const navigate = useNavigate()

    const [contact, setContact] = useState(null)
    const [loading, setLoading] = useState(true)
    const [confirmDelete, setConfirmDelete] = useState(false)
    const [deleting, setDeleting] = useState(false)

    useEffect(() => {
        setLoading(true)
        setConfirmDelete(false)

        getDoc(doc(db, 'contacts', params.id))
            .then((document) => {
                if (document.exists()) {
                    setContact({
                        ...document.data(),
                        id: document.id
                    })
                } else {
                    setContact(null)
                }

                setLoading(false)
            })
    }, [params.id])

    function showDeleteConfirmation() {
        setConfirmDelete(true)
    }

    function cancelDelete() {
        setConfirmDelete(false)
    }

    function deleteHandler() {
        setDeleting(true)

        deleteDoc(doc(db, 'contacts', params.id))
            .then(() => {
                navigate('/')
            })
    }

    return (
        <section className="contact-details-page">
            <Link className="back-link" to="/">
                Back to all contacts
            </Link>

            {loading && (
                <p>Loading contact...</p>
            )}

            {!loading && !contact && (
                <div className="empty-state">
                    <h2>Contact not found</h2>

                    <p>
                        This contact is no longer in your notebook
                    </p>
                </div>
            )}

            {!loading && contact && (
                <article className={'contact-profile color-' + (contact.color || 'cream')}>

                    <span className="profile-label">
                        A little page about you
                    </span>

                    {contact.favorite && (
                        <div className="profile-favorite">
                            ★ Favorite Contact
                        </div>
                    )}

                    <div className="profile-polaroid">
                        <div className="profile-avatar">
                            {contact.avatar ? (
                                <img
                                    src={'/images/' + contact.avatar}
                                    alt={contact.firstName + ' ' + contact.lastName}
                                    className="avatar-image"
                                    width="180"
                                    height="180"
                                />
                            ) : (
                                <div className="profile-initials">
                                    {contact.firstName[0]}
                                    {contact.lastName[0]}
                                </div>
                            )}
                        </div>

                        <h2>
                            {contact.firstName} {contact.lastName}
                        </h2>

                        {contact.nickname && (
                            <p className="profile-nickname">
                                "{contact.nickname}"
                            </p>
                        )}

                        <span className="profile-category">
                            {contact.category || 'Other'}
                        </span>
                    </div>

                    <div className="profile-information">
                        <h3>The little basics</h3>

                        <div className="profile-field">
                            <h4>First Name</h4>
                            <p>{contact.firstName}</p>
                        </div>

                        <div className="profile-field">
                            <h4>Last Name</h4>
                            <p>{contact.lastName}</p>
                        </div>

                        <div className="profile-field">
                            <h4>Nickname</h4>
                            <p>{contact.nickname || 'Not added yet'}</p>
                        </div>
                    </div>

                    <div className="profile-information">
                        <h3>Let's stay connected</h3>

                        <div className="profile-field">
                            <h4>Email Address</h4>
                            <p>{contact.email}</p>
                        </div>

                        <div className="profile-field">
                            <h4>Phone Number</h4>
                            <p>{contact.phone || 'Not added yet'}</p>
                        </div>
                    </div>

                    <div className="profile-memories">
                        <h3>Little things to remember</h3>

                        <div className="birthday-card">
                            <span className="birthday-icon">
                                ♡
                            </span>

                            <h4>Birthday</h4>

                            <p>
                                {contact.birthday || 'Not added yet'}
                            </p>
                        </div>

                        <div className="profile-notes">
                            <h4>Personal Notes</h4>

                            <p>
                                {contact.notes || 'A little space for future memories'}
                            </p>
                        </div>
                    </div>

                    <div className="profile-personalization">
                        <h3>Made just for you</h3>

                        <div className="profile-field">
                            <h4>Card Color</h4>

                            <span className={'color-preview color-' + (contact.color || 'cream')}>
                                {contact.color || 'cream'}
                            </span>
                        </div>

                        <div className="profile-field">
                            <h4>Favorite Contact</h4>

                            <p>
                                {contact.favorite ? '★ Yes' : '☆ No'}
                            </p>
                        </div>
                    </div>

                    <div className="profile-actions">
                        <Link
                            className="edit-contact-button"
                            to={'/contacts/' + contact.id + '/edit'}
                        >
                            Edit Contact
                        </Link>

                        <button
                            className="delete-contact-button"
                            onClick={showDeleteConfirmation}
                            disabled={confirmDelete}
                        >
                            Delete Contact
                        </button>
                    </div>

                    {confirmDelete && (
                        <div className="delete-confirmation">
                            <h3>Remove this little page?</h3>

                            <p>
                                Are you sure you want to delete
                                {' '}{contact.firstName}
                                {' '}{contact.lastName}?
                            </p>

                            <p>
                                This action cannot be undone
                            </p>

                            <div className="confirmation-actions">
                                <button
                                    onClick={deleteHandler}
                                    disabled={deleting}
                                >
                                    {deleting ? 'Deleting...' : 'Yes, Delete'}
                                </button>

                                <button
                                    onClick={cancelDelete}
                                    disabled={deleting}
                                >
                                    Keep Contact
                                </button>
                            </div>
                        </div>
                    )}

                    <p className="profile-note">
                        Every connection has a story
                    </p>
                </article>
            )}
        </section>
    )
}

export default ContactDetails