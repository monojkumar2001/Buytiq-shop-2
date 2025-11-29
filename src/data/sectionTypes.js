import { FaRegStar } from 'react-icons/fa'
import { IoGridOutline } from 'react-icons/io5'
import { BsChatQuote } from 'react-icons/bs'
import { BsEnvelope } from 'react-icons/bs'
import { FaRegImage } from 'react-icons/fa'
import { LuGrid3X3 } from 'react-icons/lu'
import { BsMegaphone } from 'react-icons/bs'
import { BsBoxSeam } from 'react-icons/bs'
import { LuClipboardCheck } from 'react-icons/lu'
import { PiHeadlights } from 'react-icons/pi'
import { FaHeart } from 'react-icons/fa'

export const sectionTypes = [
    {
        id: 'notice-1',
        type: 'notice',
        name: 'Notice',
        description: 'Important notice section',
        icon: <BsMegaphone />,
        thumbnail: '/thumbnails/image-text.jpg',
        defaultData: {
            title: 'ঢাকার মধ্যে ডেলিভারি একদম ফ্রি, আজই অর্ডার করুন',
        },
    },
    {
        id: 'header-1',
        type: 'header',
        name: 'Header',
        description: 'Eye-catching header',
        icon: <PiHeadlights />,
        thumbnail: '/thumbnails/header.jpg',
        defaultData: {
            buttonTexts: [
                { text: 'Home', slug: '/' },
                { text: 'Product Details', slug: '#order' },
                { text: 'Features', slug: '#features' },
                { text: 'Why Choose', slug: '#why_choose' },
                { text: 'Reviews', slug: '#reviews' },
            ],
            image: '/assets/img/logo/logo21.png',
        },
    },
    {
        id: 'hero-1',
        type: 'hero',
        name: 'Hero Banner',
        description: 'Eye-catching Hero section',
        icon: <FaRegStar />,
        thumbnail: '/thumbnails/hero.jpg',
        defaultData: {
            title: 'Welcome to Our Amazing Store',
            subtitle: 'Discover premium products at unbeatable prices',
            primaryButtonText: 'Order Now',
            secondaryButtonText: 'Learn More',
            image:
                'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=600',
        },
    },
    {
        id: 'product-details-1',
        type: 'product_details',
        name: 'Product Details',
        description: 'Detailed product showcase',
        icon: <BsBoxSeam />,
        thumbnail: '/thumbnails/product-details.jpg',
        defaultData: {
            title: 'Premium Wireless Headphones',
            price: '$199.99',
            description: 'Experience crystal-clear audio with premium features',
            buttonText: 'Add to Cart',
        },
    },
    {
        id: 'product-feature-1',
        type: 'product_feature',
        name: 'Product Feature',
        description: ' Highlight product features with images',
        icon: <FaRegImage />,
        thumbnail: '/thumbnails/image-text.jpg',
        defaultData: {
            title: 'Discover Our Features',
            content1: 'We are dedicated to providing the best products',
            content2: 'We deliver quality and excellence',
            content3: 'Our team is always here to help',
            buttonText: 'Order Now',
            imagePosition: 'left',
        },
    },

    {
        id: 'why-choose-us-1',
        type: 'why_choose_us',
        name: 'Why Choose Us',
        description: ' Discover what makes us special',
        icon: <LuGrid3X3 />,
        thumbnail: '/thumbnails/features.jpg',
        defaultData: {
            title: 'Why Choose Us',
            subtitle: 'Discover what makes us special',
        },
    },
    {
        id: 'cta-1',
        type: 'cta',
        name: 'Get Started',
        description: 'Call to action section',
        icon: <BsMegaphone />,
        thumbnail: '/thumbnails/cta.jpg',
        defaultData: {
            title: 'Ready to Get Started?',
            subtitle: 'Join thousands of satisfied customers today',
            primaryButtonText: 'Get Started',
            secondaryButtonText: 'Learn More',
        },
    },

    {
        id: 'customer-reviews-1',
        type: 'customer_reviews',
        name: 'Customer Reviews',
        description: 'Customer reviews and feedback',
        icon: <BsChatQuote />,
        thumbnail: '/thumbnails/testimonials.jpg',
        defaultData: {
            title: 'What Our Customers Say',
            subtitle: 'Real reviews from real customers',
        },
    },

    {
        id: 'footer-1',
        type: 'footer',
        name: 'Footer',
        description: 'Footer with links and contact info',
        icon: <LuClipboardCheck />,
        thumbnail: '/thumbnails/footer.jpg',
        defaultData: {
            image: '/assets/img/logo/logoxx.svg',
            description: 'Your all-in-one eCommerce landing page builder.',
            links: [
                { label: 'Home', href: '/' },
                { label: 'About', href: '/about' },
                { label: 'Contact', href: '/contact' },
            ],
            email: 'support@buytiq.com',
            phone: '+880 1234 567890',
            address: 'Dhaka, Bangladesh',
        },
    },
]
