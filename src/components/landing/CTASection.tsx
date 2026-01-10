import Section from "@/components/ui/Section";
import { Button } from "@/components/ui/button";

export const CTASection = () => {
    return (
        <Section classNames="mt-20">
            <div>
                <div className="grid grid-cols-1 gap-4">
                    <div className="flex align-center justify-center">
                        <div className="max-w-[480px]">
                            <h1 className="text-4xl text-center font-medium tracking-tight">
                                Turn Documentation into Your Competitive Edge
                            </h1>
                        </div>
                    </div>
                    <div className="flex align-center justify-center">
                        <div className="max-w-[560px]">
                            <h3 className="text-center tracking-tight text-muted-foreground">
                                Join the forward-thinking teams that are redefining
                                developer experience.
                            </h3>
                        </div>
                    </div>
                </div>

                <div className="flex gap-4 items-center mt-12 justify-center">
                    <Button variant={"primary"}>Get Started for free</Button>
                    <Button variant={"outline"}>Get a demo</Button>
                </div>
            </div>
        </Section>
    )
}
