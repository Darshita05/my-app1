import React, { useState } from "react";
import DeleteIcon from "@mui/icons-material/Delete";

const ToDoList = (props) => {
  const [line, setLine] = useState(false);

  const cut = () => {
    setLine(true);
  };

  return (
    <>
      <span onClick={cut}>
        <DeleteIcon />
      </span>

      <li
        style={{
          textDecoration: line ? "line-through" : "none",
        }}
      >
        {props.text}
      </li>
    </>
  );
};

export default ToDoList;