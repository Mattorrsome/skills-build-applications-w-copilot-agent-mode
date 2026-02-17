import React, { useEffect, useState } from 'react';

const API_URL = `https://${process.env.REACT_APP_CODESPACE_NAME}-8000.app.github.dev/api/users/`;

function Users() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch(API_URL)
      .then(res => res.json())
      .then(json => {
        const results = json.results || json;
        setData(results);
        console.log('Users API endpoint:', API_URL);
        console.log('Fetched users data:', results);
      })
      .catch(err => console.error('Error fetching users:', err));
  }, []);

  return ( 
    <div className="card shadow-sm"> 
      <div className="card-body"> 
        <h3 className="card-title mb-4 text-secondary">Users</h3> 
        <div className="table-responsive"> 
          <table className="table table-striped table-hover align-middle"> 
            <thead className="table-primary"> 
              <tr> 
                <th scope="col">ID</th> 
                <th scope="col">Name</th> 
                <th scope="col">Email</th> 
              </tr> 
            </thead> 
            <tbody> 
              {data.map((user, idx) => ( 
                <tr key={user.id || idx}> 
                  <td>{user.id || idx}</td> 
                  <td>{user.username || user.name || JSON.stringify(user)}</td> 
                  <td>{user.email || 'N/A'}</td> 
                </tr> 
              ))} 
            </tbody> 
          </table> 
        </div> 
        <button className="btn btn-primary mt-3">Add User</button> 
      </div> 
    </div> 
  ); 
}

export default Users;
