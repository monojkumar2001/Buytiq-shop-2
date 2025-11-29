import React, { useState } from 'react'

const EditableLink = ({
    text,
    href,
    className = '',
    onTextChange,
    onHrefChange,
    isViewMode = false,
    children,
    ...props
}) => {
    const [isEditing, setIsEditing] = useState(false)
    const [editText, setEditText] = useState(text)
    const [editHref, setEditHref] = useState(href)

    const handleTextClick = e => {
        if (isViewMode) return
        e.preventDefault()
        setIsEditing(true)
    }

    const handleSave = () => {
        if (onTextChange && editText !== text) {
            onTextChange(editText)
        }
        if (onHrefChange && editHref !== href) {
            onHrefChange(editHref)
        }
        setIsEditing(false)
    }

    const handleKeyPress = e => {
        if (e.key === 'Enter') handleSave()
    }

    if (isViewMode) {
        return (
            <a href={href} className={className} {...props}>
                {children || text}
            </a>
        )
    }

    return (
        <div className="editable-link">
            {isEditing ? (
                <div className="d-flex flex-column gap-2">
                    <input
                        type="text"
                        value={editText}
                        onChange={e => setEditText(e.target.value)}
                        onKeyPress={handleKeyPress}
                        className="form-control form-control-sm"
                        placeholder="Button text..."
                        autoFocus
                    />
                    <input
                        type="url"
                        value={editHref}
                        onChange={e => setEditHref(e.target.value)}
                        onKeyPress={handleKeyPress}
                        className="form-control form-control-sm"
                        placeholder="Button link (URL)..."
                    />
                    <button
                        className="btn btn-primary btn-sm align-self-start"
                        onClick={handleSave}>
                        Save
                    </button>
                </div>
            ) : (
                <a
                    href={href}
                    className={className}
                    onClick={handleTextClick}
                    {...props}>
                    {children || text}
                </a>
            )}
        </div>
    )
}

export default EditableLink
