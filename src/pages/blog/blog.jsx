import React from "react";
import "./blog.css";

const blogData = [
  {
    id: 1,
    title: "Top 5 E-commerce Trends in 2026",
    desc: "Discover the latest trends shaping online shopping experiences.",
    date: "Jan 02, 2024"
  },
  {
    id: 2,
    title: "How to Build a Cart System in React",
    desc: "A beginner-friendly guide to building a shopping cart using React.",
    date: "Dec 25, 2024"
  },
  {
    id: 3,
    title: "Why UI/UX Matters in Online Stores",
    desc: "Learn how design impacts conversion and user trust.",
    date: "Dec 10, 2024"
  }
];

const Blog = () => {
  return (
    <div className="blog-wrapper">
      <h1>Our Blog</h1>
      <p className="blog-subtitle">
        Insights, tutorials, and updates from our team
      </p>

      <div className="blog-grid">
        {blogData.map(blog => (
          <div className="blog-card" key={blog.id}>
            <span className="blog-date">{blog.date}</span>
            <h3>{blog.title}</h3>
            <p>{blog.desc}</p>
            <button>Read More</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Blog;
