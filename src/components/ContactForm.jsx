import { useState } from 'react'
import { Link } from 'react-router-dom'
import AvatarPicker from './AvatarPicker'

function ContactForm(props) {
    const [firstName, setFirstName] = useState(props.contact.firstName || '')
    const [lastName, setLastName] = useState(props.contact.lastName || '')
    const [email, setEmail] = useState(props.contact.email || '')
    const [nickname, setNickname] = useState(props.contact.nickname || '')
    const [phone, setPhone] = useState(props.contact.phone || '')
    const [birthday, setBirthday] = useState(props.contact.birthday || '')
    const [category, setCategory] = useState(props.contact.category || 'Other')
    const [color, setColor] = useState(props.contact.color || 'cream')
    const [notes, setNotes] = useState(props.contact.notes || '')
    const [favorite, setFavorite] = useState(props.contact.favorite || false)
    const [avatar, setAvatar] = useState(props.contact.avatar || '')
    const [error, setError] = useState('')

    const categories = [
        'Friends',
        'Family',
        'College',
        'Work',
        'Other'
    ]

    const colors = [
        'cream',
        'pink',
        'lavender',
        'green',
        'blue',
        'yellow',
        'peach'
    ]

    function hasText(value) {
        for (let i = 0; i < value.length; i++) {
            if (value[i] !== ' ' && value[i] !== '\t') {
                return true
            }
        }

        return false
    }

    function formHandler(e) {
        e.preventDefault()
        setError('')

        if (!hasText(firstName) || !hasText(lastName)) {
            setError('Please enter a valid first and last name')
            return
        }

        props.onSave({
            firstName: firstName,
            lastName: lastName,
            email: email,
            nickname: nickname,
            phone: phone,
            birthday: birthday,
            category: category,
            color: color,
            notes: notes,
            favorite: favorite,
            avatar: avatar
        })
    }

    return (
        <form className="contact-form" onSubmit={formHandler}>

            <AvatarPicker
                avatar={avatar}
                onAvatarChange={setAvatar}
            />

            <div className="form-section">
                <h3>The little basics</h3>

                <div className="form-field">
                    <label htmlFor="firstName">First Name *</label>

                    <input
                        id="firstName"
                        type="text"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        placeholder="First name"
                        required
                    />
                </div>

                <div className="form-field">
                    <label htmlFor="lastName">Last Name *</label>

                    <input
                        id="lastName"
                        type="text"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        placeholder="Last name"
                        required
                    />
                </div>

                <div className="form-field">
                    <label htmlFor="nickname">Nickname</label>

                    <input
                        id="nickname"
                        type="text"
                        value={nickname}
                        onChange={(e) => setNickname(e.target.value)}
                        placeholder="A special little nickname"
                    />
                </div>
            </div>

            <div className="form-section">
                <h3>Let's stay connected</h3>

                <div className="form-field">
                    <label htmlFor="email">Email Address *</label>

                    <input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Email address"
                        required
                    />
                </div>

                <div className="form-field">
                    <label htmlFor="phone">Phone Number</label>

                    <input
                        id="phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Phone number"
                    />
                </div>
            </div>

            <div className="form-section">
                <h3>Little things to remember</h3>

                <div className="form-field">
                    <label htmlFor="birthday">Birthday</label>

                    <input
                        id="birthday"
                        type="date"
                        value={birthday}
                        onChange={(e) => setBirthday(e.target.value)}
                    />
                </div>

                <div className="form-field">
                    <label htmlFor="category">Category</label>

                    <select
                        id="category"
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                    >
                        {categories.map((item) => (
                            <option key={item} value={item}>
                                {item}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="form-field">
                    <label htmlFor="notes">Personal Notes</label>

                    <textarea
                        id="notes"
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Memories, little details and things worth remembering"
                        rows="5"
                    />
                </div>
            </div>

            <div className="form-section">
                <h3>Make it yours</h3>

                <div className="form-field">
                    <label>Card Color</label>

                    <div className="color-options">
                        {colors.map((item) => (
                            <button
                                key={item}
                                type="button"
                                className={color === item
                                    ? 'color-option color-' + item + ' selected'
                                    : 'color-option color-' + item}
                                onClick={() => setColor(item)}
                                aria-pressed={color === item}
                            >
                                {item}
                            </button>
                        ))}
                    </div>

                    <p>Selected color: {color}</p>
                </div>

                <div className="favorite-field">
                    <button
                        type="button"
                        className={favorite
                            ? 'favorite-toggle selected'
                            : 'favorite-toggle'}
                        onClick={() => setFavorite(!favorite)}
                        aria-pressed={favorite}
                    >
                        {favorite
                            ? '★ Favorite Contact'
                            : '☆ Add to Favorites'}
                    </button>
                </div>
            </div>

            <p className="required-note">
                * Required fields
            </p>

            {error && (
                <p className="form-error" role="alert">
                    {error}
                </p>
            )}

            <div className="form-actions">
                <button
                    type="submit"
                    disabled={props.saving}
                >
                    {props.saving ? 'Saving...' : props.buttonText}
                </button>

                <Link
                    className="cancel-button"
                    to={props.cancelPath}
                >
                    Cancel
                </Link>
            </div>

        </form>
    )
}

export default ContactForm