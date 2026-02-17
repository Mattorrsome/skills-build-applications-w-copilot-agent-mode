import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Activities from './components/Activities';
import Leaderboard from './components/Leaderboard';
import Teams from './components/Teams';
import Users from './components/Users';
import Workouts from './components/Workouts';

function App() {
  import React from 'react';
  import Activities from './components/Activities';
  import Leaderboard from './components/Leaderboard';
  import Teams from './components/Teams';
  import Users from './components/Users';
  import Workouts from './components/Workouts';
  import './App.css';
  import logo from './octofitapp-small.svg';
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
        <nav className="navbar navbar-expand-lg navbar-dark mb-4">
                <a className="nav-link" href="#users">Users</a>
            <a className="navbar-brand d-flex align-items-center" href="#">
              <img src={logo} alt="Octofit Logo" className="me-2" style={{height: '40px'}} />
              <span>Octofit Tracker</span>
            </a>
              <li className="nav-item">
                <a className="nav-link" href="#activities">Activities</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#teams">Teams</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#leaderboard">Leaderboard</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#workouts">Workouts</a>
              </li>
            </ul>
          </div>
        </div>
      </nav>
      <div className="container">
        <section id="users" className="mb-5">
          <h2 className="mb-3 text-primary">Users</h2>
          <Users />
        </section>
        <section id="activities" className="mb-5">
          <h2 className="mb-3 text-primary">Activities</h2>
          <Activities />
        </section>
        <section id="teams" className="mb-5">
          <h2 className="mb-3 text-primary">Teams</h2>
          <Teams />
        </section>
        <section id="leaderboard" className="mb-5">
          <h2 className="mb-3 text-primary">Leaderboard</h2>
          <Leaderboard />
        </section>
        <section id="workouts" className="mb-5">
          <h2 className="mb-3 text-primary">Workouts</h2>
          <Workouts />
        </section>
      </div>
    </div>
  );
}

export default App;
