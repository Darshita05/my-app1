import React,{useState} from "react";

const CreateNote = (props) =>{
    const [note,setNote] = useState({
        tittle:"",
        content:"",
    });

    const InputEvent=(event)=>{
        const {name,value}= event.target;
        setNote((prevData)=>{
            return{
                ...prevData,
                [name]:value,
            };
        });
    };

    const createNote = ()=>{
        props.passNote(note);
        setNote({
            tittle:"",
            content:"",
        });
    };
    return(
        <>
            <div className="main_note">
                <div>
                    <input type="text" name="tittle" placeholder="Title" autoComplete="off" value={note.tittle} onChange={InputEvent} />
                    <textarea rows="4" name="content" placeholder="Write a note here..." value={note.content} onChange={InputEvent} />
                    <button type="button" className="create-btn" onClick={createNote}>+</button>
                </div>
            </div>
        </>
    );
};
export default CreateNote;