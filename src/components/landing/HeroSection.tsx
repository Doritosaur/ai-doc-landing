import Section from "@/components/ui/Section";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import HeroImage from "@/assets/hero.webp";
export const HeroSection = () => {
    return (
        <div className="relative isolate">
            <div className="bg-image-hero select-none pointer-events-none"></div>
            <div className="hero-box">
                <div className="grid grid-cols-1 gap-6 mt-20">
                    <div className="flex align-center justify-center">
                        <div className="max-w-[480px]">
                            <h1 className="text-4xl text-center font-bold tracking-tight">
                                The Brain for Your Codebase
                            </h1>
                        </div>
                    </div>
                    <div className="flex align-center justify-center">
                        <div className="max-w-[480px]">
                            <h3 className="text-xl text-center tracking-tight ">
                                Documentation that thinks, adapts, and evolves with your software.
                                AI-native, developer-centric, and always up-to-date.
                            </h3>
                        </div>
                    </div>
                    <div className="flex align-center justify-center">
                        <div className="max-w-[480px] flex gap-2">
                            <Input type="email" placeholder="Email" />
                            <Button className="cursor-pointer" variant={"outline"}>Start Now</Button>
                        </div>
                    </div>
                    <Section classNames="mt-20 ">
                        <img
                            alt="hero-illustration"
                            src={HeroImage}
                            width={1080}
                            height={656}
                            decoding="async"
                            className="w-full h-auto select-none bg-background-main rounded-md"
                        ></img>
                    </Section>
                </div>
            </div>
        </div>
    )
}
