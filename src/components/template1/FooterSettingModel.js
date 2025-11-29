import React, { useState } from 'react'
import { useRouter } from 'next/router'
import Link from 'next/link'
import { FaClosedCaptioning } from 'react-icons/fa'
import { IoMdClose } from 'react-icons/io'
const FooterSettingModel = ({ shop, isSettingOpen, closeModal }) => {
    if (!isSettingOpen) return null
    const router = useRouter()
    const handleOverlayClick = e => {
        if (e.target.classList.contains('modal-search-overlay')) {
            closeModal()
        }
    }
    const [activeLanguage, setActiveLanguage] = useState('en')

    const switchLanguage = lang => {
        if (typeof window.changeLanguage === 'function') {
            window.changeLanguage(lang)
            setActiveLanguage(lang)
        }
    }
    const handleSearchSubmit = e => {
        e.preventDefault()
        // Redirect to search page with the search query in the URL
        if (searchQuery) {
            router.push(`/store/${shop.shop_url}/search/${searchQuery}`)
        }
    }
    return (
        <>
            {isSettingOpen && (
                <div
                    className="modal-setting-overlay"
                    onClick={handleOverlayClick}>
                    <div
                        className="modal-setting-content"
                        onClick={e => e.stopPropagation()}>
                        <button className="setting-close-menu">
                            <IoMdClose onClick={closeModal} />
                        </button>
                        <h2>Setting</h2>
                        <ul className="setting-mobile-list">
                            <li>
                                <Link href={`/about`} onClick={closeModal}>
                                    About Us
                                </Link>
                            </li>

                            <li>
                                <Link href={`/blogs`} onClick={closeModal}>
                                    Blog
                                </Link>
                            </li>
                            <li>
                                <Link href={`/contact`} onClick={closeModal}>
                                    Contact Us
                                </Link>
                            </li>
                        </ul>
                        <div className="language-mobile-section">
                            <p>Language Setting</p>
                            <div className="language-dropdown-btn">
                                <button
                                    className={`language-btn ${
                                        activeLanguage === 'bn' ? 'active' : ''
                                    }`}
                                    onClick={() => switchLanguage('bn')}>
                                    বাংলা
                                </button>
                                <button
                                    className={`language-btn ${
                                        activeLanguage === 'en' ? 'active' : ''
                                    }`}
                                    onClick={() => switchLanguage('en')}>
                                    English
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}

export default FooterSettingModel
