
function Card(props){

    return(
        <div className="card">
            <img src={props.picture} alt="props.title" />
            <h2>{props.title}</h2>
            <p>{props.description}</p>
        </div>
    );
}

export default Card 
