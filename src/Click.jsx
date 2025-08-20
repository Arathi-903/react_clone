function Click(){
    const handleClick = () => {
        alert("Button clicked!");
    }
    return(
        <div>
            <h2>Onclick Event Handler</h2>
            <button onClick={handleClick}>Click Me</button>
        </div>
    );
}
export default Click;