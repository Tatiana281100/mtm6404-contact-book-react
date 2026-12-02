import { useState } from 'react'

function AvatarPicker(props) {
    const [category, setCategory] = useState('all')
    const [showGallery, setShowGallery] = useState(false)

    const men = []
    const women = []

    for (let i = 1; i <= 108; i++) {
        men.push('m' + i + '.jpeg')
        women.push('w' + i + '.jpeg')
    }

    const allAvatars = [...men, ...women]

    let visibleAvatars = allAvatars

    if (category === 'men') {
        visibleAvatars = men
    } else if (category === 'women') {
        visibleAvatars = women
    }

    function toggleGallery() {
        setShowGallery(!showGallery)
    }

    function selectAvatar(image) {
        props.onAvatarChange(image)
        setShowGallery(false)
    }

    return (
        <section className="avatar-picker">
            <h3>Choose a Profile Picture</h3>

            <p>
                A little face for every connection
            </p>

            <div className="avatar-preview">
                {props.avatar ? (
                    <img
                        src={'/images/' + props.avatar}
                        alt="Selected avatar"
                        className="avatar-image"
                        width="100"
                        height="100"
                    />
                ) : (
                    <div className="avatar-placeholder">
                        No avatar selected
                    </div>
                )}
            </div>

            <button
                type="button"
                onClick={toggleGallery}
            >
                {showGallery ? 'Close Gallery' : 'Choose Avatar'}
            </button>

            {showGallery && (
                <div className="avatar-gallery">
                    <h4>Find your little character</h4>

                    <p>
                        216 little personalities to choose from
                    </p>

                    <div className="avatar-filters">
                        <button
                            type="button"
                            className={category === 'all' ? 'active' : ''}
                            onClick={() => setCategory('all')}
                        >
                            All (216)
                        </button>

                        <button
                            type="button"
                            className={category === 'women' ? 'active' : ''}
                            onClick={() => setCategory('women')}
                        >
                            Women (108)
                        </button>

                        <button
                            type="button"
                            className={category === 'men' ? 'active' : ''}
                            onClick={() => setCategory('men')}
                        >
                            Men (108)
                        </button>
                    </div>

                    <p className="avatar-count">
                        Showing {visibleAvatars.length} avatars
                    </p>

                    <div className="avatar-grid">
                        {visibleAvatars.map((image) => (
                            <button
                                type="button"
                                key={image}
                                className={props.avatar === image
                                    ? 'avatar-option selected'
                                    : 'avatar-option'}
                                onClick={() => selectAvatar(image)}
                            >
                                <img
                                    src={'/images/' + image}
                                    alt={'Avatar ' + image}
                                    className="avatar-image"
                                    width="80"
                                    height="80"
                                    loading="lazy"
                                />

                                {props.avatar === image && (
                                    <span className="selected-label">
                                        Selected
                                    </span>
                                )}
                            </button>
                        ))}
                    </div>

                    <button
                        type="button"
                        className="initials-button"
                        onClick={() => selectAvatar('')}
                    >
                        Use Initials Instead
                    </button>
                </div>
            )}
        </section>
    )
}

export default AvatarPicker