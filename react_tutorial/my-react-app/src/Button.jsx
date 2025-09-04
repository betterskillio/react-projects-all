

function Button() {

    const handleEvent = (e) => e.target.textContent = "Don't Click Me";

    return(
        <button onDoubleClick={(e) => handleEvent(e)}>Click Me</button>
    );
}

export default Button