/*
CHALLENGE: Type LanguageChip's return value
*/

import { clsx } from "clsx"
import type { JSX } from "react/jsx-runtime"
import type { Language } from "../languages"

export default function LanguageChips({ languages, wrongGuessCount }:{
    languages: Language[]
    wrongGuessCount: number
}):JSX.Element{
    const languageElements = languages.map((lang, index) => {
        const isLanguageLost = index < wrongGuessCount
        const styles = {
            backgroundColor: lang.backgroundColor,
            color: lang.color
        }
        const className = clsx("chip", isLanguageLost && "lost")
        return (
            <span
                className={className}
                style={styles}
                key={lang.name}
            >
        {lang.name}
      </span>
        )
    })

    return <section className="language-chips">{languageElements}</section>
}