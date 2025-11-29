import { Container, Row, Col } from 'react-bootstrap'
import EditableText from '../EditableText'
import EditableImage from '../EditableImage'
import EditableLink from '../EditableLink'

const HeroSection = ({ data, onUpdate, isViewMode = false }) => {
    return (
        <section
            className="hero-section"
            style={{
                backgroundColor: data.color || '#7922e6', // fallback color
                transition: 'background-color 0.3s ease',
            }}>
            <Container>
                <Row className="align-items-center min-vh-50">
                    <Col lg={6}>
                        <EditableText
                            tag="h1"
                            className="display-4 fw-bold mb-4"
                            value={data.title}
                            onChange={title => onUpdate({ title })}
                            placeholder="Enter hero title..."
                            isViewMode={isViewMode}
                        />

                        <EditableText
                            tag="p"
                            className="lead mb-4"
                            value={data.subtitle}
                            onChange={subtitle => onUpdate({ subtitle })}
                            placeholder="Enter hero subtitle..."
                            isViewMode={isViewMode}
                        />

                        <div className="d-flex gap-3">
                            <EditableLink
                                text={data.primaryButtonText}
                                className={'btn btn-light btn-lg px-4'}
                                href={data.primaryButtonLink}
                                onTextChange={primaryButtonText =>
                                    onUpdate({ primaryButtonText })
                                }
                                onHrefChange={primaryButtonLink =>
                                    onUpdate({ primaryButtonLink })
                                }
                                isViewMode={isViewMode}
                                isEditable={true}
                            />
                        </div>
                    </Col>

                    <Col lg={6} className="text-center">
                        <div className="hero-img-section">
                            <EditableImage
                                src={
                                    data.image ||
                                    'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=600'
                                }
                                onChange={image => onUpdate({ image })}
                                alt="Hero"
                                className="img-fluid rounded shadow-lg"
                                height="auto"
                                width="100%"
                                isViewMode={isViewMode}
                            />
                        </div>
                    </Col>
                </Row>
            </Container>
        </section>
    )
}

export default HeroSection
