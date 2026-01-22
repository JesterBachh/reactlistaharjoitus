import Infolista from "./infolista";
import Linkkilista from "./Linkkilista";
import Kayttajakortti from "./Kayttajakortti";
import "./App.css";

function App() {
  const tiedot = ["React", "JavaScript", "CSS"];

  const linkit = [
    { id: 1, nimi: "Google", url: "https://google.com" },
    { id: 2, nimi: "React", url: "https://react.dev" },
  ];

  return (
    <div style={{ padding: "20px" }}>
      <h2>Tehtävä 1</h2>
      <Infolista taulukko={tiedot} />

      <h2>Tehtävä 2</h2>
      <Linkkilista lista={linkit} />

      <h2>Tehtävä 3: Kayttajakortti</h2>
      <Kayttajakortti nimi="Ville" lista={tiedot} />
    </div>
  );
}

export default App;
