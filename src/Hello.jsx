import React, { useState } from "react";
import ToDoList from "./ToDoLists";

const Hello = () => {
  const [name, setName] = useState("");
  const [newName, setNewName] = useState([]);

  const handleName = (event) => {
    setName(event.target.value);
  };

  const writeName = () => {
    if (name !== "") {
      setNewName((oldname) => {
        return [...oldname, name];
      });
      setName("");
    }
  };

  const deleteName = (id) => {
    setNewName((oldname) => {
      return oldname.filter((arrElem, index) =>{
      return index !== id
    });
    });
  };

  return (
    <>
      <h1>Name list</h1>
      <br />
      <input
        type="text"
        placeholder="Enter Name"
        value={name}
        onChange={handleName}
      />
      <button onClick={writeName}>+</button>
      <ol>
        {newName.map((nameval, index) => {
          return (
            <ToDoList
              key={index}
              id={index}
              text={nameval}
              onSelect={deleteName}
            />
          );
        })}
      </ol>
    </>
  );
};

export default Hello;
