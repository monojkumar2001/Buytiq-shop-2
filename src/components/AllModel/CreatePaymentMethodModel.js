import React, { useState } from 'react'
import toast from 'react-hot-toast'
import axios from 'axios'
import { mutate } from 'swr'
import { useAuth } from '@/hooks/auth'
import LayoutModal from './LayoutModal'
import { LuImagePlus } from 'react-icons/lu'
import { IoCloseSharp } from 'react-icons/io5'

const CreatePaymentMethodModel = () => {
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [errors, setErrors] = useState({})
    const { user } = useAuth({ middleware: 'auth' })
    const [preview, setPreview] = useState('')
    const [selectedFile, setSelectedFile] = useState(null)
    const [isCategoryStatus, setIsCategoryStatus] = useState(false)
    const [inputField, setInputField] = useState({ name: '' })
    const [loading, setLoading] = useState(false) // Loading state for the form submission
    const [progress, setProgress] = useState(0) // Progress state for the file upload

    const openModal = () => setIsModalOpen(true)
    const closeModal = () => setIsModalOpen(false)

    const handleCategoryStatus = () => {
        setIsCategoryStatus(prevStatus => !prevStatus)
    }

    const inputsHandler = e => {
        const { name, value } = e.target
        setInputField({ ...inputField, [name]: value })
        setErrors(prev => ({ ...prev, [name]: null }))
    }

    const handleImageChange = e => {
        const file = e.target.files[0]
        if (file) {
            setSelectedFile(file)
            setPreview(URL.createObjectURL(file))
            setErrors(prev => ({ ...prev, image: null }))
        }
    }

    const allInfoSubmit = async e => {
        e.preventDefault()

        setLoading(true) // Start loading
        setProgress(0) // Reset progress

        try {
            const formData = new FormData()
            formData.append('name', inputField.name)
            formData.append('user_id', user.id)
            // Append image file if selected
            if (selectedFile) {
                formData.append('image', selectedFile)
            }
            formData.append('status', isCategoryStatus ? 1 : 0)

            // Axios request with progress tracking
            const response = await axios.post(
                `${baseUri}/api/category/store`,
                formData,
                {
                    headers: {
                        'Content-Type': 'multipart/form-data',
                    },
                    onUploadProgress: progressEvent => {
                        if (progressEvent.total) {
                            setProgress(
                                Math.round(
                                    (progressEvent.loaded * 100) /
                                        progressEvent.total,
                                ),
                            )
                        }
                    },
                },
            )

            if (response.data.status === 200) {
                toast.success('Category created successfully!', {
                    duration: 4000,
                    position: 'top-right',
                })
                closeModal()
                setInputField({ name: '' })
                setPreview('')
                setSelectedFile(null)

                // Trigger SWR revalidation
                mutate(`${baseUri}/api/categories?user_id=${user.id}`)
            } else {
                toast.error(
                    response.data.message || 'Failed to create category.',
                    {
                        duration: 4000,
                        position: 'top-right',
                    },
                )
            }
        } catch (error) {
            if (error.response?.status === 422) {
                setErrors(error.response.data.errors || {})
            } else {
                toast.error(
                    error.response?.data?.message || 'An error occurred.',
                    {
                        duration: 4000,
                        position: 'top-right',
                    },
                )
            }
        } finally {
            setLoading(false) // Stop loading after the request completes
        }
    }

    return (
        <>
            <div
                onClick={openModal}
                className="custom-btn-alt create-category-btn">
                New Payment Account
            </div>
            <LayoutModal isOpen={isModalOpen} onClose={closeModal}>
                <div className="model-content-wrapper">
                    <form onSubmit={allInfoSubmit}>
                        <h1 className="model-item-title">
                            New Payment Account
                        </h1>
                        <div className="form-input-item mt-4">
                            <label htmlFor="name">Account Name</label>
                            <input
                                type="text"
                                name="name"
                                id="name"
                                onChange={inputsHandler}
                                value={inputField.name}
                                placeholder="Account Name"
                            />
                            {errors.name && (
                                <small className="text-danger text-start ">
                                    {errors.name[0]}
                                </small>
                            )}
                        </div>
                        <div className="form-input-item ">
                            <label htmlFor="name"> Account Logo</label>
                            <div className="product-upload-img">
                                <div className="upload-btn-wrapper">
                                    <button className="upload-btn">
                                        <span>
                                            <LuImagePlus />
                                        </span>
                                        Account Logo
                                    </button>
                                    <input
                                        type="file"
                                        name="image"
                                        accept="image/png, image/jpg, image/jpeg, image/svg+xml, image/webp"
                                        onChange={handleImageChange}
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
                            {errors.image && (
                                <small className="text-danger text-start">
                                    {errors.image[0]}
                                </small>
                            )}
                            <small
                                style={{ fontSize: '12px', textAlign: 'left' }}>
                                N.B: Recommended Image size is 200 x 200 pixels.
                            </small>
                        </div>
                        <div className="form-input-item">
                            <label htmlFor="name">Account Qr Code</label>
                            <div className="product-upload-img">
                                <div className="upload-btn-wrapper">
                                    <button className="upload-btn">
                                        <span>
                                            <LuImagePlus />
                                        </span>
                                        Account Qr Code
                                    </button>
                                    <input
                                        type="file"
                                        name="qr_code"
                                        accept="image/png, image/jpg, image/jpeg, image/svg+xml, image/webp"
                                        onChange={handleImageChange}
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
                            {errors.image && (
                                <small className="text-danger text-start">
                                    {errors.image[0]}
                                </small>
                            )}
                        </div>

                        <div className="form-input-item">
                            <label htmlFor="account_number">
                                Account Number
                            </label>
                            <input
                                type="text"
                                name="account_number"
                                id="account_number"
                                onChange={inputsHandler}
                                value={inputField.name}
                                placeholder="Account Number"
                            />
                            {errors.name && (
                                <small className="text-danger text-start ">
                                    {errors.name[0]}
                                </small>
                            )}
                        </div>
                        <div className="mt-3">
                            <p className="pb-2"> Status: </p>
                            <div className="d-flex align-items-center gap-2">
                                <label>
                                    <input
                                        type="checkbox"
                                        className="toggle-checkbox"
                                        checked={isCategoryStatus}
                                        onChange={handleCategoryStatus}
                                    />
                                    <span className="toggle"></span>
                                </label>
                                <span className="status-label">
                                    {isCategoryStatus
                                        ? '[Active]'
                                        : '[Inactive]'}
                                </span>
                            </div>
                        </div>

                        {loading && (
                            <div className="progress-wrapper">
                                <div
                                    className="progress-bar"
                                    style={{ width: `${progress}%` }}></div>
                                <small>Uploading... {progress}%</small>
                            </div>
                        )}

                        <div className="model-btn-items mt-3">
                            <button
                                className="custom-btn-alt"
                                type="submit"
                                disabled={loading}>
                                {loading ? 'Creating...' : 'Create'}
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

export default CreatePaymentMethodModel
