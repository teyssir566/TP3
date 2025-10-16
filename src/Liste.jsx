import { useState } from 'react';

function Liste() {
  const [articles, setArticles] = useState([]); 
  const [nouvelArticle, setNouvelArticle] = useState(''); 

  const handleChange = (e) => {
    setNouvelArticle(e.target.value);
  };

  const ajouterArticle = () => {
    const nom = nouvelArticle.trim();
    if (nom !== '') {
      setArticles([...articles, nom]);
      setNouvelArticle(''); 
    }
  };

  return (
    <div>
      <h2>Liste de courses</h2>
      <input
        type="text"
        placeholder="Ajouter un article"
        value={nouvelArticle}
        onChange={handleChange}
      />
      <button onClick={ajouterArticle}>Ajouter</button>

      <ul>
        {articles.map((article, index) => (
          <li key={index}>{article}</li>
        ))}
      </ul>
    </div>
  );
}

export default Liste;
