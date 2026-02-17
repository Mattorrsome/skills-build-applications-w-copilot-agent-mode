import React, { useEffect, useState } from 'react';

const API_URL = `https://${process.env.REACT_APP_CODESPACE_NAME}-8000.app.github.dev/api/leaderboard/`;

function Leaderboard() {
  const [data, setData] = useState([]);  

  useEffect(() => {
    fetch(API_URL)
      .then(res => res.json())
      .then(json => {
        const results = json.results || json;
        setData(results);
        console.log('Leaderboard API endpoint:', API_URL);
        console.log('Fetched leaderboard data:', results);
      })
      .catch(err => console.error('Error fetching leaderboard:', err));
  }, []);

  return (
    <div className="card shadow-sm">
      <div className="card-body">
        <h3 className="card-title mb-4 text-secondary">Leaderboard</h3>
        <div className="table-responsive">
          <table className="table table-striped table-hover align-middle">
            <thead className="table-primary">
              <tr>
                <th scope="col">Rank</th>
                <th scope="col">Name</th>
                <th scope="col">Points</th>
              </tr>
            </thead>
            <tbody>
              {data.map((entry, idx) => (
                <tr key={entry.id || idx}>
                  <td>{idx + 1}</td>
                  <td>{entry.name || JSON.stringify(entry)}</td>
                  <td>{entry.points || 0}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <button className="btn btn-warning mt-3">Refresh Leaderboard</button>
      </div>
    </div>
  );

  useEffect(() => {
    fetch(API_URL)
      .then(res => res.json())
      .then(json => {
        const results = json.results || json;
        setData(results);
        console.log('Leaderboard API endpoint:', API_URL);
        console.log('Fetched leaderboard data:', results);
      })
      .catch(err => console.error('Error fetching leaderboard:', err));
  }, []);

  return (
    <div>
      <h2>Leaderboard</h2>
      <ul>
        {data.map((entry, idx) => (
          <li key={entry.id || idx}>{entry.name || JSON.stringify(entry)}</li>
        ))}
      </ul>
    </div>
  );
}

export default Leaderboard;
