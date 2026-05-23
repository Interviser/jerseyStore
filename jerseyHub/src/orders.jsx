import { useState } from "react";

function orders(){
    const [order, setOrder] = useState(0)
   
    const add_more =()=>{
        setOrder(prev=>prev +1);
    }
   
    return (
        <>
            <h1>{order}</h1>
            <button onClick={add_more}>add more</button>
            
        </>
    );
}

export default orders