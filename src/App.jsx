import { useState } from 'react'
import './App.css'
import MonsterList from './components/MonsterList'; 
import AddMonster from './components/AddMonster';
import MonsterModule from './modules/MonsterModule';


function App() {

  const [monsters, setMonsters] = useState(MonsterModule.getAll());
  const nextId = (monsters.length > 0 ? monsters[monsters.length - 1].id + 1 : 0);
  const [filter, setFilter] = useState("all"); // "all" | "living" | "dead"
  const toggleMonsters = () => setShowMonsters(!showMonsters);

  const addMonster = (monster) => {
    const monsterWithId = { ...monster, id: nextId };
    setMonsters([...monsters, monsterWithId]);
  };
  const deleteMonster = (id) => {
    // The _ is just a convention meaning “I don’t need this variable
    // const newMonsters = monsters.filter((_, i) => i !== id);
    const newMonsters = monsters.filter((monster, i) => i !== id);
    setMonsters(newMonsters);
  }
/*   const updateMonster = (index, updatedMonster) => {
    const newMonsters = monsters.map((monster, i) =>
      i === index ? { ...monster, ...updatedMonster } : monster
    );
    setMonsters(newMonsters);
  }; */
  
  // you can also use object.assign()
const updateMonster = (id, updatedMonster) => {
  const newMonsters = monsters.map((monster, i) =>
    i === id ? Object.assign({}, monster, updatedMonster) : monster
  );
  setMonsters(newMonsters);
};


  const filterMonsters = () => {
    if (filter === "all") return monsters;
    if (filter === "living") return monsters.filter(m => m.living);
    if (filter === "dead") return monsters.filter(m => !m.living);
    return monsters;
  }
  return (
    <div
      className="min-h-screen bg-cover bg-center bg-no-repeat flex flex-col items-center p-6"
    >
      <h1 className="text-3xl font-bold text-black mb-4">Cute Monsters</h1>
''
      {/* Filter control */}
      <div className="mb-4">
        <label className="mr-2 font-medium">Filter:</label>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="border rounded-md p-2"
        >
          <option value="all">All</option>
          <option value="living">Living</option>
          <option value="dead">Dead</option>
        </select>
      </div>

      <AddMonster onAddMonster={addMonster} />

      {/* Monster list */}
      <MonsterList 
        monsters={filterMonsters()} 
        onDeleteMonster={deleteMonster}
        onUpdateMonster={updateMonster} />

    </div>
  );
}

export default App;
