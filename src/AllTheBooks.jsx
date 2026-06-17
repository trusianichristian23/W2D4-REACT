import React, { useState } from 'react';
import { Container, Row, Col, Form } from 'react-bootstrap';
import SingleBook from './SingleBook';
import CommentArea from './CommentArea';

const AllTheBooks = ({ books }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAsin, setSelectedAsin] = useState(null);

  // Debug: controlliamo se arrivano i libri
  console.log("Libri ricevuti:", books);

  return (
    <Container className="my-4">
      <Form.Group className="mb-4">
        <Form.Label className="h4">Cerca un libro</Form.Label>
        <Form.Control
          type="text"
          placeholder="Scrivi il titolo del libro..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </Form.Group>

      <Row>
        <Col md={8}>
          <Row>
            {/* Usiamo ?. per evitare crash se book o title sono undefined */}
            {books
              ?.filter((book) =>
                book?.title?.toLowerCase().includes(searchQuery.toLowerCase())
              )
              ?.map((book) => (
                <SingleBook
                  key={book.asin}
                  book={book}
                  selectedAsin={selectedAsin}
                  changeSelectedBook={(asin) => setSelectedAsin(asin)}
                />
              ))}
          </Row>
        </Col>
        
        <Col md={4}>
          <CommentArea asin={selectedAsin} />
        </Col>
      </Row>
    </Container>
  );
};

export default AllTheBooks;