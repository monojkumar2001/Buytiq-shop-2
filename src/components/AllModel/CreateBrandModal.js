import React, { useState } from 'react'
import toast from 'react-hot-toast'
import axios from 'axios'
import { mutate } from 'swr' // Ensure mutate is imported correctly
import { useAuth } from '@/hooks/auth'
import LayoutModal from './LayoutModal'
import { LuImagePlus } from 'react-icons/lu'
import { IoCloseSharp } from 'react-icons/io5'
import { useShop } from '@/hooks/ShopContext'

const CreateBrandModal = () => {
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL
    const [isModalOpen, setIsModalOpen] = useState(false)
    const { user } = useAuth({ middleware: 'auth' })
    const { shop } = useShop()

    const [preview, setPreview] = useState('')
    const [selectedFile, setSelectedFile] = useState(null)
    const [isUploading, setIsUploading] = useState(false) // For upload progress tracking
    const [uploadProgress, setUploadProgress] = useState(0) // Progress state
    const openModal = () => setIsModalOpen(true)
    const closeModal = () => setIsModalOpen(false)
    const [isBrandStatus, setIsBrandStatus] = useState(false)
    const handleBrandStatus = () => {
        setIsBrandStatus(prevStatus => !prevStatus)
    }
    const [inputField, setInputField] = useState({ name: '' })

    const inputsHandler = e => {
        const { name, value } = e.target
        setInputField({ ...inputField, [name]: value })
    }

    const handleImageChange = e => {
        const file = e.target.files[0]
        if (file) {
            setSelectedFile(file)
            setPreview(URL.createObjectURL(file))
        }
    }

    const allInfoSubmit = async e => {
        e.preventDefault()

        // Basic validation
        if (!inputField.name) {
            toast.error('Brand name is required', {
                duration: 4000,
                position: 'top-right',
            })
            return
        }

        try {
            const formData = new FormData()
            formData.append('name', inputField.name)
            formData.append('user_id', user.id)
            formData.append('shop_id', shop?.id)
            // Append image file if selected
            if (selectedFile) {
                formData.append('image', selectedFile)
            }
            formData.append('status', isBrandStatus ? 1 : 0)

            setIsUploading(true) // Set uploading state to true

            const response = await axios.post(
                `${baseUri}/api/brand/store`, // Ensure this matches your Laravel route
                formData,
                {
                    headers: {
                        'Content-Type': 'multipart/form-data',
                    },
                    onUploadProgress: progressEvent => {
                        if (progressEvent.total) {
                            const percentCompleted = Math.round(
                                (progressEvent.loaded * 100) /
                                    progressEvent.total,
                            )
                            setUploadProgress(percentCompleted) // Update progress state
                        }
                    },
                },
            )

            setIsUploading(false) // Reset upload state after response

            if (response.data.status === 200) {
                toast.success('Brand created successfully!', {
                    duration: 4000,
                    position: 'top-right',
                })
                closeModal()
                setInputField({ name: '' })
                setPreview('')
                setSelectedFile(null)

                // Trigger SWR revalidation
                mutate(`${baseUri}/api/brands/${user.id}`)
            } else {
                toast.error(
                    response.data.message || 'Failed to create Brand.',
                    {
                        duration: 4000,
                        position: 'top-right',
                    },
                )
            }
        } catch (error) {
            setIsUploading(false) // Reset upload state if error occurs
            toast.error(error.response?.data?.message || 'An error occurred.', {
                duration: 4000,
                position: 'top-right',
            })
        }
    }

    return (
        <>
            <div
                onClick={openModal}
                className="custom-btn-alt create-category-btn">
                New Brand
            </div>
            <LayoutModal isOpen={isModalOpen} onClose={closeModal}>
                <div className="model-content-wrapper">
                    <form onSubmit={allInfoSubmit}>
                        <h1 className="model-item-title">New Brand </h1>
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
                                        onChange={handleImageChange}
                                        disabled={isUploading} // Disable file input if uploading
                                    />
                                </div>

                                {preview && (
                                    <div className="uploaded-image-container">
                                        <div className="uploaded-image-container-img">
                                            <img
                                                src={preview}
                                                alt="Selected Product"
                                            />
                                        </div>
                                        <button
                                            onClick={() => setPreview('')}
                                            className="uploaded-image-remove">
                                            <IoCloseSharp />
                                        </button>
                                    </div>
                                )}
                            </div>
                            <small>
                                {' '}
                                N.B: Recommended Image size is 120 x 120 pixels.
                            </small>
                        </div>

                        <div className="form-input-item">
                            <label htmlFor="name">Brand Name</label>
                            <input
                                type="text"
                                name="name"
                                id="name"
                                onChange={inputsHandler}
                                value={inputField.name}
                                placeholder="Brand Name"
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
                                        onChange={handleBrandStatus}
                                    />
                                    <span className="toggle"></span>
                                </label>
                                <span className="status-label">
                                    {isBrandStatus ? '[Active]' : '[Inactive]'}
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

                        <div className="model-btn-items mt-3">
                            <button
                                className="custom-btn-alt"
                                type="submit"
                                disabled={isUploading}>
                                {' '}
                                {/* Disable submit button during upload */}
                                {isUploading ? 'Uploading...' : 'Create'}
                            </button>
                            <button
                                type="button"
                                className="close-button"
                                onClick={closeModal}>
                                Cancel
                            </button>
                        </div>
                    </form>
                </div>
            </LayoutModal>
        </>
    )
}

export default CreateBrandModal
