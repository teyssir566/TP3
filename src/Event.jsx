import { useState } from 'react';

function Event() {
  const [nom, setNom] = useState('');

  const handleChange = (event) => {
    setNom(event.target.value);
  };

  const handleClick = () => {
    if (nom.trim() === '') {
      alert('Veuillez entrer un nom.');
    } else {
      alert(`Bonjour, ${nom} !`);
    }
  };

  return (
    <div>
      <input
        type="text"
        value={nom}
        onChange={handleChange}
        placeholder="Entrez votre nom"
      />
      <button onClick={handleClick}>Dire bonjour</button>
    </div>
  );
}

export default Event;
