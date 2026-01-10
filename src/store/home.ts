import { create } from "zustand";
import Cursor from "@/assets/cursor.svg"
import Anthropic from "@/assets/anthropic.svg"
import Perp from "@/assets/perp.png"
import Meta from "@/assets/meta.svg"
import OpenAI from "@/assets/openai.svg"
import Vercel from "@/assets/vercel.svg"
import Coinbase from "@/assets/coinbase.svg"
import Binance from "@/assets/binance.svg"

type Backers = {
    name: string,
    image: string
}
type Carousel = {
    name: string,
    image: string,
    text: string
}
type HomeState = {
    backers: Backers[],
    carousel: Carousel[],
}
export const useHomeState = create<HomeState>(() => ({
    backers: [
        { name: 'Meta', image: Meta },
        { name: 'Cursor', image: Cursor },
        { name: 'Coinbase', image: Coinbase },
        { name: 'Binance', image: Binance },
        { name: 'Vercel', image: Vercel },
        { name: 'Preplexity', image: Perp },
        { name: 'Anthropic', image: Anthropic },
        { name: 'OpenAI', image: OpenAI },
    ],
    carousel: [
        { name: 'Meta', image: Meta, text: "Lumina allowed Meta to unify 50+ internal libraries into a single searchable knowledge graph." },
        { name: 'Cursor', image: Cursor, text: "Cursor's AI features are powered by Lumina's structured API, delivering context-aware answers to millions of devs." },
        { name: 'Vercel', image: Vercel, text: "Vercel reduced support ticket volume by 40% after implementing Lumina's predictive documentation engine." },
        { name: 'Anthropic', image: Anthropic, text: "Anthropic uses Lumina to maintain safety protocols and research notes, ensuring version-controlled compliance." },
        { name: 'OpenAI', image: OpenAI, text: "Accelerating AGI research requires perfect information flow. Lumina is the backbone of our internal knowledge." },
    ]
}))