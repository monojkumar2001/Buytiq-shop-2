import { Container, Row, Col } from 'react-bootstrap'
import EditableText from '../EditableText'
import { GoShieldCheck } from 'react-icons/go'
import { BsFillLightningChargeFill } from 'react-icons/bs'
import { IoPeopleSharp } from 'react-icons/io5'
import { BsGraphUpArrow } from 'react-icons/bs'
import { FaPhone } from 'react-icons/fa6'
import { IoIosCloudOutline } from 'react-icons/io'

const WhyChooseUs = ({ data, onUpdate, isViewMode = false }) => {
    const features = data.features || [
        {
            id: 1,
            icon: <BsFillLightningChargeFill />,
            title: 'Fast Performance',
            description:
                'Lightning-fast loading times and smooth user experience',
        },
        {
            id: 2,
            icon: <GoShieldCheck />,
            title: 'Secure & Safe',
            description: 'Enterprise-grade security to protect your data',
        },
        {
            id: 3,
            icon: <IoPeopleSharp />,
            title: '24/7 Support',
            description: 'Round-the-clock customer support when you need it',
        },
        {
            id: 4,
            icon: <BsGraphUpArrow />,
            title: 'Analytics',
            description:
                'Detailed insights and analytics to track your progress',
        },
        {
            id: 5,
            icon: <FaPhone />,
            title: 'Mobile Ready',
            description: 'Fully responsive design that works on all devices',
        },
        {
            id: 6,
            icon: <IoIosCloudOutline />,
            title: 'Cloud Storage',
            description: 'Secure cloud storage with automatic backups',
        },
    ]
    const onFeatureUpdate = (index, updatedFeature) => {
        const newFeatures = [...(data.features || features)]
        newFeatures[index] = updatedFeature
        onUpdate({ features: newFeatures }) // use onUpdate instead of setFeatures
    }
    return (
        <section className="py-5" id="why_choose">
            <Container>
                <Row className="mb-4">
                    <Col lg={8} className="mx-auto text-center">
                        <EditableText
                            tag="h2"
                            className="display-5 fw-bold mb-3"
                            value={data.title}
                            onChange={title => onUpdate({ title })}
                            placeholder="Why Choose Us"
                            isViewMode={isViewMode}
                        />

                        <EditableText
                            tag="p"
                            className="lead text-muted"
                            value={data.subtitle}
                            onChange={subtitle => onUpdate({ subtitle })}
                            placeholder="Discover the features that make us stand out"
                            isViewMode={isViewMode}
                        />
                    </Col>
                </Row>

                <Row>
                    {features.map((feature, index) => (
                        <Col lg={4} md={6} key={feature.id} className="mb-4">
                            <div className="text-center">
                                <div
                                    className="feature-icon"
                                    style={{
                                        backgroundColor:
                                            data.color || '#7922e6', // fallback color
                                        transition:
                                            'background-color 0.3s ease',
                                    }}>
                                    {feature.icon}
                                </div>
                                <EditableText
                                    tag="h5"
                                    className="mb-2"
                                    value={feature.title}
                                    onChange={title =>
                                        onFeatureUpdate(index, {
                                            ...feature,
                                            title,
                                        })
                                    }
                                    placeholder="Feature title"
                                    isViewMode={isViewMode}
                                />

                                <EditableText
                                    tag="p"
                                    className="text-muted"
                                    value={feature.description}
                                    onChange={description =>
                                        onFeatureUpdate(index, {
                                            ...feature,
                                            description,
                                        })
                                    }
                                    placeholder="Feature description"
                                    isViewMode={isViewMode}
                                />
                            </div>
                        </Col>
                    ))}
                </Row>
            </Container>
        </section>
    )
}

export default WhyChooseUs
