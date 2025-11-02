import React from 'react';

export default function Ratings({ user, reviews, deleteReview, refreshReviews }) {
  
  const handleDelete = async (id, author) => {
    if (author !== user.email) { 
      alert('You can only delete your own reviews'); 
      return; 
    }
    if (!window.confirm('Delete this review?')) return;
    await deleteReview(id);
    await refreshReviews();
  };

  return (
    <div className="row">
      <div className="col-md-12">
        <h5>Recent Ratings & Reviews</h5>
        {reviews.length === 0 && <p className="text-muted">No reviews yet.</p>}
        {reviews.map(r => (
          <div key={r.id} className="card mb-2 card-review shadow-sm">
            <div className="card-body">
              <h6 className="card-title">
                {r.title} <small className="text-muted">({r.rating}/5)</small>
              </h6>
              <p className="card-text">{r.body}</p>
              <p className="mb-1">
                <small className="text-muted">By {r.author}</small>
              </p>
              {r.author === user.email && (
                <button 
                  className="btn btn-sm btn-outline-danger" 
                  onClick={() => handleDelete(r.id, r.author)}
                >
                  Delete
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
