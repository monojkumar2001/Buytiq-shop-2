import { Container, Row, Col, Button } from 'react-bootstrap'
import EditableText from '../EditableText'
import EditableLink from '../EditableLink'

const CTASection = ({ data, onUpdate, isViewMode = false }) => {
    return (
        <section
            className="cta-section py-5"
            style={{
                backgroundColor: data.color || '#7922e6', // fallback color
                transition: 'background-color 0.3s ease',
            }}>
            <Container>
                <Row className="justify-content-center text-center">
                    <Col lg={8}>
                        <EditableText
                            tag="h2"
                            className="display-4 fw-bold mb-3"
                            value={data.title}
                            onChange={title => onUpdate({ title })}
                            placeholder="Ready to Get Started?"
                            isViewMode={isViewMode}
                        />

                        <EditableText
                            tag="p"
                            className="lead mb-4"
                            value={data.subtitle}
                            onChange={subtitle => onUpdate({ subtitle })}
                            placeholder="Join thousands of satisfied customers and start your journey today"
                            isViewMode={isViewMode}
                        />

                        <div className="d-flex gap-3 justify-content-center">
                            {/* <Button variant="light" size="lg" className="px-4">
                              <EditableText
                                  tag="span"
                                  value={data.primaryButtonText}
                                  onChange={primaryButtonText =>
                                      onUpdate({ primaryButtonText })
                                  }
                                  placeholder="Get Started"
                                  isViewMode={isViewMode}
                              />
                          </Button> */}

                            <div className=" d-flex flex-column flex-md-row  gap-3">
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
                                    isEditable={true} // ✅ disable editing
                                />
                                <EditableLink
                                    text={data.secondaryButtonText}
                                    className={
                                        'px-4 btn btn-outline-light btn-lg'
                                    }
                                    href={data.secondaryButtonLink}
                                    onTextChange={secondaryButtonText =>
                                        onUpdate({ secondaryButtonText })
                                    }
                                    onHrefChange={secondaryButtonLink =>
                                        onUpdate({ secondaryButtonLink })
                                    }
                                    placeholder="Learn More"
                                    isViewMode={isViewMode}
                                    isEditable={true}
                                />
                            </div>
                        </div>
                    </Col>
                </Row>
            </Container>
        </section>
    )
}

export default CTASection
