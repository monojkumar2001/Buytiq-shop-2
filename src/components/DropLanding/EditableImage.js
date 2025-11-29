// components/EditableImage.js
import React, { useRef } from 'react'
import { BiSolidEdit } from 'react-icons/bi'

const EditableImage = ({
    src,
    onChange,
    alt,
    width = '100%',
    height = ' 100%',
    className = '',
    isViewMode = false,
}) => {
    const fileInputRef = useRef()

    const handleFileChange = e => {
        const file = e.target.files[0]
        if (file) {
            const reader = new FileReader()
            reader.onloadend = () => {
                onChange(reader.result) // base64 image
            }
            reader.readAsDataURL(file)
        }
    }

    return (
        <div
            className="position-relative d-inline-block"
            style={{ cursor: isViewMode ? 'default' : 'pointer' }}
            onClick={() => {
                if (!isViewMode) {
                    fileInputRef.current.click()
                }
            }}>
            <img
                src={src}
                alt={alt}
                width={width}
                height={height}
                // style={style}
                className={className}
            />
            {!isViewMode && (
                <>
                    <input
                        type="file"
                        accept="image/*"
                        ref={fileInputRef}
                        onChange={handleFileChange}
                        className="d-none"
                    />

                    <div className="edit-image-upload">
                        <BiSolidEdit />
                    </div>
                </>
            )}
        </div>
    )
}

export default EditableImage
