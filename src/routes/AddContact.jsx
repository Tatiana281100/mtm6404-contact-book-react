import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { collection, addDoc } from 'firebase/firestore'
import db from '../db.js'

function AddContact() {
    const navigate = useNavigate()

    const [firstName, setFirstName] = useState('')
    const [lastName, setLastName] = useState('')
    const [email, setEmail] = useState('')
    const [saving, setSaving] = useState(false)

    function firstNameHandler(e) {
        setFirstName(e.target.value)
    }

    function lastNameHandler(e) {
        setLastName(e.target.value)
    }

    function emailHandler(e) {
        setEmail(e.target.value)
    }

    function addHandler(e) {
        e.preventDefault()
        setSaving(true)

        const c = collection(db, 'contacts')

        addDoc(c, {
            firstName: firstName,
            lastName: lastName,
            email: email
        })
            .then((document) => {
                navigate('/contacts/' + document.id)
            })
    }

    return (
        <section className="add-contact-page">
            <Link className="back-link" to="/">
                Back to all contacts
            </Link>

            <div className="contact-form-card">
                <span className="form-label">
                    A new page in your story
                </span>

                <h2>Add a New Contact</h2>

                <p>
                    Every friendship starts somewhere
                </p>

                <form className="contact-form" onSubmit={addHandler}>

                    <div className="form-field">
                        <label htmlFor="firstName">First Name</label>

                        <input
                            id="firstName"
                            type="text"
                            placeholder="Enter first name"
                            value={firstName}
                            onChange={firstNameHandler}
                            required
                        />
                    </div>

                    <div className="form-field">
                        <label htmlFor="lastName">Last Name</label>

                        <input
                            id="lastName"
                            type="text"
                            placeholder="Enter last name"
                            value={lastName}
                            onChange={lastNameHandler}
                            required
                        />
                    </div>

                    <div className="form-field">
                        <label htmlFor="email">Email Address</label>

                        <input
                            id="email"
                            type="email"
                            placeholder="Enter email address"
                            value={email}
                            onChange={emailHandler}
                            required
                        />
                    </div>

                    <div className="form-actions">
                        <button type="submit" disabled={saving}>
                            {saving ? 'Saving...' : 'Save Contact'}
                        </button>

                        <Link to="/" className="cancel-button">
                            Cancel
                        </Link>
                    </div>

                </form>

                <p className="form-note">
                    Make room for new connections
                </p>
            </div>
        </section>
    )
}

export default AddContact