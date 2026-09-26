// export const dynamic = "force-dynamic"

async function getCatFact() {
   /**
     * Challenge: 
     * https://nextjs.org/docs/app/api-reference/functions/fetch#fetchurl-options
     * 
     * Part 2: Add the `{cache: "no-store"}` option to the fetch request.
     * Rebuild (npm run build) and start (npm start) and see what it shows.
     * 
     * Note: ⚠️ it may not show what you would expect ⚠️
     */

    const res = await fetch('https://catfact.ninja/fact', {cache: 'no-store'})
    const data = await res.json()
    console.log(data.fact)
    return {
        fact: data.fact
    }
}

export default async function Home() {
    const catFact = await getCatFact()
    // const timestamp = new Date().toLocaleTimeString()

    return (
        <div className="page">
            <main className="main">
                <h1>🐈‍⬛ Cat Facts 🐈</h1>
                <div className="fact-card">
                    {/*<p className="timestamp">Rendered at: {timestamp}</p>*/}
                    <p className="fact-text">{catFact.fact}</p>
                </div>
            </main>
        </div>
    )
}
