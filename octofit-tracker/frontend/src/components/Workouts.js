import React, { useEffect, useState } from 'react';

const API_URL = `https://${process.env.REACT_APP_CODESPACE_NAME}-8000.app.github.dev/api/workouts/`;

function Workouts() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch(API_URL)
      .then(res => res.json())
      .then(json => {
        const results = json.results || json;
        setData(results);
        console.log('Workouts API endpoint:', API_URL);
        console.log('Fetched workouts data:', results);
      })
      .catch(err => console.error('Error fetching workouts:', err));
  }, []);

  return ( 
    <div className="card shadow-sm"> 
      <div className="card-body"> 
        <h3 className="card-title mb-4 text-secondary">Workouts</h3> 
        <div className="table-responsive"> 
          <table className="table table-striped table-hover align-middle"> 
            <thead className="table-primary"> 
              <tr> 
                <th scope="col">ID</th> 
                <th scope="col">Name</th> 
                <th scope="col">Reps</th> 
              </tr> 
            </thead> 
            <tbody> 
              {data.map((workout, idx) => ( 
                <tr key={workout.id || idx}> 
                  <td>{workout.id || idx}</td> 
                  <td>{workout.name || JSON.stringify(workout)}</td> 
                  <td>{workout.reps || 'N/A'}</td> 
                </tr> 
              ))} 
            </tbody> 
          </table> 
        </div> 
        <button className="btn btn-danger mt-3">Add Workout</button> 
      </div> 
    </div> 
  ); 
}

export default Workouts;
