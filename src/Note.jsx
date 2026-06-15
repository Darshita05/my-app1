import React from 'react';
import DeleteForeverIcon from '@mui/icons-material/DeleteForever';
const Note = (props) =>{
    const cardColors = ["#fff8e1", "#e8f5e9", "#e3f2fd", "#fce4ec", "#f3e5f5", "#ede7f6"];
    const backgroundColor = cardColors[props.accentIndex % cardColors.length];
    const deleteNote = ()=>{
props.deleteItem(props.id);
    };
    return(
        <>
            <div className='note' style={{ background: backgroundColor }}>
                <div className="note-topbar"></div>
                <h1>{props.tittle}</h1>
                <p>{props.content}</p>
                <div className="note-footer-actions">
                    <button className="btn" type="button" onClick={deleteNote} aria-label="Delete note">
                        <DeleteForeverIcon className='delete-icon'/>
                    </button>
                </div>
            </div>
        </>
    );
};
export default Note;