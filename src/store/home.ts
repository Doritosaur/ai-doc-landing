import { create } from "zustand";
import Cursor from "@/assets/cursor.svg"
import Anthropic from "@/assets/anthropic.svg"
import Perp from "@/assets/perp.png"
import Meta from "@/assets/meta.svg"
import OpenAI from "@/assets/openai.svg"
import Vercel from "@/assets/vercel.svg"
import Coinbase from "@/assets/coinbase.svg"
import Binance from "@/assets/binance.svg"

import Scroll1 from "@/assets/scroll1.webp"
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
        { name: 'Meta', image: Scroll1, text: "How Perplexity transformed its documentation into an AI-native developer experience that matches the pace of its product development" },
        { name: 'Cursor', image: Scroll1, text: "How Perplexity transformed its documentation into an AI-native developer experience that matches the pace of its product development" },
        { name: 'Vercel', image: Scroll1, text: "How Perplexity transformed its documentation into an AI-native developer experience that matches the pace of its product development" },
        { name: 'Anthropic', image: Scroll1, text: "How Perplexity transformed its documentation into an AI-native developer experience that matches the pace of its product development" },
        { name: 'OpenAI', image: Scroll1, text: "How Perplexity transformed its documentation into an AI-native developer experience that matches the pace of its product development" },
    ]
}))