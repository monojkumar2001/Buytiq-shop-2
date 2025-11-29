// /src/templates/template1/Layout.js
import Header from './Header' // Import Template 1 Header
import Footer from './Footer' // Import Template 1 Footer
import FooterMenu from '@/components/template1/FooterMenu'
import WhatsApp from './WhatsApp'
import { useState } from 'react'

const Layout = ({ children, shop, hideWhatsApp = false }) => {
    const [isAnyModalOpen, setIsAnyModalOpen] = useState(false)
    return (
        <div className="template-page">
            <Header shop={shop} />
            <main>{children}</main>

            <Footer shop={shop} />
            <FooterMenu shop={shop} onModalStateChange={setIsAnyModalOpen} />
            {!isAnyModalOpen && !hideWhatsApp && <WhatsApp shop={shop} />}
        </div>
    )
}

export default Layout
