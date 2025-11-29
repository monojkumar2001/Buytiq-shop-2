import React, { useState } from 'react'
import toast from 'react-hot-toast'
import axios from 'axios'
import { mutate } from 'swr'
import { useAuth } from '@/hooks/auth'
import LayoutModal from './LayoutModal'
import Select from 'react-select'

const RequestWithdrawModel = () => {
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL
    const { user } = useAuth({ middleware: 'auth' })

    const [isModalOpen, setIsModalOpen] = useState(false)
    const [inputField, setInputField] = useState({
        method: '',
        full_name: '',
        phone: '',
        amount: '',
        bank_name: '',
        account_number: '',
        account_holder_name: '',
        branch: '',
    })
    const [errors, setErrors] = useState({})
    const [loading, setLoading] = useState(false)

    const openModal = () => setIsModalOpen(true)
    const closeModal = () => setIsModalOpen(false)

    const methodOptions = [
        { value: 'bkash', label: 'bKash' },
        { value: 'nagad', label: 'Nagad' },
        { value: 'bank', label: 'Bank Transfer' },
    ]

    const inputsHandler = e => {
        const { name, value } = e.target
        setInputField(prev => ({ ...prev, [name]: value }))
        setErrors(prev => ({ ...prev, [name]: null }))
    }

    const handleSelectChange = selectedOption => {
        const selectedMethod = selectedOption ? selectedOption.value : ''

        // Reset conditional fields when switching method
        const cleanedFields =
            selectedMethod === 'bank'
                ? { phone: '' } // clear phone for bank
                : {
                      bank_name: '',
                      account_number: '',
                      account_holder_name: '',
                      branch: '',
                  }

        setInputField(prev => ({
            ...prev,
            method: selectedMethod,
            ...cleanedFields,
        }))
        setErrors({})
    }

    const submitWithdrawRequest = async e => {
        e.preventDefault()
        setLoading(true)

        try {
            const payload = {
                user_id: user.id,
                method: inputField.method,
                full_name: inputField.full_name,
                amount: inputField.amount,
            }

            if (inputField.method === 'bank') {
                payload.bank_name = inputField.bank_name
                payload.account_number = inputField.account_number
                payload.account_holder_name = inputField.account_holder_name
                payload.branch = inputField.branch
            } else {
                payload.phone = inputField.phone
            }

            const response = await axios.post(
                `${baseUri}/api/affiliate/withdraw`,
                payload,
            )

            if (response.data.status === 200) {
                toast.success('Withdraw request submitted!')
                closeModal()
                setInputField({
                    method: '',
                    full_name: '',
                    phone: '',
                    amount: '',
                    bank_name: '',
                    account_number: '',
                    account_holder_name: '',
                    branch: '',
                })
                mutate(`${baseUri}/api/affiliate/withdraws?user_id=${user.id}`)
            } else {
                toast.error(response.data.message || 'Request failed')
            }
        } catch (error) {
            if (error.response?.status === 422) {
                setErrors(error.response.data.errors || {})
            } else {
                toast.error('Something went wrong')
            }
        } finally {
            setLoading(false)
        }
    }

    return (
        <>
            <div
                onClick={openModal}
                className="custom-btn-alt create-request-btn">
                Request Withdraw
            </div>
            <LayoutModal isOpen={isModalOpen} onClose={closeModal}>
                <div className="model-content-wrapper">
                    <form onSubmit={submitWithdrawRequest}>
                        <h1 className="model-item-title">
                            Request Your Payment
                        </h1>

                        {/* Withdraw Method */}
                        <div className="form-input-item mt-4">
                            <label>
                                Choose Withdrawal Method{' '}
                                <span className="text-danger">*</span>
                            </label>
                            <Select
                                classNamePrefix="custom-select"
                                options={methodOptions}
                                placeholder="Select method"
                                isClearable
                                value={methodOptions.find(
                                    option =>
                                        option.value === inputField.method,
                                )}
                                onChange={handleSelectChange}
                            />
                            {errors.method && (
                                <p className="phone-number-text">
                                    {errors.method[0]}
                                </p>
                            )}
                        </div>

                        {/* Full Name */}
                        <div className="form-input-item">
                            <label>Full Name</label>
                            <input
                                type="text"
                                name="full_name"
                                value={inputField.full_name}
                                onChange={inputsHandler}
                                placeholder="Your full name"
                            />
                            {errors.full_name && (
                                <small className="text-danger">
                                    {errors.full_name[0]}
                                </small>
                            )}
                        </div>

                        {/* Phone Number (only for bkash/nagad) */}
                        {inputField.method !== 'bank' && (
                            <div className="form-input-item">
                                <label>Mobile Number</label>
                                <input
                                    type="text"
                                    name="phone"
                                    value={inputField.phone}
                                    onChange={inputsHandler}
                                    placeholder="e.g., 01XXXXXXXXX"
                                />
                                {errors.phone && (
                                    <small className="text-danger">
                                        {errors.phone[0]}
                                    </small>
                                )}
                            </div>
                        )}

                        {/* Withdraw Amount */}
                        <div className="form-input-item">
                            <label>Amount to Withdraw</label>
                            <input
                                type="number"
                                name="amount"
                                value={inputField.amount}
                                onChange={inputsHandler}
                                placeholder="Min 500 BDT"
                            />
                            {errors.amount && (
                                <small className="text-danger">
                                    {errors.amount[0]}
                                </small>
                            )}
                        </div>

                        {/* Bank Fields (only if bank is selected) */}
                        {inputField.method === 'bank' && (
                            <>
                                <div className="form-input-item">
                                    <label>Bank Name</label>
                                    <input
                                        type="text"
                                        name="bank_name"
                                        value={inputField.bank_name}
                                        onChange={inputsHandler}
                                        placeholder="e.g., Bank Name"
                                    />
                                    {errors.bank_name && (
                                        <small className="text-danger">
                                            {errors.bank_name[0]}
                                        </small>
                                    )}
                                </div>

                                <div className="form-input-item">
                                    <label>Account Number</label>
                                    <input
                                        type="text"
                                        name="account_number"
                                        value={inputField.account_number}
                                        onChange={inputsHandler}
                                        placeholder="e.g., 123456789012"
                                    />
                                    {errors.account_number && (
                                        <small className="text-danger">
                                            {errors.account_number[0]}
                                        </small>
                                    )}
                                </div>

                                <div className="form-input-item">
                                    <label>Account Holder Name</label>
                                    <input
                                        type="text"
                                        name="account_holder_name"
                                        value={inputField.account_holder_name}
                                        onChange={inputsHandler}
                                        placeholder="e.g., Holder Name"
                                    />
                                    {errors.account_holder_name && (
                                        <small className="text-danger">
                                            {errors.account_holder_name[0]}
                                        </small>
                                    )}
                                </div>

                                <div className="form-input-item">
                                    <label>Branch</label>
                                    <input
                                        type="text"
                                        name="branch"
                                        value={inputField.branch}
                                        onChange={inputsHandler}
                                        placeholder="e.g., Branch Name"
                                    />
                                    {errors.branch && (
                                        <small className="text-danger">
                                            {errors.branch[0]}
                                        </small>
                                    )}
                                </div>
                            </>
                        )}

                        <div className="model-btn-items mt-3">
                            <button
                                className="custom-btn-alt"
                                type="submit"
                                disabled={loading}>
                                {loading ? 'Submitting...' : 'Submit'}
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

export default RequestWithdrawModel
