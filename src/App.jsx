// src/App.jsx
import Bienvenue from './Bienvenue';
import Compteur from './Compteur';
import Event from './Event';
import Liste from './Liste';
import TodoApp from './TodoApp';
function App() {
  return (/*
    <div>
      <h5>Mon exercice 1 :</h5>
      <Bienvenue nom="Alice" />
      <h5>Mon exercice 2 :</h5>
      <Compteur/>
      <h5>Mon exercice 3 :</h5>
      <Event/>
      <h5>Mon exercice 4 :</h5>
      <Liste />
    </div>*/
    <div>
      <TodoApp />
    </div>
    
  );
}

export default App;
