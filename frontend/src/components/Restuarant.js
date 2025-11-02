import React, { useEffect, useState } from "react";
import { fetchRestaurants } from "./Api";

export default function Restaurant() {
  const [restaurants, setRestaurants] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    async function loadData() {
      setLoading(true);
      const data = await fetchRestaurants();
      setRestaurants(data);
      setFiltered(data);
      setLoading(false);
    }
    loadData();
  }, []);

  // Search handler
  const handleSearch = (e) => {
    const term = e.target.value;
    setSearch(term);
    if (term === "") {
      setFiltered(restaurants);
    } else {
      const filteredList = restaurants.filter((r) =>
        r.name.toLowerCase().includes(term.toLowerCase())
      );
      setFiltered(filteredList);
    }
  };

  return (
    <div>
      <h2 className="page-header">Restaurants</h2>

      <div className="mb-3">
        <input
          type="text"
          className="form-control"
          placeholder="Search restaurants..."
          value={search}
          onChange={handleSearch}
        />
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : filtered.length === 0 ? (
        <p className="text-muted">No restaurants found.</p>
      ) : (
        <div className="row">
          {filtered.map((r) => (
            <div key={r.id} className="col-md-4 mb-3">
              <div className="card shadow-sm">
                <img
                  src={r.image_url}
                  alt={r.name}
                  className="card-img-top"
                  style={{ height: "200px", objectFit: "cover" }}
                />
                <div className="card-body">
                  <h5 className="card-title">{r.name}</h5>
                  <p className="card-text">{r.location.address1}</p>
                  <p className="card-text">Rating: {r.rating} ⭐</p>
                  <a
                    href={r.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-green"
                  >
                    View
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
