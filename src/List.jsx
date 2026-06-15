import React, { useState } from "react";
import AddIcon from "@mui/icons-material/Add";
import ToDoList from "./ToDoLists";

const List = () => {
  const [name, setName] = useState("");
  const [newName, setNewName] = useState([]);

  const handleName = (event) => {
    setName(event.target.value);
  };

  const changeHere = () => {
    setNewName((oldItem) => {
      return [...oldItem, name];
    });

    setName("");
  };

  return (
    <>
      <h1>ToDo List</h1>

      <input
        type="text"
        placeholder="Enter Here"
        onChange={handleName}
        value={name}
      />

      <button onClick={changeHere}>
        <AddIcon />
      </button>

      <ol>
        {newName.map((item, index) => {
          return (
            <ToDoList
              key={index}
              text={item}
            />
          );
        })}
      </ol>
    </>
  );
};

export default List;