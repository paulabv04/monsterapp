const MonsterModule = (
    
    () => {

      const cuteMonsters = [
      {
        id: 0,
        name: "Frankenstein",
        age: 120,
        image: "/cute-frankenstein.png",
        living: true,
      },
      {
        id: 1,
        name: "Ghost Viking",
        age: 1000,
        image: "/cute-ghost.png",
        living: false,
      },
      {
        id: 2,
        name: "Dracula",
        age: 30,
        image: "/cute-dracula.png",
        living: false,
      },
    ];

        const getAll = () => [ ...cuteMonsters ];

        return {
            getAll
        }

    }

)();

export default MonsterModule;