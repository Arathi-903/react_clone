import { useState } from "react";

function State(){
    const [count, setcount] = useState(5);
    return(
        <div>
            <h1>count: {count} </h1>
            <button onClick={() => setcount(count + 1)}>Increment</button>
            <button onClick={() => setcount(count - 1)}>Decrement</button>
            <button onClick={() => setcount(0)}>Reset</button>
            //default
            <button onClick={() => setcount(5)}>Default</button>
        </div>
        
    );
}
export default State;