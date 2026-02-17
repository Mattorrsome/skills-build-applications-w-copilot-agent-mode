import React, { useEffect, useState } from 'react';

const API_URL = `https://${process.env.REACT_APP_CODESPACE_NAME}-8000.app.github.dev/api/activities/`;

function Activities() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch(API_URL)
            .then(res => res.json())
            .then(json => {
                const results = json.results || json;
                setData(results);
                console.log('Activities API endpoint:', API_URL);
                console.log('Fetched activities data:', results);
            })
            .catch(err => console.error('Error fetching activities:', err));
  }, []);

  return (
        <div className="card shadow-sm">
          <div className="card-body">
            <h3 className="card-title mb-4 text-secondary">Activities</h3>
            <div className="table-responsive">
              <table className="table table-striped table-hover align-middle">
                <thead className="table-primary">
                  <tr>
                    <th scope="col">ID</th>
                    <th scope="col">Type</th>
                    <th scope="col">Duration (min)</th>
                  </tr>
                </thead>
                <tbody>
                  {data.map((activity, idx) => (
                    <tr key={activity.id || idx}>
                      <td>{activity.id || idx}</td>
                      <td>{activity.type || 'Unknown'}</td>
                      <td>{activity.duration || 'N/A'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <button className="btn btn-success mt-3">Add Activity</button>
          </div>
        </div>
  );
}

export default Activities;
