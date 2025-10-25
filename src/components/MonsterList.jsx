import MonsterCard from "./MonsterCard";
function MonsterList ({monsters, onDeleteMonster, onUpdateMonster }) {
  if (monsters.length === 0) {
    return <p className="text-gray-600">No monsters yet</p>;
  }
    return (    
    <div className="flex gap-6 flex-wrap justify-center">
       {
          monsters.map((monster, index) => (
            <MonsterCard 
              key={monster.id} 
              {...monster}
              onUpdate={(updatedMonster) => onUpdateMonster(monster.id, updatedMonster)}>
            <button
              onClick={() => onDeleteMonster(index)} 
              className="mt-2 px-3 py-1 bg-gray-200 hover:bg-gray-600 text-red-400 rounded"
            >
              Delete
            </button>
            </MonsterCard> 
          ))
        }
    </div>
    )
}
export default MonsterList;