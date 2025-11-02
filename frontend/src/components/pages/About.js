import React from "react";

export default function About() {
  return (
    <div className="max-w-3xl mx-auto text-gray-800 mt-5 p-6 bg-white rounded-2xl shadow">
      <h2 className="text-2xl font-bold mb-3">About This Project</h2>
      <p className="mb-3">
        This <strong>Restaurant Review Platform</strong> allows users to create and manage
        reviews for restaurants. It’s built for educational purposes using modern web technologies.
      </p>

      <ul className="list-disc pl-6 mb-3">
        <li>Users can register, log in, and manage their reviews.</li>
        <li>Each review includes a rating and comment.</li>
        <li>Restaurant data is fetched from an external API.</li>
        <li>Built with React, Firebase, and React Router.</li>
      </ul>

      <p>
        Designed as part of a <strong>Software Engineering assignment</strong> to demonstrate
        full-stack integration, CRUD operations, and user authentication.
      </p>
    </div>
  );
}
