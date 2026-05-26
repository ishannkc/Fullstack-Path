function Joke(props){ 
        return(
            <>
            {console.log(props.vote)}
            {console.log(props.isVoted)}
                <h1>{props.setup}</h1>
                <h2>{props.punchline}</h2>
                <br/>
            </>
        )
}

export default Joke