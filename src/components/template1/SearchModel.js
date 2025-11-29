import React, { useState } from 'react'
import { FaSearch } from 'react-icons/fa'
import { IoCloseSharp } from 'react-icons/io5'
import { useRouter } from 'next/router'
const SearchModel = ({ shop, isOpen, closeModal }) => {
    if (!isOpen) return null
    const [searchQuery, setSearchQuery] = useState('')
    const router = useRouter()
    const handleOverlayClick = e => {
        if (e.target.classList.contains('modal-search-overlay')) {
            closeModal()
        }
    }

    const handleSearchSubmit = e => {
        e.preventDefault()
        // Redirect to search page with the search query in the URL
        if (searchQuery) {
            router.push(`/search/${searchQuery}`)
        }
    }
    return (
        <>
            {isOpen && (
                <div
                    onClick={handleOverlayClick}
                    className={`modal-search-overlay`}>
                    <div
                        className="modal-search-content"
                        onClick={e => e.stopPropagation()}>
                        <h2>Search Product</h2>
                        <div className="header-search header-search-extended header-search-visible header-search-no-round">
                            <button className="search-toggle" role="button">
                                <FaSearch />
                            </button>
                            <form onSubmit={handleSearchSubmit} method="get">
                                <div className="header-search-wrapper search-wrapper-wide">
                                    <input
                                        type="search"
                                        className="form-control"
                                        name="search"
                                        id="search"
                                        value={searchQuery}
                                        onChange={e =>
                                            setSearchQuery(e.target.value)
                                        }
                                        placeholder="Search product ..."
                                        required
                                    />
                                    <button
                                        className="search-btn"
                                        type="submit">
                                        <FaSearch />
                                    </button>
                                </div>
                            </form>
                        </div>
                        {/* <button onClick={closeModal} className="filter-close">
                            <IoCloseSharp />
                        </button> */}
                    </div>
                </div>
            )}
        </>
    )
}

export default SearchModel
