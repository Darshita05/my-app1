import React from "react";
import True from "./True";
import False from "./False";

const Slot = (props) => {
    
        let x = props.x;
        let y = props.y;
        let z = props.z;
    if((x === y) && (y === z)){
        return(
           <True x={x} y={y} z={z} />
        );
    }else{
        return(
           <False x={x} y={y} z={z}/>
        );
    }
}
export default Slot;