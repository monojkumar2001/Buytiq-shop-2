import React, { useState } from 'react'
import Image from 'next/image'
import { FaRegPlayCircle } from 'react-icons/fa'
import LayoutModal from '../AllModel/LayoutModal'
import { IoMdClose } from 'react-icons/io'
import { CgArrowTopRightO } from 'react-icons/cg'

const LandingProductViewVideo = () => {
    const [isModalOpen, setIsModalOpen] = useState(false)

    return (
        <div className="landing-video">
            <div className="container">
                <h2 className="video-title">Feature Product Video</h2>
                <div className="video-wrapper">
                    <div className="custom-video-wrapper">
                        <iframe
                            className="custom-video-item"
                            src="https://www.youtube.com/embed/ueMNqdB1QIE?autoplay=1"
                            title="YouTube video player"
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen></iframe>
                    </div>
                    <div className="mt-4">
                        <button className="custom-btn-alt custom-btn-buy">
                            Buy Now
                            <span className="ms-2">
                                <CgArrowTopRightO />
                            </span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default LandingProductViewVideo
