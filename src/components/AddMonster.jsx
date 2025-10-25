import { useState } from "react";

const AddMonster = ({onAddMonster}) => {
    const [name, setName] = useState("");
    const [age, setAge] = useState("");
    const [living, setLiving] = useState(true);
  /*const imageRef = useRef(); */
    const [image, setImage] = useState("");

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
          // only store the file name, not the path
          setImage(file.name);
        }
      };

  const addMonster = () => {
    if (!name || !age) return; 
    const newMonster = {
        name,
        age: parseInt(age, 10),
        living,
        image: image ? `/${image}` : "/cute-wolfman.png", 
      };
  
       onAddMonster(newMonster); 
  
    // reset inputs
    setName("");
    setAge("");
    setLiving(true);
    imageRef.current.value = "";
  };

  return (
    <section className="p-4 bg-green-100 rounded-md">
      <h3 className="text-xl font-bold mb-2">Legg til et monster</h3>

      <div className="mb-4 space-y-2">
        {/* Name */}
        <input
          type="text"
          placeholder="Monster name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border border-gray-300 rounded-md p-2 w-full"
        />

        {/* Age */}
        <input
          type="number"
          placeholder="Age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          className="border border-gray-300 rounded-md p-2 w-full"
        />

        {/* Category */}
        <select
          value={living ? "living" : "dead"}
          onChange={(e) => setLiving(e.target.value === "living")}
          className="border rounded-md p-2 w-full"
        >
          <option value="living">Living</option>
          <option value="dead">Dead</option>
        </select>

 {/*         <input
          ref={imageRef}
          type="text"
          placeholder="Image filename (e.g. cute-dracula.png)"
          className="border border-gray-300 rounded-md p-2 w-full"
        />
 */}
       {/* File picker */}
       <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="border border-gray-300 rounded-md p-2 w-full"
        />

        {/* Show filename */}
        {image && (
          <p className="text-sm text-gray-600">Chosen file: {image}</p>
        )}
        
        {/* Add button */}
        <button
          onClick={addMonster}
          className="w-full bg-green-400 hover:bg-green-100 text-black px-4 py-2 rounded-md"
        >
          Legg til
        </button>
        
      </div>
        
    </section>
  );
};
export default AddMonster;