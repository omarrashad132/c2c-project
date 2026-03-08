import TeamSection from "./child";


function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        <h2>السلام عليكم</h2>
      </div>
      <ul className="nav-links">
        <li><a href="#">Home</a></li>
        <li><a href="#">About</a></li>
        <li><a href="#">Team</a></li>
        <li><a href="#">Contact</a></li>
      </ul>
    </nav>
  );
}


function App() {
  return (
    <div className="App">
      <Navbar />
      <TeamSection />
    </div>
  );
}


export function TeamCard(props) {
  return (
    <div className="card">
      <img src={props.image} alt={props.name} />
      <h3>{props.name}</h3>
      <p>{props.role}</p>
    </div>
  );
}

export default App;