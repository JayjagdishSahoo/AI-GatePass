import "../styles/Dashboard.css";

function Dashboard() {
  return (
    <div id="dashboard" className="dashboard">

      <h1>Dashboard</h1>

      <p>Welcome to AI Temporary Gate Pass System</p>

      <div className="cards">

        <div className="card">
          <h2>120</h2>
          <p>Total Visitors</p>
        </div>

        <div className="card">
          <h2>18</h2>
          <p>Today's Visitors</p>
        </div>

        <div className="card">
          <h2>95</h2>
          <p>QR Passes</p>
        </div>

        <div className="card">
          <h2>3</h2>
          <p>Pending</p>
        </div>

      </div>

      <h2 className="title">Recent Visitors</h2>

      <table>

        <thead>

          <tr>
            <th>Name</th>
            <th>Purpose</th>
            <th>Status</th>
          </tr>

        </thead>

        <tbody>

          <tr>
            <td>Rahul Kumar</td>
            <td>Meeting</td>
            <td>Approved</td>
          </tr>

          <tr>
            <td>Priya Sharma</td>
            <td>Interview</td>
            <td>Pending</td>
          </tr>

          <tr>
            <td>Amit Das</td>
            <td>Delivery</td>
            <td>Approved</td>
          </tr>

        </tbody>

      </table>

    </div>
  );
}

export default Dashboard;