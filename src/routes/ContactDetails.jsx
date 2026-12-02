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
                        id: document.id,
                        firstName: document.data().firstName,
                        lastName: document.data().lastName,
                        email: document.data().email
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
                <article className="contact-profile">
                    <span className="profile-label">
                        A little page about you
                    </span>

                    <div className="profile-avatar">
                        {contact.firstName[0]}{contact.lastName[0]}
                    </div>

                    <h2>
                        {contact.firstName} {contact.lastName}
                    </h2>

                    <div className="profile-information">
                        <div className="profile-field">
                            <h3>First Name</h3>
                            <p>{contact.firstName}</p>
                        </div>

                        <div className="profile-field">
                            <h3>Last Name</h3>
                            <p>{contact.lastName}</p>
                        </div>

                        <div className="profile-field">
                            <h3>Email Address</h3>
                            <p>{contact.email}</p>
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