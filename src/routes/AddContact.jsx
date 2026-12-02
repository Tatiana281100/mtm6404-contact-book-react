import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { collection, addDoc } from 'firebase/firestore'
import ContactForm from '../components/ContactForm'
import db from '../db.js'

function AddContact() {
    const navigate = useNavigate()
    const [saving, setSaving] = useState(false)

    function addHandler(contact) {
        setSaving(true)

        const c = collection(db, 'contacts')

        addDoc(c, contact)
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

                <ContactForm
                    contact={{}}
                    onSave={addHandler}
                    saving={saving}
                    buttonText="Save Contact"
                    cancelPath="/"
                />

                <p className="form-note">
                    Make room for new connections
                </p>
            </div>
        </section>
    )
}

export default AddContact