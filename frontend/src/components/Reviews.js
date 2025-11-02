import React, { useState } from 'react';
import './pages/Reviews.css';

export default function Reviews({ user, reviews, refreshReviews, createReview, deleteReview }) {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [rating, setRating] = useState(5);
  const [loading, setLoading] = useState(false);
  const [editingId, setEditingId] = useState(null);

  // Submit new or edited review
  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const reviewData = {
        title,
        body,
        rating: Number(rating),
        author: user.email,
        userId: user.uid,
        createdAt: new Date(),
      };

      if (editingId) {
        // Update existing review
        await createReview({ ...reviewData, id: editingId });
      } else {
        // Create new review
        await createReview(reviewData);
      }

      setTitle('');
      setBody('');
      setRating(5);
      setEditingId(null);
      await refreshReviews();
    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Delete a review
  const handleDelete = async (id, author) => {
    if (author !== user.email) {
      alert('You can only delete your own reviews');
      return;
    }
    if (!window.confirm('Delete this review?')) return;
    await deleteReview(id);
    await refreshReviews();
  };

  // Load review into form for editing
  const handleEdit = (review) => {
    setTitle(review.title);
    setBody(review.body);
    setRating(review.rating);
    setEditingId(review.id);
  };

  return (
    <div className="row">
      <div className="col-md-12 mb-3">
        <div className="card p-3 card-review shadow-sm">
          <h5>{editingId ? 'Edit Review' : 'Create Review'}</h5>
          <form onSubmit={submit}>
            <div className="mb-2">
              <input
                className="form-control"
                placeholder="Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>
            <div className="mb-2">
              <textarea
                className="form-control"
                placeholder="Write your review"
                value={body}
                onChange={(e) => setBody(e.target.value)}
                required
              />
            </div>
            <div className="mb-2">
              <label>Rating</label>
              <select
                className="form-select"
                value={rating}
                onChange={(e) => setRating(e.target.value)}
              >
                {[5, 4, 3, 2, 1].map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <button className="btn btn-green" disabled={loading}>
                {loading ? 'Saving...' : editingId ? 'Update Review' : 'Submit Review'}
              </button>
              {editingId && (
                <button
                  type="button"
                  className="btn btn-outline-danger ms-2"
                  onClick={() => {
                    setTitle('');
                    setBody('');
                    setRating(5);
                    setEditingId(null);
                  }}
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>
      </div>

      <div className="col-md-12">
        <h5>Recent Reviews</h5>
        {reviews.length === 0 && <p className="text-muted">No reviews yet.</p>}
        {reviews.map((r) => (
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
                <div className="d-flex gap-2">
                  <button
                    className="btn btn-sm btn-outline-primary"
                    onClick={() => handleEdit(r)}
                  >
                    Edit
                  </button>
                  <button
                    className="btn btn-sm btn-outline-danger"
                    onClick={() => handleDelete(r.id, r.author)}
                  >
                    Delete
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
