import { useState, useEffect } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import { doc, getDoc, updateDoc } from 'firebase/firestore'
import ContactForm from '../components/ContactForm'
import db from '../db.js'

function EditContact() {
    const params = useParams()
    const navigate = useNavigate()

    const [contact, setContact] = useState(null)
    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)

    useEffect(() => {
        setLoading(true)

        getDoc(doc(db, 'contacts', params.id))
            .then((document) => {
                if (document.exists()) {
                    setContact(document.data())
                } else {
                    setContact(null)
                }

                setLoading(false)
            })
    }, [params.id])

    function editHandler(updatedContact) {
        setSaving(true)

        updateDoc(
            doc(db, 'contacts', params.id),
            updatedContact
        )
            .then(() => {
                navigate('/contacts/' + params.id)
            })
    }

    return (
        <section className="edit-contact-page">
            <Link
                className="back-link"
                to={'/contacts/' + params.id}
            >
                Back to contact
            </Link>

            {loading && (
                <p>Loading contact...</p>
            )}

            {!loading && !contact && (
                <div className="empty-state">
                    <h2>Contact not found</h2>

                    <Link to="/">
                        Back to all contacts
                    </Link>
                </div>
            )}

            {!loading && contact && (
                <div className="contact-form-card">
                    <span className="form-label">
                        A little change in your story
                    </span>

                    <h2>Edit Contact</h2>

                    <p>
                        People change and memories grow
                    </p>

                    <ContactForm
                        key={params.id}
                        contact={contact}
                        onSave={editHandler}
                        saving={saving}
                        buttonText="Save Changes"
                        cancelPath={'/contacts/' + params.id}
                    />

                    <p className="form-note">
                        A little room for change
                    </p>
                </div>
            )}
        </section>
    )
}

export default EditContact