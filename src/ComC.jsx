import React from 'react';
import { FirstName,LastName } from './App1';

const ComC = ()=>{
return (
        <FirstName.Consumer>
            {(fname) => (
                <LastName.Consumer>
                    {(lname) => <h1>My Name is {fname} {lname}</h1>}
                </LastName.Consumer>
            )}
        </FirstName.Consumer>
);
};
export default ComC;