import React, { useEffect, useState } from 'react';

const API_URL = `https://${process.env.REACT_APP_CODESPACE_NAME}-8000.app.github.dev/api/teams/`;

function Teams() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch(API_URL)
      .then(res => res.json())
      .then(json => {
        const results = json.results || json;
        setData(results);
        console.log('Teams API endpoint:', API_URL);
        console.log('Fetched teams data:', results);
      })
      .catch(err => console.error('Error fetching teams:', err));
  }, []);

  return (
    <div className="card shadow-sm">
      <div className="card-body">
        <h3 className="card-title mb-4 text-secondary">Teams</h3>
        <div className="table-responsive">
          <table className="table table-striped table-hover align-middle">
            <thead className="table-primary">
              <tr>
                <th scope="col">ID</th>
                <th scope="col">Name</th>
                <th scope="col">Members</th>
              </tr>
            </thead>
            <tbody>
              {data.map((team, idx) => (
                <tr key={team.id || idx}>
                  <td>{team.id || idx}</td>
                  <td>{team.name || JSON.stringify(team)}</td>
                  <td>{team.members || 'N/A'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <button className="btn btn-info mt-3">Add Team</button>
      </div>
    </div>
  );
}

export default Teams;
