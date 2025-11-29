import { FaWhatsapp } from 'react-icons/fa'

function WhatsApp({ shop }) {
    return (
        <>
            {shop?.live_chat_whatsapp && (
                <div className="right-social-whatsapp right-dynamic-whatsapp">
                    <a
                        href={`https://wa.me/${shop?.live_chat_whatsapp}`}
                        className="social_link"
                        target="_blank"
                        rel="noopener noreferrer">
                        <FaWhatsapp />
                    </a>
                </div>
            )}
        </>
    )
}

export default WhatsApp
