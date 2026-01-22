function Linkkilista({ lista }) {
  return (
    <ul className="list">
      {lista.map((item) => (
        <li key={item.id}>
          <a href={item.url} target="_blank" rel="noopener noreferrer">
            {item.nimi}
          </a>
        </li>
      ))}
    </ul>
  );
}

export default Linkkilista;
