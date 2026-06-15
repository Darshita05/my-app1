import React,{useState,useEffect}from 'react';
import axios from 'axios';

const New = ()=>{
    const[num,setNum]= useState("");
    const[name,setName]= useState("");
    const[moves,setMoves]= useState("");
    const ClickThis =(event)=>{
        setNum(event.target.value);
    };
    useEffect(()=>{
            async function getData(){
                const res = await axios.get(`https://pokeapi.co/api/v2/pokemon/${num}`);
                setName(res.data.name);
                setMoves(res.data.moves.length);
            }
            getData();
    });
    return(
        <>
        <h1>My Name Is <span style={{color:'red'}}> {name} </span></h1>
        <h1>You Choose <span style={{color:'red'}}> {num} value </span></h1>
        <h1>I Have <span style={{color:'red'}}> {moves} moves</span></h1>
            <select value={num} onChange={ClickThis}>
                <option value="1">1</option>
                <option value="2">2</option>
                <option value="3">3</option>
                <option value="4">4</option>
                <option value="5">5</option>
            </select>
        </>
        );
};
export default New;