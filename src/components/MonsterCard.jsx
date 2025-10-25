import { useState } from "react";

function MonsterCard({ id, name, age, image, living, children, onUpdate }) {
  const [editing, setEditing] = useState(false);
  const [newName, setNewName] = useState(name);
  const [newAge, setNewAge] = useState(age);
  const [newLiving, setNewLiving] = useState(living);

  const handleSave = () => {
    onUpdate({ 
      name: newName, 
      age: parseInt(newAge, 10), 
      living: newLiving
     });
    setEditing(false);
  };
    return (
      <div className="p-4 bg-orange-300 rounded shadow w-44 text-center">
      {editing ? (
        <div className="space-y-2">
          <input
            type="text"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            className="border p-1 w-full"
          />
          <input
            type="number"
            value={newAge}
            onChange={(e) => setNewAge(e.target.value)}
            className="border p-1 w-full"
          />
          <select
            value={newLiving ? "living" : "dead"}
            onChange={(e) => setNewLiving(e.target.value === "living")}
            className="border p-1 w-full"
          >
            <option value="living">Living</option>
            <option value="dead">Dead</option>
          </select>
          <button
            onClick={handleSave}
            className="px-3 py-1 bg-green-500 text-black rounded"
          >
            Save
          </button>
        </div>
      ) : (
        <>
          <img
            src={image}
            alt={name}
            className="w-24 h-24 object-cover mx-auto rounded-full mb-2"
          />
          <h3 className="font-bold">Id {id}: {name}</h3>
          <p>Age: {age}</p>
          <p className={living ? "text-green-600" : "text-red-600"}>
            {living ? "Living" : "Dead"}
          </p>
          {children}
          <button
            onClick={() => setEditing(true)}
            className="mt-2 px-3 py-1 bg-blue-500 text-black rounded"
          >
            Edit
          </button>
        </>
      )}
    </div>
  );
}

export default MonsterCard;
