import { Container, Row, Col, Card, Button, Badge } from 'react-bootstrap'
import EditableText from '../EditableText'
import LandingProduct from '@/components/DropLanding/sections/LandingProduct'

const ProductDetailsSection = ({
    data,
    pageId,
    onUpdate,
    isViewMode = false,
}) => {
    const product = data.product || {
        id: 1,
        name: 'Premium Wireless Headphones',
        price: '$199.99',
        originalPrice: '$249.99',
        image:
            'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=600',
        description:
            'Experience crystal-clear audio with our premium wireless headphones. Features noise cancellation, 30-hour battery life, and premium comfort padding.',
        features: [
            'Active Noise Cancellation',
            '30-Hour Battery Life',
            'Premium Comfort Padding',
            'Bluetooth 5.0 Connectivity',
            'Quick Charge Technology',
        ],
        inStock: true,
        rating: 4.8,
        reviews: 1247,
    }

    return <LandingProduct pageId={pageId} data={data} />
}

export default ProductDetailsSection
