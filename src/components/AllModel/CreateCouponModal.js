import React, { useState } from 'react'
import toast from 'react-hot-toast'
import axios from 'axios'
import { mutate } from 'swr'
import { useAuth } from '@/hooks/auth'
import LayoutModal from './LayoutModal'
import { LuImagePlus } from 'react-icons/lu'
import { IoCloseSharp } from 'react-icons/io5'
import Select from 'react-select'

const CreateCouponModel = () => {
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [errors, setErrors] = useState({})
    const { user } = useAuth({ middleware: 'auth' })
    const [preview, setPreview] = useState('')
    const [selectedFile, setSelectedFile] = useState(null)
    const [isCouponStatus, setIsCouponStatus] = useState(false)
    const [loading, setLoading] = useState(false)
    const [progress, setProgress] = useState(0)

    const [inputField, setInputField] = useState({
        name: '',
        coupon_code: '',
        discount_type: '',
        discount_amount: '',
        minimum_amount: '',
        start_date: '',
        end_date: '',
    })

    const discountOptions = [
        { value: 'Percentage', label: 'Percentage' },
        { value: 'Cash', label: 'Cash' },
    ]

    const openModal = () => setIsModalOpen(true)
    const closeModal = () => setIsModalOpen(false)

    const handleCouponStatus = () => {
        setIsCouponStatus(prev => !prev)
    }

    const inputsHandler = e => {
        const { name, value } = e.target
        setInputField(prev => ({ ...prev, [name]: value }))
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

    const handleDiscountTypeChange = option => {
        setInputField(prev => ({
            ...prev,
            discount_type: option ? option.value : '',
        }))
        setErrors(prev => ({ ...prev, discount_type: null }))
    }

    const allInfoSubmit = async e => {
        e.preventDefault()

        setLoading(true)
        setProgress(0)

        try {
            const formData = new FormData()
            formData.append('name', inputField.name)
            formData.append('coupon_code', inputField.coupon_code)
            formData.append('discount_type', inputField.discount_type)
            formData.append('discount_amount', inputField.discount_amount)
            formData.append('minimum_amount', inputField.minimum_amount)
            formData.append('start_date', inputField.start_date)
            formData.append('end_date', inputField.end_date)
            formData.append('user_id', user.id)
            formData.append('status', isCouponStatus ? 1 : 0)

            if (selectedFile) {
                formData.append('image', selectedFile)
            }

            const response = await axios.post(
                `${baseUri}/api/Coupon/store`,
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
                toast.success('Coupon created successfully!', {
                    duration: 4000,
                    position: 'top-right',
                })

                closeModal()
                setInputField({
                    name: '',
                    coupon_code: '',
                    discount_type: '',
                    discount_amount: '',
                    minimum_amount: '',
                    start_date: '',
                    end_date: '',
                })
                setPreview('')
                setSelectedFile(null)
                setErrors({})

                mutate(`${baseUri}/api/coupons?user_id=${user.id}`)
            } else {
                toast.error(
                    response.data.message || 'Failed to create Coupon.',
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
            setLoading(false)
        }
    }

    return (
        <>
            <div
                onClick={openModal}
                className="custom-btn-alt create-category-btn">
                New Coupon
            </div>
            <LayoutModal isOpen={isModalOpen} onClose={closeModal}>
                <div className="custom-content-wrapper">
                    <form onSubmit={allInfoSubmit}>
                        <h1 className="custom-theme-title">New Coupon</h1>
                        <div className="form-input-item">
                            <div className="product-upload-img">
                                <label htmlFor="" className="pb-2">
                                    Coupon Image
                                </label>
                                <div className="upload-btn-wrapper">
                                    <button
                                        className="upload-btn"
                                        type="button">
                                        <span>
                                            <LuImagePlus />
                                        </span>
                                        Coupon Image
                                    </button>
                                    <input
                                        type="file"
                                        accept="image/*"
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
                                            onClick={() => {
                                                setPreview('')
                                                setSelectedFile(null)
                                            }}
                                            type="button"
                                            className="uploaded-image-remove">
                                            <IoCloseSharp />
                                        </button>
                                    </div>
                                )}
                            </div>
                            {errors.image && (
                                <small className="text-danger">
                                    {errors.image[0]}
                                </small>
                            )}
                            <small>
                                N.B: Recommended Image size is 120 x 120 pixels.
                            </small>
                        </div>

                        <div className="row">
                            <div className="col-lg-6">
                                <div className="form-input-item">
                                    <label>
                                        Name{' '}
                                        <span className="text-danger">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={inputField.name}
                                        onChange={inputsHandler}
                                        placeholder="Enter Name"
                                    />
                                    {errors.name && (
                                        <small className="text-danger">
                                            {errors.name[0]}
                                        </small>
                                    )}
                                </div>
                            </div>

                            <div className="col-lg-6">
                                <div className="form-input-item">
                                    <label>
                                        Coupon Code
                                        <span className="text-danger">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        name="coupon_code"
                                        value={inputField.coupon_code}
                                        onChange={inputsHandler}
                                        placeholder="Enter Coupon Code"
                                    />
                                    {errors.coupon_code && (
                                        <small className="text-danger">
                                            {errors.coupon_code[0]}
                                        </small>
                                    )}
                                </div>
                            </div>

                            <div className="col-lg-12">
                                <div className="form-input-item">
                                    <label>
                                        Discount Type{' '}
                                        <span className="text-danger">*</span>
                                    </label>
                                    <Select
                                        classNamePrefix="custom-select"
                                        options={discountOptions}
                                        placeholder="Select"
                                        isClearable
                                        value={discountOptions.find(
                                            opt =>
                                                opt.value ===
                                                inputField.discount_type,
                                        )}
                                        onChange={handleDiscountTypeChange}
                                    />
                                    {errors.discount_type && (
                                        <small className="text-danger">
                                            {errors.discount_type[0]}
                                        </small>
                                    )}
                                </div>
                            </div>

                            <div className="col-lg-6">
                                <div className="form-input-item">
                                    <label>
                                        Discount Amount{' '}
                                        <span className="text-danger">*</span>
                                    </label>
                                    <input
                                        type="number"
                                        name="discount_amount"
                                        value={inputField.discount_amount}
                                        onChange={inputsHandler}
                                        placeholder="Enter Discount Amount"
                                    />
                                    {errors.discount_amount && (
                                        <small className="text-danger">
                                            {errors.discount_amount[0]}
                                        </small>
                                    )}
                                </div>
                            </div>

                            <div className="col-lg-6">
                                <div className="form-input-item">
                                    <label>
                                        Minimum Amount{' '}
                                        <span className="text-danger">*</span>
                                    </label>
                                    <input
                                        type="number"
                                        name="minimum_amount"
                                        value={inputField.minimum_amount}
                                        onChange={inputsHandler}
                                        placeholder="Enter Minimum Amount"
                                    />
                                    {errors.minimum_amount && (
                                        <small className="text-danger">
                                            {errors.minimum_amount[0]}
                                        </small>
                                    )}
                                </div>
                            </div>

                            <div className="col-lg-6">
                                <div className="form-input-item">
                                    <label>
                                        Start Date Time{' '}
                                        <span className="text-danger">*</span>
                                    </label>
                                    <input
                                        type="datetime-local"
                                        name="start_date"
                                        value={inputField.start_date}
                                        onChange={inputsHandler}
                                    />
                                    {errors.start_date && (
                                        <small className="text-danger">
                                            {errors.start_date[0]}
                                        </small>
                                    )}
                                </div>
                            </div>

                            <div className="col-lg-6">
                                <div className="form-input-item">
                                    <label>
                                        End Date Time{' '}
                                        <span className="text-danger">*</span>
                                    </label>
                                    <input
                                        type="datetime-local"
                                        name="end_date"
                                        value={inputField.end_date}
                                        onChange={inputsHandler}
                                    />
                                    {errors.end_date && (
                                        <small className="text-danger">
                                            {errors.end_date[0]}
                                        </small>
                                    )}
                                </div>
                            </div>
                        </div>

                        <div className="mt-1">
                            <p className="pb-2">Status:</p>
                            <div className="d-flex align-items-center gap-2">
                                <label>
                                    <input
                                        type="checkbox"
                                        className="toggle-checkbox"
                                        checked={isCouponStatus}
                                        onChange={handleCouponStatus}
                                    />
                                    <span className="toggle"></span>
                                </label>
                                <span className="status-label">
                                    {isCouponStatus ? '[Active]' : '[Inactive]'}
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

export default CreateCouponModel
