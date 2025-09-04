
function Image() {

    const imageUrl = './src/assets/lion.jpeg';

    const handleEvent = (e) => e.target.style.display = "none";

    return(
        <img onClick={handleEvent} src={imageUrl} alt="" />
    );
}

export default Image 