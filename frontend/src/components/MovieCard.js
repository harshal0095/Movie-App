import React from 'react';

const MovieCard = ({ movie, onEdit, onDelete, isAdmin }) => {
  const imageUrl = movie.image ? `http://localhost:5000/uploads/${movie.image}` : 'https://via.placeholder.com/300x400?text=No+Image';

  return (
    <div className="movie-card">
      <img src={imageUrl} alt={movie.title} className="movie-image" />
      <div className="movie-info">
        <h3>{movie.title}</h3>
        <p className="rating">Rating: {movie.rating}/10</p>
        <p className="description">{movie.description}</p>
        {isAdmin && (
          <div className="actions">
            <button className="btn-edit" onClick={() => onEdit(movie)}>Edit</button>
            <button className="btn-delete" onClick={() => onDelete(movie._id)}>Delete</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default MovieCard;
