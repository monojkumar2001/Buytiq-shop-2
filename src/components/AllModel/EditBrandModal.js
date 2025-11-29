import React, { useState, useEffect } from 'react'
import LayoutModal from './LayoutModal'
import { FaRegEdit } from 'react-icons/fa'
import { LuImagePlus } from 'react-icons/lu'
import axios from 'axios'
import toast from 'react-hot-toast'
import { mutate } from 'swr' // Ensure mutate is imported correctly
import { IoCloseSharp } from 'react-icons/io5'

const EditBrandModal = ({ brandId, closeModal, user }) => {
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [brand, setBrand] = useState(null)
    const [preview, setPreview] = useState('')
    const [selectedFile, setSelectedFile] = useState(null)
    const [isUploading, setIsUploading] = useState(false) // For upload progress tracking
    const [uploadProgress, setUploadProgress] = useState(0) // Progress state

    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL

    // Initialize status properly after fetching Brand data
    const [isBrandStatus, setIsBrandStatus] = useState(false)

    useEffect(() => {
        if (brandId) {
            axios
                .get(`${baseUri}/api/brands/edit/${brandId}`)
                .then(response => {
                    const fetchedBrand = response.data.data
                    setBrand(fetchedBrand)
                    setIsBrandStatus(fetchedBrand.status)

                    if (fetchedBrand.image) {
                        setPreview(
                            `${baseUri}/${fetchedBrand.image}`, // Update image path
                        )
                    }
                })
                .catch(error => {
                    console.error('Error fetching brand:', error)
                })
        }
    }, [brandId, baseUri])

    const openModal = () => {
        setIsModalOpen(true)
    }

    const handleImageChange = e => {
        const file = e.target.files[0]
        if (file) {
            setSelectedFile(file)
            setPreview(URL.createObjectURL(file))
        }
    }

    const handleUpdate = async e => {
        e.preventDefault()

        if (!brand || !brand.name) {
            toast.error('Brand name is required.', {
                duration: 4000,
                position: 'top-right',
            })
            return
        }

        const formData = new FormData()
        formData.append('name', brand.name)
        formData.append('status', isBrandStatus ? 1 : 0)

        if (selectedFile) {
            formData.append('image', selectedFile)
        }

        try {
            setIsUploading(true) // Set upload state to true

            const response = await axios.post(
                `${baseUri}/api/brand/update/${brandId}`,
                formData,
                {
                    headers: { 'Content-Type': 'multipart/form-data' },
                    onUploadProgress: progressEvent => {
                        if (progressEvent.total) {
                            const percentCompleted = Math.round(
                                (progressEvent.loaded * 100) /
                                    progressEvent.total,
                            )
                            setUploadProgress(percentCompleted) // Update progress
                        }
                    },
                },
            )

            setIsUploading(false) // Reset upload state after response

            if (response.data.status === 200) {
                toast.success('Brand updated successfully.', {
                    duration: 4000,
                    position: 'top-right',
                })
                setIsModalOpen(false)
                closeModal()
                mutate(`${baseUri}/api/brands/${user?.id}`)
            } else {
                toast.error(
                    response.data.error || 'Failed to update the Brand.',
                    { duration: 4000, position: 'top-right' },
                )
            }
        } catch (error) {
            setIsUploading(false) // Reset upload state if error occurs
            console.error('Error updating Brand:', error)
            toast.error('An error occurred. Please try again.', {
                duration: 4000,
                position: 'top-right',
            })
        }
    }

    return (
        <>
            <div className="category-item-left" onClick={openModal}>
                <button className="category-edit-btn">
                    <FaRegEdit />
                </button>
            </div>
            <LayoutModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}>
                <div className="model-content-wrapper">
                    <form onSubmit={handleUpdate}>
                        <h1 className="model-item-title">Update Brand</h1>
                        {brand && (
                            <>
                                <div className="form-input-item mt-4">
                                    <div className="product-upload-img">
                                        <div className="upload-btn-wrapper">
                                            <button
                                                className="upload-btn"
                                                disabled={isUploading}>
                                                {' '}
                                                {/* Disable button if uploading */}
                                                <span>
                                                    <LuImagePlus />
                                                </span>
                                                Brand Image
                                            </button>
                                            <input
                                                type="file"
                                                name="image"
                                                accept="image/*"
                                                onChange={handleImageChange}
                                                disabled={isUploading} // Disable file input if uploading
                                            />
                                        </div>

                                        {preview && (
                                            <div className="uploaded-image-container">
                                                <div className="uploaded-image-container-img">
                                                    <img
                                                        src={preview}
                                                        alt="Selected Brand"
                                                    />
                                                </div>
                                                <button
                                                    onClick={() =>
                                                        setPreview('')
                                                    }
                                                    className="uploaded-image-remove">
                                                    <IoCloseSharp />
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                    <small>
                                        N.B: Recommended Image size is 120 x 120
                                        pixels.
                                    </small>
                                </div>
                                <div className="form-input-item">
                                    <label htmlFor="name">Brand Name</label>
                                    <input
                                        type="text"
                                        name="name"
                                        id="name"
                                        placeholder="Brand Name"
                                        value={brand.name}
                                        onChange={e =>
                                            setBrand({
                                                ...brand,
                                                name: e.target.value,
                                            })
                                        }
                                        required
                                    />
                                </div>
                                <div className="mt-3">
                                    <p className="pb-2"> Status: </p>
                                    <div className="d-flex align-items-center gap-2">
                                        <label>
                                            <input
                                                type="checkbox"
                                                className="toggle-checkbox"
                                                checked={isBrandStatus}
                                                onChange={() =>
                                                    setIsBrandStatus(
                                                        prevStatus =>
                                                            !prevStatus,
                                                    )
                                                }
                                            />
                                            <span className="toggle"></span>
                                        </label>
                                        <span className="status-label">
                                            {isBrandStatus
                                                ? '[Active]'
                                                : '[Inactive]'}
                                        </span>
                                    </div>
                                </div>

                                {/* Progress Bar */}
                                {isUploading && (
                                    <div className="progress-bar-container">
                                        <div
                                            className="progress-bar"
                                            style={{
                                                width: `${uploadProgress}%`,
                                            }}></div>
                                    </div>
                                )}
                            </>
                        )}
                        <div className="model-btn-items mt-3">
                            <button
                                type="submit"
                                className="custom-btn-alt"
                                disabled={isUploading}>
                                {' '}
                                {/* Disable submit button during upload */}
                                {isUploading ? 'Uploading...' : 'Update'}
                            </button>
                            <button
                                type="button"
                                className="close-button"
                                onClick={() => {
                                    setIsModalOpen(false)
                                    closeModal()
                                }}>
                                Cancel
                            </button>
                        </div>
                    </form>
                </div>
            </LayoutModal>
        </>
    )
}

export default EditBrandModal
