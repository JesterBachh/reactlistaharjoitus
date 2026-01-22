import Tervehdys from "./Tervehdys";
import Infolista from "./infolista";

function Kayttajakortti({ nimi, lista }) {
  return (
    <div
      className="user-card"
      style={{ border: "1px solid #ccc", padding: "10px", margin: "10px" }}
    >
      <Tervehdys nimi={nimi} />
      <Infolista taulukko={lista} />
    </div>
  );
}

export default Kayttajakortti;
