import { Container, Row, Col, Card } from 'react-bootstrap'
import EditableText from '../EditableText'
import { GoStarFill } from 'react-icons/go'
import EditableImage from '../EditableImage'

const CustomerReviews = ({ data, onUpdate, isViewMode = false }) => {
    const reviews = data.reviews || [
        {
            id: 1,
            name: 'Sarah Johnson',
            role: 'Happy Customer',
            content:
                'Amazing product quality and excellent customer service. Highly recommended!',
            avatar:
                'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150',
        },
        {
            id: 2,
            name: 'Mike Chen',
            role: 'Verified Buyer',
            content:
                'Fast shipping and exactly as described. Will definitely order again.',
            avatar:
                'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150',
        },
        {
            id: 3,
            name: 'Emily Davis',
            role: 'Regular Customer',
            content:
                'Outstanding value for money. The quality exceeded my expectations.',
            avatar:
                'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=150',
        },
    ]

    const onReviewUpdate = (index, updatedReview) => {
        const newReviews = [...(data.reviews || reviews)]
        newReviews[index] = updatedReview
        onUpdate({ reviews: newReviews })
    }

    return (
        <section className="py-5 bg-light" id="reviews">
            <Container>
                <Row className="mb-5">
                    <Col lg={8} className="mx-auto text-center">
                        <EditableText
                            tag="h2"
                            className="display-5 fw-bold mb-3"
                            value={data.title}
                            onChange={title => onUpdate({ title })}
                            placeholder="What Our Customers Say"
                            isViewMode={isViewMode}
                        />

                        <EditableText
                            tag="p"
                            className="lead text-muted"
                            value={data.subtitle}
                            onChange={subtitle => onUpdate({ subtitle })}
                            placeholder="Real reviews from real customers"
                            isViewMode={isViewMode}
                        />
                    </Col>
                </Row>

                <Row>
                    {reviews.map((review, index) => (
                        <Col lg={4} md={6} key={review.id} className="mb-4">
                            <Card className="review-card h-100">
                                <Card.Body className="text-center">
                                    <div className="mb-3">
                                        {[...Array(5)].map((_, i) => (
                                            <GoStarFill
                                                key={i}
                                                className="text-warning"
                                            />
                                        ))}
                                    </div>

                                    <Card.Text className="mb-4">
                                        <EditableText
                                            tag="p"
                                            className="text-muted"
                                            value={review.content}
                                            onChange={content =>
                                                onReviewUpdate(index, {
                                                    ...review,
                                                    content,
                                                })
                                            }
                                            placeholder="Review content"
                                            isViewMode={isViewMode}
                                        />
                                    </Card.Text>

                                    <div className="d-flex align-items-center justify-content-center">
                                        <EditableImage
                                            src={review.avatar}
                                            onChange={avatar =>
                                                onReviewUpdate(index, {
                                                    ...review,
                                                    avatar,
                                                })
                                            }
                                            alt={review.name}
                                            className="rounded-circle review-user-img  me-3"
                                            width="50"
                                            height="50"
                                            style={{ objectFit: 'cover' }}
                                            isViewMode={isViewMode}
                                        />
                                        <div>
                                            <EditableText
                                                tag="h6"
                                                className="mb-0"
                                                value={review.name}
                                                onChange={name =>
                                                    onReviewUpdate(index, {
                                                        ...review,
                                                        name,
                                                    })
                                                }
                                                placeholder="Real reviews from real customers"
                                                isViewMode={isViewMode}
                                            />
                                            <EditableText
                                                tag="small"
                                                className="text-muted"
                                                value={review.role}
                                                onChange={role =>
                                                    onReviewUpdate(index, {
                                                        ...review,
                                                        role,
                                                    })
                                                }
                                                placeholder="Customer role"
                                                isViewMode={isViewMode}
                                            />
                                        </div>
                                    </div>
                                </Card.Body>
                            </Card>
                        </Col>
                    ))}
                </Row>
            </Container>
        </section>
    )
}

export default CustomerReviews
