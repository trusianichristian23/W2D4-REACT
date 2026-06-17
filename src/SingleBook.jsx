import React, { useState } from 'react';
import { Card, Col } from 'react-bootstrap';
import CommentArea from './CommentArea';

const SingleBook = ({ book }) => {
  const [selected, setSelected] = useState(false);

  return (
    <Col xs={12} sm={6} md={4} className="mb-4">
      <Card
        onClick={() => setSelected(!selected)}
        style={{ border: selected ? '3px solid red' : '1px solid #ddd' }}
      >
        <Card.Img variant="top" src={book.img} />
        <Card.Body>
          <Card.Title className="text-truncate">{book.title}</Card.Title>
        </Card.Body>
      </Card>
      {/* Qui appare CommentArea solo se il libro è selezionato */}
      {selected && <CommentArea asin={book.asin} />}
    </Col>
  );
};

export default SingleBook;