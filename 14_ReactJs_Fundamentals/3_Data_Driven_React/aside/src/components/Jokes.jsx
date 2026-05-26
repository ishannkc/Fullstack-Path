function Joke({setup, punchline}){ //destrucuting props
        return(
            <>
                <h1>{setup}</h1>
                <h2>{punchline}</h2>
                <br/>
            </>
        )
}

export default Joke