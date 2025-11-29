import { Container, Row, Col, Button } from 'react-bootstrap'
import EditableText from '../EditableText'
import { FaCheck } from 'react-icons/fa'
import EditableLink from '../EditableLink'
import EditableImage from '../EditableImage'

const ProductFeatures = ({ data, onUpdate, isViewMode = false }) => {
    const isImageLeft = data.imagePosition !== 'right'

    const handleFeatureChange = (index, value) => {
        const updated = [...data.features]
        updated[index] = value
        onUpdate({ features: updated })
    }

    const addFeature = () => {
        const updated = [...(data.features || []), '']
        onUpdate({ features: updated })
    }
    return (
        <section className="py-5" id="features">
            <Container>
                <Row className="align-items-center">
                    <Col lg={6} className="mb-4 mb-lg-0">
                        <EditableImage
                            src={
                                data.image ||
                                'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=600'
                            }
                            onChange={image => onUpdate({ image })}
                            alt=" Features"
                            className="img-fluid rounded shadow-lg"
                            height="auto"
                            width="100%"
                            isViewMode={isViewMode}
                        />
                    </Col>
                    {/* {isImageLeft && (
                        <Col lg={6} className="mb-4 mb-lg-0">
                            <img
                                src={
                                    data.image ||
                                    'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=600'
                                }
                                alt="Section"
                                className="img-fluid rounded shadow"
                            />
                        </Col>
                    )} */}

                    <Col lg={6}>
                        <EditableText
                            tag="h2"
                            className="display-5 fw-bold mb-3"
                            value={data.title}
                            onChange={title => onUpdate({ title })}
                            placeholder="About Our Company"
                            isViewMode={isViewMode}
                        />
                        <ul>
                            {(data.features || []).map((feature, index) => (
                                <li
                                    key={index}
                                    className=" d-flex align-items-center gap-3">
                                    <div>
                                        <FaCheck />
                                    </div>
                                    <EditableText
                                        tag="p"
                                        className="lead mb-2"
                                        value={feature}
                                        onChange={val =>
                                            handleFeatureChange(index, val)
                                        }
                                        placeholder={`Feature ${index + 1}`}
                                        isViewMode={isViewMode}
                                    />
                                </li>
                            ))}
                        </ul>

                        <div className="d-flex flex-column mt-4 gap-2 align-items-start">
                            {!isViewMode && (
                                <button
                                    size="sm"
                                    onClick={addFeature}
                                    className="mb-3 border py-2 px-3">
                                    + Add Feature
                                </button>
                            )}

                            <EditableLink
                                text={data.buttonText}
                                href={data.buttonLink}
                                className={'custom-btn-alt'}
                                style={{
                                    backgroundColor: data.color || '#7922e6',
                                }}
                                onTextChange={buttonText =>
                                    onUpdate({ buttonText })
                                }
                                onHrefChange={buttonLink =>
                                    onUpdate({ buttonLink })
                                }
                                isViewMode={isViewMode}
                                isEditable={true}
                            />
                        </div>
                    </Col>

                    {!isImageLeft && (
                        <Col lg={6} className="mb-4 mb-lg-0">
                            <img
                                src={
                                    data.image ||
                                    'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=600'
                                }
                                alt="Section"
                                className="img-fluid rounded shadow"
                            />
                        </Col>
                    )}
                </Row>
            </Container>
        </section>
    )
}

export default ProductFeatures
