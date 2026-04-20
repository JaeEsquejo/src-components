import { useState, useEffect } from 'react';

const DataList = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Step 2.2: Fetch API Data
    fetch('https://jsonplaceholder.typicode.com/posts?_limit=10')
      .then((response) => {
        if (!response.ok) throw new Error('Failed to fetch data');
        return response.json();
      })
      .then((data) => {
        setItems(data);
        setLoading(false); // Step 3.2: Loader disappears
      })
      .catch((err) => {
        setError(err.message); // Step 5.1: Handle Errors
        setLoading(false);
      });
  }, []); // Empty array means this runs only once on mount

  if (loading) return <p>Loading posts...</p>;
  if (error) return <p style={{ color: 'red' }}>Error: {error}</p>;

  return (
    <div style={{ padding: '20px' }}>
      <h2>API Posts</h2>
      {/* Step 4.1: Render List Dynamically */}
      {items.map((item) => (
        <div key={item.id} style={{ borderBottom: '1px solid #ddd', padding: '10px 0' }}>
          <h3 style={{ textTransform: 'capitalize' }}>{item.title}</h3>
          <p>{item.body}</p>
        </div>
      ))}
    </div>
  );
};

export default DataList;