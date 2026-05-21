import React from 'react';
import { Container, Card, Button, ListGroup } from 'react-bootstrap';
import { CopyToClipboard } from 'react-copy-to-clipboard';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCopy } from '@fortawesome/free-solid-svg-icons';
import NavBar from './Navbar';

const commands = [
  {
    description: 'Install backend dependencies',
    command: 'cd Backend\nnpm install'
  },
  {
    description: 'Install frontend dependencies',
    command: 'cd frontend\nnpm install'
  },
  {
    description: 'Install Python dependencies',
    command: 'cd Movie_Python\npip install -r requirements.txt'
  },
  {
    description: 'Start MongoDB',
    command: 'mongod'
  },
  {
    description: 'Start the backend server',
    command: 'cd Backend\nnpm start'
  },
  {
    description: 'Start the frontend server',
    command: 'cd frontend\nnpm start'
  },
  {
    description: 'Start the Django ML server',
    command: 'cd Movie_Python\npython manage.py runserver'
  }
];

const violet = '#7c3aed';

const ProjectDetails = () => {
  return (
    <>
      <NavBar />
      <Container className="mt-4">
        <h1 style={{ color: violet, marginBottom: '1rem', textAlign: 'center', fontFamily: 'Poppins, sans-serif', fontWeight: '700' }}>CINEIQ</h1>
        <p style={{ marginBottom: '2rem', textAlign: 'center' }}>
          An AI-powered movie recommendation engine built with{' '}
          <strong style={{ color: violet }}>MongoDB, Express, Node.js, React, and Django</strong>,
          using content-based filtering and cosine similarity to deliver personalized suggestions.
        </p>

        <h2 style={{ color: violet, marginBottom: '1rem', textAlign: 'center' }}>Technologies Used</h2>
        <Card className="mb-4" style={{ margin: '0 auto', maxWidth: '800px', borderColor: violet }}>
          <Card.Body>
            <Card.Title style={{ textAlign: 'center' }}>Backend</Card.Title>
            <ListGroup variant="flush">
              <ListGroup.Item><strong>MongoDB</strong>: NoSQL database for storing movie data.</ListGroup.Item>
              <ListGroup.Item><strong>Express</strong>: Node.js framework for building REST API endpoints.</ListGroup.Item>
              <ListGroup.Item><strong>Node.js</strong>: JavaScript runtime for the backend server.</ListGroup.Item>
              <ListGroup.Item><strong>Django</strong>: Python web framework hosting the ML recommendation model.</ListGroup.Item>
            </ListGroup>
          </Card.Body>
        </Card>

        <Card className="mb-4" style={{ margin: '0 auto', maxWidth: '800px', borderColor: violet }}>
          <Card.Body>
            <Card.Title style={{ textAlign: 'center' }}>Frontend</Card.Title>
            <ListGroup variant="flush">
              <ListGroup.Item><strong>React</strong>: JavaScript library for building the user interface.</ListGroup.Item>
              <ListGroup.Item><strong>React-Bootstrap</strong>: Responsive UI component library.</ListGroup.Item>
              <ListGroup.Item><strong>React Router</strong>: Client-side routing.</ListGroup.Item>
              <ListGroup.Item><strong>Axios</strong>: HTTP client for API communication.</ListGroup.Item>
            </ListGroup>
          </Card.Body>
        </Card>

        <Card className="mb-4" style={{ margin: '0 auto', maxWidth: '800px', borderColor: violet }}>
          <Card.Body>
            <Card.Title style={{ textAlign: 'center' }}>Machine Learning</Card.Title>
            <ListGroup variant="flush">
              <ListGroup.Item><strong>Pandas / NumPy</strong>: Data manipulation and numerical operations.</ListGroup.Item>
              <ListGroup.Item><strong>NLTK</strong>: Natural language processing for text normalization.</ListGroup.Item>
              <ListGroup.Item><strong>Scikit-learn</strong>: ML library powering the recommendation algorithm.</ListGroup.Item>
              <ListGroup.Item><strong>CountVectorizer</strong>: Converts movie metadata into token count matrices.</ListGroup.Item>
              <ListGroup.Item><strong>Cosine Similarity</strong>: Measures similarity between movie feature vectors.</ListGroup.Item>
            </ListGroup>
          </Card.Body>
        </Card>

        <h2 style={{ color: violet, marginBottom: '1rem', textAlign: 'center' }}>How It Works</h2>
        <Card className="mb-4" style={{ margin: '0 auto', maxWidth: '800px', borderColor: violet }}>
          <Card.Body>
            <ol style={{ textAlign: 'left', paddingLeft: '1rem' }}>
              <li><strong>User Input</strong>: User types a movie name in the React frontend.</li>
              <li><strong>API Request</strong>: React sends a GET request to the Express server with the movie name.</li>
              <li><strong>Data Fetch</strong>: Express queries MongoDB to retrieve the movie record.</li>
              <li><strong>ML Processing</strong>: Express forwards the movie ID to Django, which computes content-based similarity scores.</li>
              <li><strong>Response</strong>: Django returns similar movie IDs; Express fetches their details from MongoDB.</li>
              <li><strong>Display</strong>: React renders the recommended movies as cards.</li>
            </ol>
          </Card.Body>
        </Card>

        <h2 style={{ color: violet, marginBottom: '1rem', textAlign: 'center' }}>Getting Started</h2>

        <h3 style={{ color: violet, marginBottom: '1rem', textAlign: 'center' }}>Installation</h3>
        {commands.slice(0, 3).map((cmd, index) => (
          <Card key={index} className="mb-4" style={{ margin: '0 auto', maxWidth: '800px' }}>
            <Card.Body style={{ backgroundColor: '#0d0d0d', color: '#fff', padding: '1rem', borderRadius: '5px' }}>
              <Card.Title>{cmd.description}</Card.Title>
              <pre style={{ textAlign: 'left', paddingLeft: '1rem' }}>{cmd.command}</pre>
              <CopyToClipboard text={cmd.command}>
                <Button size="sm" style={{ backgroundColor: violet, borderColor: violet }}>
                  <FontAwesomeIcon icon={faCopy} /> Copy
                </Button>
              </CopyToClipboard>
            </Card.Body>
          </Card>
        ))}

        <h3 style={{ color: violet, marginBottom: '1rem', textAlign: 'center' }}>Running the Application</h3>
        {commands.slice(3).map((cmd, index) => (
          <Card key={index + 3} className="mb-4" style={{ margin: '0 auto', maxWidth: '800px' }}>
            <Card.Body style={{ backgroundColor: '#0d0d0d', color: '#fff', padding: '1rem', borderRadius: '5px' }}>
              <Card.Title>{cmd.description}</Card.Title>
              <pre style={{ textAlign: 'left', paddingLeft: '1rem' }}>{cmd.command}</pre>
              <CopyToClipboard text={cmd.command}>
                <Button size="sm" style={{ backgroundColor: violet, borderColor: violet }}>
                  <FontAwesomeIcon icon={faCopy} /> Copy
                </Button>
              </CopyToClipboard>
            </Card.Body>
          </Card>
        ))}

        <h3 style={{ color: violet, marginBottom: '1rem', textAlign: 'center' }}>Usage</h3>
        <Card className="mb-4" style={{ margin: '0 auto', maxWidth: '800px', borderColor: violet }}>
          <Card.Body>
            <p>Navigate to <code>http://localhost:3000</code> and type any movie name to get AI-powered recommendations.</p>
          </Card.Body>
        </Card>
      </Container>
    </>
  );
};

export default ProjectDetails;
