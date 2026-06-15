import React, { useState } from 'react';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import Button from '@mui/material/Button';

const Number = () =>{
    const [num, setNum] = useState(0);

    const Increase =() =>{
        setNum(num+1);
    }
    const Decrease = () =>{
        if (num > 0 ){
            setNum(num-1);
    
        }else
            alert("your number is 0");
    };
    return(
        <>
                    <h1>{num}</h1>
                    <Button onClick={Increase} variant="contained" startIcon={<AddIcon />}>
                        Increase
                    </Button>
                    <Button onClick={Decrease} variant="outlined" startIcon={<RemoveIcon />}>
                        Decrease
                    </Button>
        </>
    );
};
export default Number;