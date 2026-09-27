async function getCatFacts() {
    const response = await fetch("https://catfact.ninja/facts")
    const data = await response.json()
    return data.data
}

export default async function Home({searchParams}) {
    const {search} = await searchParams
    const catFacts = await getCatFacts()

    const filteredFacts = search ? catFacts.filter(obj => obj.fact.toLowerCase().includes(search.toLowerCase())) : catFacts


    return (
        <div className="page">
            <main className="main">
                <h1>🐈‍⬛ Cat Facts 🐈</h1>

                {/** search form here */}

                <form action="">
                    <input type="text" name="search" defaultValue={search} 
                    id="cat-fact-query"
                    placeholder="Search cat facts..."
                        className="search-input"
                    />
                </form>
                <div className="facts-list">
                    {filteredFacts.map((fact, index) => (
                        <div key={index} className="fact-card">
                            <p className="fact-text">{fact.fact}</p>
                        </div>
                    ))}
                </div>
            </main>
        </div>
    )
}