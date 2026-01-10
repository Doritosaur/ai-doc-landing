import Section from "@/components/ui/Section";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";

export const FeaturesSection = () => {
    return (
        <>
            <Section classNames="mt-20">
                <div>
                    <div className="grid grid-cols-1 gap-4">
                        <div className="flex align-center justify-center">
                            <div className="max-w-[480px]">
                                <h1 className="text-4xl text-center font-medium tracking-tight">
                                    Architected for the AI Era
                                </h1>
                            </div>
                        </div>
                        <div className="flex align-center justify-center">
                            <div className="max-w-[560px]">
                                <h3 className="text-center tracking-tight text-muted-foreground">
                                    Seamlessly blending human creativity with artificial intelligence to keep
                                    your docs fresh, accurate, and useful for both developers and agents.
                                </h3>
                            </div>
                        </div>

                        <div>
                            <DotLottieReact
                                src="https://lottie.host/98d05b8c-3a7e-4890-b240-14d5b1227f57/zZGu0LIFSv.lottie"
                                loop
                                autoplay
                            ></DotLottieReact>
                        </div>
                    </div>
                </div>
            </Section>

            <Section classNames="mt-20">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-2">
                    <div className="border rounded-md">
                        <div className="p-6 flex flex-col gap-4">
                            <p className="text-brand font-mono text-xs font-medium leading-[150%] tracking-[0.6px] uppercase text-primary">
                                Semantic Index &amp; API First
                            </p>
                            <h3 className="md:text-2xl text-xl font-medium leading-[130%] md:tracking-[-0.24px] tracking-[-0.2px] text-text-main">
                                Readable by Humans, Parsable by Machines
                            </h3>
                            <p className="text-text-soft text-base/[1.5] text-muted-foreground">
                                Your documentation is automatically indexed for semantic search
                                and ready to be consumed by any LLM or agent via our API.
                            </p>
                        </div>
                    </div>
                    <div className="border rounded-md">
                        <div className="p-6 flex flex-col gap-4">
                            <p className="text-brand font-mono text-xs font-medium leading-[150%] tracking-[0.6px] uppercase text-primary">
                                Auto-Evolution
                            </p>
                            <h3 className="md:text-2xl text-xl font-medium leading-[130%] md:tracking-[-0.24px] tracking-[-0.2px] text-text-main">
                                Auto-Evolving Knowledge Graph
                            </h3>
                            <p className="text-text-soft text-base/[1.5] text-muted-foreground">
                                Lumina detects changes in your codebase and automatically
                                proposes updates to your documentation, keeping sync effortlessly.
                            </p>
                        </div>
                    </div>
                </div>
            </Section>

            <Section classNames="mt-20">
                <div className="grid grid-cols-1 gap-4">
                    <div className="flex align-center justify-center">
                        <h3 className="text-md tracking-[0.6px] uppercase font-mono text-primary">
                            Assistant
                        </h3>
                    </div>
                    <div className="flex align-center justify-center">
                        <div className="max-w-[480px]">
                            <h1 className="text-2xl text-center font-medium tracking-tight">
                                Context-Aware Developer Assistant
                            </h1>
                        </div>
                    </div>
                    <div className="flex align-center justify-center">
                        <div className="max-w-[560px]">
                            <h3 className="text-center tracking-tight text-muted-foreground">
                                Turn every documentation visit into a guided conversation.
                                Our AI understands your specific versioning and context.
                            </h3>
                        </div>
                    </div>
                    <div>
                        <DotLottieReact
                            src={
                                "https://lottie.host/bbf202a0-53a3-4707-9f1e-6b5671446cb9/qTfoVa7p0k.lottie"
                            }
                            loop
                            autoplay
                        />
                    </div>
                </div>
            </Section>
        </>
    )
}
