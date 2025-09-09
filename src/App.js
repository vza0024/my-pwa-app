import React from 'react';

function App() {
  return (
    <div className="container text-center mt-5">
      <h1 className="text-primary">My PWA App</h1>
      <p>This is a test page with Bootstrap styling for your PWA.</p>
      <button className="btn btn-success mt-3">Click Me</button>

      <div className="card mt-5 mx-auto" style={{ maxWidth: '300px' }}>
        <div className="card-body">
          <h5 className="card-title">Bootstrap Card</h5>
          <p className="card-text">This card is inside your PWA and uses Bootstrap.</p>
          <button className="btn btn-primary">Card Button</button>
        </div>
      </div>
    </div>
  );
}

export default App;

