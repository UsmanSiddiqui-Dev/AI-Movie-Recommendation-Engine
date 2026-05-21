import React, { useState } from 'react'
import axios from 'axios'
import { Container, Form, Button, Row, Col, Card, InputGroup } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import NavBar from './Components/Navbar'

function App() {
    const [movieName, setMovieName] = useState('')
    const [recommendations, setRecommendations] = useState([])

    const fetchRecommendations = async () => {
        try {
            const encodedMovieName = encodeURIComponent(movieName)
            const response = await axios.get(`http://127.0.0.1:3050/api/movies/${encodedMovieName}`)
            setRecommendations(response.data)
        } catch (error) {
            console.error('Error fetching recommendations', error)
        }
    }

    return (
        <>
            <NavBar/>
            <Container className="d-flex flex-column align-items-center">
                <h1 className="my-4" style={{ fontFamily: 'Poppins, sans-serif', fontWeight: '700', color: '#7c3aed' }}>
                    CINEIQ
                </h1>
                <p className="my-2 text-muted" style={{ textAlign: 'center' }}>
                    AI-powered movie recommendation engine using content-based filtering and cosine similarity
                </p>
                <p style={{ textAlign: 'center' }}>
                    Try searching:{' '}
                    <span style={{ color: '#7c3aed' }}> Avatar</span>,{' '}
                    <span style={{ color: '#7c3aed' }}> The Avengers</span>,{' '}
                    <span style={{ color: '#7c3aed' }}> Spider-Man</span>,{' '}
                    <span style={{ color: '#7c3aed' }}> Inception</span>
                </p>
                <Form className="w-50">
                    <Form.Group controlId="movieName">
                        <InputGroup>
                            <Form.Control
                                type="text"
                                placeholder="Enter a movie name..."
                                value={movieName}
                                onChange={(e) => setMovieName(e.target.value)}
                            />
                            <Button
                                style={{ backgroundColor: '#7c3aed', borderColor: '#7c3aed' }}
                                onClick={fetchRecommendations}
                            >
                                Get Recommendations
                            </Button>
                        </InputGroup>
                    </Form.Group>
                </Form>
                <Container className="mt-4">
                    <Row>
                        {recommendations.map((movie) => (
                            <Col md={4} key={movie._id} className="mb-4">
                                <Card style={{ borderColor: '#7c3aed' }}>
                                    <Card.Body>
                                        <Card.Title style={{ color: '#7c3aed' }}>{movie.title}</Card.Title>
                                        {movie.tagline ? (
                                            <Card.Subtitle className="mb-2 text-muted">{movie.tagline}</Card.Subtitle>
                                        ) : (
                                            <Card.Subtitle className="mb-2 text-muted">No tagline available</Card.Subtitle>
                                        )}
                                        <Card.Text>
                                            <strong>Release Date:</strong> {movie.release_date.slice(0, 10)}
                                        </Card.Text>
                                        <Card.Text>
                                            <strong>Duration:</strong> {movie.runtime} Minutes
                                        </Card.Text>
                                    </Card.Body>
                                </Card>
                            </Col>
                        ))}
                    </Row>
                </Container>
                <Link to='/overview'>
                    <Button variant="link" style={{ marginTop: '20px', color: '#7c3aed' }}>
                        Learn more about the project
                    </Button>
                </Link>
            </Container>
        </>
    )
}

export default App
