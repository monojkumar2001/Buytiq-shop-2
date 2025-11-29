import { MdLocalPhone, MdLocationOn, MdMail } from 'react-icons/md'
import Layout from './Layout' // Adjust path as per your file structure
import ContactForm from '@/components/template1/ContactForm/ContactForm'
import { useRouter } from 'next/router'
import Head from 'next/head'

const ContactUsPage = ({ shop }) => {
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL
    const router = useRouter()
    const baseFontUri =
        typeof window !== 'undefined' ? window.location.origin : ''

    // Check if router is ready (Fix Static Build issue)
    if (!router.isReady) {
        return <div>Loading...</div>
    }

    // Ensure shop is not undefined
    const shopData = shop || {}
    // Dynamic Meta Tags
    const metaTitle = `${shopData?.name} - Contact Us | Get in Touch`
    const metaDescription = `Reach out to ${shopData?.name} for any questions or concerns. Use our contact form or reach us through email and phone for assistance.`
    const metaKeywords = `contact us, ${shopData?.name}, customer support, contact form, inquiries, phone, email, get in touch`

    return (
        <Layout shop={shopData}>
            <Head>
                <title>
                    {shop?.meta_title
                        ? `${shop?.meta_title} - Your Shop on BuyTiq`
                        : 'BuyTiq'}
                </title>
                <meta property="og:site_name" content="BuyTiq" />
                <meta
                    name="google-site-verification"
                    content="WjLWyjryf6y_7lzImaVsvu4CF7xc-qDidzIKD47dmVo"
                />
                <meta property="og:type" content="website" />
                <meta
                    property="og:url"
                    content={`https://${shop?.shop_domain}/contact`}
                />
                <link
                    rel="canonical"
                    href={`https://${shop?.shop_domain}/contact`}
                />
                <meta
                    name="description"
                    content={
                        shop?.meta_description ||
                        'Discover the best products on this BuyTiq store, shop now for great deals!'
                    }
                />
                <meta
                    property="og:description"
                    content={
                        shop?.meta_description ||
                        'Discover the best products on this BuyTiq store, shop now for great deals!'
                    }
                />
                <meta
                    property="og:title"
                    content={`${
                        shop?.meta_title || 'BuyTiq'
                    } - Your Shop on BuyTiq`}
                />
                <meta
                    property="og:image"
                    content={
                        `${baseUri}/${shop?.meta_image}` ||
                        '/assets/img/meta/1.jpg'
                    }
                />
                <meta
                    property="image"
                    content={
                        `${baseUri}/${shop?.meta_image}` ||
                        '/assets/img/meta/1.jpg'
                    }
                />
                <meta
                    name="keywords"
                    content={
                        shop?.meta_keyword ||
                        'online shopping, ecommerce, products, deals, sale, shop, BuyTiq, store'
                    }
                />
                <meta name="robots" content="index, follow" />
                <link
                    rel="icon"
                    type="image/png"
                    href={`${baseUri}/${shop?.fav_icon || shop?.logo}`}
                />
            </Head>

            <div className="dynamic-page">
                <div className="dynamice-contact-page cpt-7 cpb-6">
                    <div className="container">
                        <div className="dynamice-contact-header">
                            <h1>Contact Us</h1>
                            <p>Keep in touch with us</p>
                        </div>
                        <div className="dynamic-contact-wrapper">
                            <div className="row">
                                <div className="col-lg-6 col-md-12">
                                    <div className="dynamic-contact-left">
                                        <div className="contact-left-header">
                                            <h3>Contact Information</h3>
                                            <p>
                                                We are here to assist you. If
                                                you have any questions or need
                                                support, feel free to reach out
                                                to us using the contact details
                                                below or via the contact form on
                                                this page.
                                            </p>
                                        </div>
                                        <div className="dynamic-contact-info">
                                            <ul>
                                                {shopData?.address && (
                                                    <li>
                                                        <div className="footer-icons">
                                                            <span>
                                                                <MdLocationOn />
                                                            </span>
                                                        </div>
                                                        <div className="dynamic-contact-address-text">
                                                            <p>Location</p>
                                                            <span>
                                                                {
                                                                    shopData?.address
                                                                }
                                                            </span>
                                                        </div>
                                                    </li>
                                                )}
                                                {shopData?.number && (
                                                    <li>
                                                        <div className="footer-icons">
                                                            <span>
                                                                <MdLocalPhone />
                                                            </span>
                                                        </div>
                                                        <div className="dynamic-contact-address-text">
                                                            <p>Phone</p>
                                                            <a
                                                                href={`tel:${shopData?.number}`}>
                                                                {
                                                                    shopData?.number
                                                                }
                                                            </a>
                                                        </div>
                                                    </li>
                                                )}
                                                {shopData?.email && (
                                                    <li>
                                                        <div className="footer-icons">
                                                            <MdMail />
                                                        </div>
                                                        <div className="dynamic-contact-address-text">
                                                            <p>Email</p>
                                                            <a
                                                                href={`mailto:${shopData?.email}`}>
                                                                {
                                                                    shopData?.email
                                                                }
                                                            </a>
                                                        </div>
                                                    </li>
                                                )}
                                            </ul>
                                        </div>
                                        {/* <div className="map-container">
                                            <iframe
                                                width="100%"
                                                height="300"
                                                frameBorder="0"
                                                scrolling="no"
                                                marginHeight="0"
                                                marginWidth="0"
                                                src={`https://www.google.com/maps/embed/v1/place?key=YOUR_GOOGLE_MAPS_API_KEY&q=${encodeURIComponent(
                                                    shopData?.address,
                                                )}`}></iframe>
                                        </div> */}
                                    </div>
                                </div>
                                <div className="col-lg-6 col-md-12">
                                    <div className="dynamic-contact-right">
                                        <div className="contact-left-header">
                                            <h3>Got Any Questions?</h3>
                                            <p>
                                                Use the form below to get in
                                                touch with our sales team. We
                                                are happy to help you with any
                                                inquiries or assistance you may
                                                need regarding our products or
                                                services.
                                            </p>
                                        </div>
                                        <ContactForm shop={shopData} />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    )
}

export default ContactUsPage
