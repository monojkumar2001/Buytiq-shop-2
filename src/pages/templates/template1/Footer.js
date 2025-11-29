import React from 'react'
import { MdLocationOn, MdMail, MdLocalPhone } from 'react-icons/md'
import {
    FaDiscord,
    FaFacebook,
    FaInstagram,
    FaLinkedin,
    FaTelegram,
    FaTiktok,
    FaTwitter,
    FaWhatsapp,
    FaYoutube,
} from 'react-icons/fa'
import { IoMdSend } from 'react-icons/io'
import Link from 'next/link'
const Footer = ({ shop }) => {
    return (
        <>
            <section className="dynamic-footer cpt-7">
                <div className="container">
                    <div className="row">
                        <div className="col-md-3">
                            <div className="dynamic-footer-item-1 dynamic-footer-item">
                                <h2>Exclusive</h2>
                                <h4>Subscribe</h4>
                                <form action="">
                                    <div className="footer-input">
                                        <label htmlFor="">
                                            Get 10% off your first order
                                        </label>
                                        <div className="footer-email-item">
                                            <input
                                                type="text"
                                                placeholder="Enter your email"
                                            />
                                            <button>
                                                <IoMdSend />
                                            </button>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>
                        <div className="col-md-3">
                            <div className="dynamic-footer-item">
                                <h4>Support</h4>
                                <ul>
                                    {shop?.address && (
                                        <li>
                                            <span className="footer-icon">
                                                <MdLocationOn />
                                            </span>
                                            <span>{shop?.address}</span>
                                        </li>
                                    )}
                                    {shop?.number && (
                                        <li>
                                            <span className="footer-icon">
                                                <MdLocalPhone />
                                            </span>
                                            <a href={`tel:${shop?.number}`}>
                                                {shop?.number}
                                            </a>
                                        </li>
                                    )}
                                    {shop?.email && (
                                        <li>
                                            <span className="footer-icon">
                                                <MdMail />
                                            </span>
                                            <a href={`mailto:${shop?.email}`}>
                                                {shop?.email}
                                            </a>
                                        </li>
                                    )}
                                </ul>
                            </div>
                        </div>
                        <div className="col-md-3">
                            <div className="dynamic-footer-item">
                                <h4>Quick Link</h4>
                                <ul>
                                    <li>
                                        <Link
                                            href={`/about`}>
                                            About Us
                                        </Link>
                                    </li>
                                    <li>
                                        <Link
                                            href={`/privacy-policy`}>
                                            Privacy Policy
                                        </Link>
                                    </li>
                                    <li>
                                        <Link
                                            href={`/terms`}>
                                            Terms And Conditions
                                        </Link>
                                    </li>
                                    <li>
                                        <Link
                                            href={`/cancellation`}>
                                            Return and Cancellation Policy
                                        </Link>
                                    </li>
                                    <li>
                                        <Link
                                            href={`/contact`}>
                                            Contact Us
                                        </Link>
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <div className="col-md-3">
                            <div className="dynamic-footer-item">
                                <h4>FolLow Us</h4>
                                <ul>
                                    {shop?.facebook && (
                                        <li className="dynamic-social-item">
                                            <a
                                                href={shop?.facebook}
                                                target="_blank"
                                                rel="noopener noreferrer">
                                                <span className="footer-icon">
                                                    <FaFacebook />
                                                </span>
                                                <span>Facebook</span>
                                            </a>
                                        </li>
                                    )}

                                    {shop?.instagram && (
                                        <li className="dynamic-social-item">
                                            <a
                                                href={shop?.instagram}
                                                target="_blank"
                                                rel="noopener noreferrer">
                                                <span className="footer-icon">
                                                    <FaInstagram />
                                                </span>
                                                <span>Instagram</span>
                                            </a>
                                        </li>
                                    )}
                                    {shop?.linkedin && (
                                        <li className="dynamic-social-item">
                                            <a
                                                href={shop?.linkedin}
                                                target="_blank"
                                                rel="noopener noreferrer">
                                                <span className="footer-icon">
                                                    <FaLinkedin />
                                                </span>
                                                <span>Linkedin</span>
                                            </a>
                                        </li>
                                    )}
                                    {shop?.youtube && (
                                        <li className="dynamic-social-item">
                                            <a
                                                href={shop?.youtube}
                                                target="_blank"
                                                rel="noopener noreferrer">
                                                <span className="footer-icon">
                                                    <FaYoutube />
                                                </span>
                                                <span>YouTube</span>
                                            </a>
                                        </li>
                                    )}
                                    {shop?.tiktok && (
                                        <li className="dynamic-social-item">
                                            <a
                                                href={shop?.tiktok}
                                                target="_blank"
                                                rel="noopener noreferrer">
                                                <span className="footer-icon">
                                                    <FaTiktok />
                                                </span>
                                                <span>TikTok</span>
                                            </a>
                                        </li>
                                    )}
                                    {shop?.discord && (
                                        <li className="dynamic-social-item">
                                            <a
                                                href={shop?.discord}
                                                target="_blank"
                                                rel="noopener noreferrer">
                                                <span className="footer-icon">
                                                    <FaDiscord />
                                                </span>
                                                <span>Discord</span>
                                            </a>
                                        </li>
                                    )}
                                    {shop?.telegram && (
                                        <li className="dynamic-social-item">
                                            <a
                                                href={shop?.telegram}
                                                target="_blank"
                                                rel="noopener noreferrer">
                                                <span className="footer-icon">
                                                    <FaTelegram />
                                                </span>
                                                <span>Telegram</span>
                                            </a>
                                        </li>
                                    )}
                                    {shop?.whatsapp && (
                                        <li className="dynamic-social-item">
                                            <a
                                                href={shop?.whatsapp}
                                                target="_blank"
                                                rel="noopener noreferrer">
                                                <span className="footer-icon">
                                                    <FaWhatsapp />
                                                </span>
                                                <span>WhatsApp</span>
                                            </a>
                                        </li>
                                    )}
                                </ul>
                            </div>
                        </div>
                    </div>
                    <div className="dynamic-copy-text">
                        <p>
                            © {new Date().getFullYear()} {shop?.name}. All
                            Rights Reserved
                        </p>
                        <p>
                            Design And Developed By{' '}
                            <a
                                href="https://buytiq.com"
                                target="_blank"
                                rel="noopener noreferrer">
                                BuyTiq
                            </a>
                        </p>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Footer
