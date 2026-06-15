import React, { createContext } from 'react';
import ComA from './ComA';

const FirstName =createContext();
const LastName =createContext();
const App1 = ()=>{
        return (
            <>
            <FirstName.Provider value={"HELO"}>
            <LastName.Provider value={"HELLO"}>
            <ComA />
            </LastName.Provider>
            </FirstName.Provider>   
                </>
        );
};
export default App1;
export {FirstName,LastName};