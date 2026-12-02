import { useState, useEffect } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import { doc, getDoc, updateDoc } from 'firebase/firestore'
import db from '../db.js'

function EditContact() {
    const params = useParams()
    const navigate = useNavigate()

    const [firstName, setFirstName] = useState('')
    const [lastName, setLastName] = useState('')
    const [email, setEmail] = useState('')
    const [loading, setLoading] = useState(true)
    const [found, setFound] = useState(false)
    const [saving, setSaving] = useState(false)

    useEffect(() => {
        setLoading(true)

        getDoc(doc(db, 'contacts', params.id))
            .then((document) => {
                if (document.exists()) {
                    setFirstName(document.data().firstName)
                    setLastName(document.data().lastName)
                    setEmail(document.data().email)
                    setFound(true)
                } else {
                    setFound(false)
                }

                setLoading(false)
            })
    }, [params.id])

    function firstNameHandler(e) {
        setFirstName(e.target.value)
    }

    function lastNameHandler(e) {
        setLastName(e.target.value)
    }

    function emailHandler(e) {
        setEmail(e.target.value)
    }

    function editHandler(e) {
        e.preventDefault()
        setSaving(true)

        updateDoc(doc(db, 'contacts', params.id), {
            firstName: firstName,
            lastName: lastName,
            email: email
        })
            .then(() => {
                navigate('/contacts/' + params.id)
            })
    }

    return (
        <section className="edit-contact-page">
            <Link className="back-link" to={'/contacts/' + params.id}>
                Back to contact
            </Link>

            {loading && (
                <p>Loading contact...</p>
            )}

            {!loading && !found && (
                <div className="empty-state">
                    <h2>Contact not found</h2>

                    <Link to="/">
                        Back to all contacts
                    </Link>
                </div>
            )}

            {!loading && found && (
                <div className="contact-form-card">
                    <span className="form-label">
                        A little change in your story
                    </span>

                    <h2>Edit Contact</h2>

                    <p>
                        People change and memories grow
                    </p>

                    <form className="contact-form" onSubmit={editHandler}>
                        <div className="form-field">
                            <label htmlFor="firstName">
                                First Name
                            </label>

                            <input
                                id="firstName"
                                type="text"
                                value={firstName}
                                onChange={firstNameHandler}
                                required
                            />
                        </div>

                        <div className="form-field">
                            <label htmlFor="lastName">
                                Last Name
                            </label>

                            <input
                                id="lastName"
                                type="text"
                                value={lastName}
                                onChange={lastNameHandler}
                                required
                            />
                        </div>

                        <div className="form-field">
                            <label htmlFor="email">
                                Email Address
                            </label>

                            <input
                                id="email"
                                type="email"
                                value={email}
                                onChange={emailHandler}
                                required
                            />
                        </div>

                        <div className="form-actions">
                            <button type="submit" disabled={saving}>
                                {saving ? 'Saving...' : 'Save Changes'}
                            </button>

                            <Link
                                className="cancel-button"
                                to={'/contacts/' + params.id}
                            >
                                Cancel
                            </Link>
                        </div>
                    </form>

                    <p className="form-note">
                        A little room for change
                    </p>
                </div>
            )}
        </section>
    )
}

export default EditContact