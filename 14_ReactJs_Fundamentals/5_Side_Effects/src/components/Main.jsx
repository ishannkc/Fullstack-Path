import { useState } from "react"

export default function Main() {
    /**
     * Challenge: move the hardcoded meme info into React
     * state. Use an object with `topText`, `bottomText`,
     * and `imageUrl` properties, and set the initial values to
     * the ones hardcoded below.
     */

    const [data, setData] = useState({
            topText: 'One does not simply',
            bottomText: 'Walk into Mordor',
            imageUrl: 'http://i.imgflip.com/1bij.jpg'

    })
    
    return (
        <main>
            <div className="form">
                <label>Top Text
                    <input
                        type="text"
                        placeholder="One does not simply"
                        name="topText"
                    />
                </label>

                <label>Bottom Text
                    <input
                        type="text"
                        placeholder="Walk into Mordor"
                        name="bottomText"
                    />
                </label>
                <button>Get a new meme image 🖼</button>
            </div>
            <div className="meme">
                <img src={data.imageUrl} />
                <span className="top">{data.topText}</span>
                <span className="bottom">{data.bottomText}</span>
            </div>
        </main>
    )
}