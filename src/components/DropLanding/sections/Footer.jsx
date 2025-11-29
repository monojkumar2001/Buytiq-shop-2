import { useShop } from '@/hooks/ShopContext'
import EditableImage from '../EditableImage'
import EditableText from '../EditableText'
import EditableLink from '../EditableLink'
import Link from 'next/link'
import { useRouter } from 'next/router'

export default function FooterSection({ data, onUpdate, isViewMode = false }) {
    const { shop } = useShop()
    const router = useRouter()
    const { slug } = router.query
    const baseFontUri =
        typeof window !== 'undefined' ? window.location.origin : ''

    const shopLink = shop?.shop_domain
        ? `https://${shop.shop_domain}`
        : `${baseFontUri}/store/${shop?.shop_url}`
    return (
        <footer
            className=" text-light py-5 position-relative"
            style={{
                backgroundColor: data?.color, // fallback color
                transition: 'background-color 0.3s ease',
            }}>
            {!isViewMode && (
                <div className="d-flex align-items-center footer-color-wrapper gap-2">
                    <label htmlFor="" className="seclection-footer-text">
                        background Color :
                    </label>
                    <input
                        className="seclection-color-picker footer-color-picker"
                        type="color"
                        value={data?.color || '#000000'}
                        onChange={e =>
                            onUpdate({
                                color: e.target.value,
                            })
                        }
                    />
                </div>
            )}
            <div className="container">
                <div className="row">
                    <div className="col-md-4 pb-lg-0 pb-4 ">
                        {/* <EditableImage
                            src={
                                data.image ||
                                'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=600'
                            }
                            onChange={image => onUpdate({ image })}
                            alt="Hero"
                            className=" footer-landing-logo"
                            isViewMode={isViewMode}
                        /> */}
                        {isViewMode ? (
                            <Link href={`${slug}`} legacyBehavior>
                                <a>
                                    <EditableImage
                                        src={
                                            data.image ||
                                            'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=600'
                                        }
                                        alt="Logo"
                                        className="footer-landing-logo"
                                        isViewMode={true}
                                    />
                                </a>
                            </Link>
                        ) : (
                            <EditableImage
                                src={
                                    data.image ||
                                    'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=600'
                                }
                                onChange={image => onUpdate({ image })}
                                alt="Logo"
                                className="footer-landing-logo"
                                isViewMode={false}
                            />
                        )}
                        <EditableText
                            tag="p"
                            className="mt-3"
                            value={data.description}
                            onChange={description => onUpdate({ description })}
                            isViewMode={isViewMode}
                        />
                    </div>

                    {/* Column 2: Links */}
                    <div className="col-md-4 pb-lg-0 pb-4">
                        <h5>Quick Links</h5>

                        <ul className="list-unstyled d-flex flex-column gap-2 mt-3">
                            {data.links.map((link, idx) => (
                                <li key={idx}>
                                    <EditableLink
                                        text={link.label}
                                        className="text-light text-decoration-none"
                                        href={`${link.href}`}
                                        onTextChange={label => {
                                            const updatedLinks = [...data.links]
                                            updatedLinks[idx] = {
                                                ...updatedLinks[idx],
                                                label,
                                            }
                                            onUpdate({
                                                ...data,
                                                links: updatedLinks,
                                            })
                                        }}
                                        onHrefChange={href => {
                                            const updatedLinks = [...data.links]
                                            updatedLinks[idx] = {
                                                ...updatedLinks[idx],
                                                href,
                                            }
                                            onUpdate({
                                                ...data,
                                                links: updatedLinks,
                                            })
                                        }}
                                        isViewMode={isViewMode}
                                        isEditable={true}
                                    />
                                </li>
                            ))}

                            {!isViewMode && (
                                <li>
                                    <button
                                        type="button"
                                        className="btn btn-sm btn-outline-light"
                                        onClick={() =>
                                            onUpdate({
                                                ...data,
                                                links: [
                                                    ...data.links,
                                                    {
                                                        label: 'New Link',
                                                        href: '#',
                                                    },
                                                ],
                                            })
                                        }>
                                        + Add Link
                                    </button>
                                </li>
                            )}
                        </ul>
                    </div>

                    {/* Column 3: Contact Info */}
                    <div className="col-md-4 pb-lg-0 pb-4">
                        <h5 className="mb-3">Contact</h5>
                        <div className="mb-2 d-flex align-items-center gap-2">
                            <p>Email: </p>
                            <EditableText
                                tag="p"
                                value={data.email}
                                onChange={email => onUpdate({ email })}
                                isViewMode={isViewMode}
                            />
                        </div>

                        <div className="mb-2 d-flex align-items-center gap-2">
                            <p>Phone: </p>
                            <EditableText
                                tag="p"
                                value={data.phone}
                                onChange={phone => onUpdate({ phone })}
                                isViewMode={isViewMode}
                            />
                        </div>
                        <div className="mb-2 d-flex align-items-center gap-2">
                            <p>Address: </p>
                            <EditableText
                                tag="p"
                                value={data.address}
                                onChange={address => onUpdate({ address })}
                                isViewMode={isViewMode}
                            />
                        </div>
                    </div>
                </div>

                <div className="dynamic-copy-text">
                    <p>
                        © {new Date().getFullYear()} {shop?.name}. All Rights
                        Reserved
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
        </footer>
    )
}
