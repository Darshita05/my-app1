import React, { useState } from "react";
import Header1 from "./Header1";
import Footer1 from "./Footer1";
import CreateNote from "./CreateNote";
import Note from "./Note";
const App = () => {
  const [addItem, setAddItem] = useState([]);

  const addNote = (note)=>{
    setAddItem((prevData) => {
      return [...prevData, note];
    });
  };

const onDelete = (id)=>{
  setAddItem((prevData)=>{
    return prevData.filter((currdata,indx)=>{
      return indx !==id;
    });
  });
};
  return (
    <div className="App-shell">
      <Header1 />
      <main className="content-shell">
        <CreateNote passNote={addNote} />
        <section className="notes-grid">
          {addItem.map((val, index) => {
            return (
              <Note
                key={index}
                id={index}
                tittle={val.tittle}
                content={val.content}
                deleteItem={onDelete}
                accentIndex={index}
              />
            );
          })}
        </section>
      </main>
    
      <Footer1 />
    </div>
  );
};
export default App;