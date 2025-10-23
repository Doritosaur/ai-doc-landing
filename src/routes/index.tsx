import Section from "@/components/ui/Section";
import { createFileRoute } from "@tanstack/react-router";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import HeroImage from "@/assets/hero-image-dark.svg";
import { useHomeState } from "@/store/home";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  const backers = useHomeState((s) => s.backers);
  const carousel = useHomeState((s) => s.carousel);

  return (
    <div>
      <div>
        <div className="relative isolate">
          <div className="bg-image-hero select-none pointer-events-none"></div>
          <div className="hero-box">
            <div className="grid grid-cols-1 gap-6 mt-20">
              <div className="flex align-center justify-center">
                <div className="max-w-[480px]">
                  <h1 className="text-4xl text-center font-extrabold tracking-tight">
                    The Intelligent Document Platform
                  </h1>
                </div>
              </div>
              <div className="flex align-center justify-center">
                <div className="max-w-[480px]">
                  <h3 className="text-xl text-center tracking-tight">
                    Meet the next generation of documentation. AI-native,
                    beautiful out-of-the-box, and built for collaboration.
                  </h3>
                </div>
              </div>
              <div className="flex align-center justify-center">
                <div className="max-w-[480px] flex gap-2">
                  <Input type="email" placeholder="Email" />
                  <Button variant={"outline"}>Start Now</Button>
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

        <Section classNames="mt-20">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 gap-y-12">
            {backers.map((item) => (
              <div key={item.name} className="flex items-center justify-center">
                <img
                  alt={item.name}
                  src={item.image}
                  className="w-20 h-8 md:w-24 md:h-10 object-contain"
                />
              </div>
            ))}
          </div>
        </Section>

        <Section classNames="mt-20">
          <div>
            <div className="grid grid-cols-1 gap-4">
              <div className="flex align-center justify-center">
                <div className="max-w-[480px]">
                  <h1 className="text-4xl text-center font-extrabold tracking-tight">
                    Built for the intelligence age
                  </h1>
                </div>
              </div>
              <div className="flex align-center justify-center">
                <div className="max-w-[560px]">
                  <h3 className="text-center tracking-tight">
                    Integrate AI into every part of your docs lifecycle. Woven
                    into how your knowledge is written, maintained, and
                    understood by both users and LLMs.
                  </h3>
                </div>
              </div>
            </div>
          </div>
        </Section>

        <Section classNames="mt-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-2">
            <div className="border rounded-md">
              <div className="p-6 flex flex-col gap-4">
                <p className="text-brand font-mono text-xs font-medium leading-[150%] tracking-[0.6px] uppercase">
                  LLMs.txt &amp; MCP
                </p>
                <h3 className="md:text-2xl text-xl font-medium leading-[130%] md:tracking-[-0.24px] tracking-[-0.2px] text-text-main">
                  Built for both people and AI
                </h3>
                <p className="text-text-soft text-base/[1.5]">
                  Ensure your product shows up in the AI workflows users already
                  rely on. We support llms.txt, MCP, and whatever comes next.
                </p>
              </div>
            </div>
            <div className="border">
              <div className="p-6 flex flex-col gap-4">
                <p className="text-brand font-mono text-xs font-medium leading-[150%] tracking-[0.6px] uppercase">
                  agent
                </p>
                <h3 className="md:text-2xl text-xl font-medium leading-[130%] md:tracking-[-0.24px] tracking-[-0.2px] text-text-main">
                  Self-updating knowledge management
                </h3>
                <p className="text-text-soft text-base/[1.5]">
                  Draft, edit, and maintain content with a context-aware agent.
                  Move faster and more consistently without the documentation
                  debt.
                </p>
              </div>
            </div>
          </div>
        </Section>
        <Section classNames="mt-20">
          <div className="grid grid-cols-1 gap-4">
            <div className="flex align-center justify-center">
              <h3 className="text-lg">Customers</h3>
            </div>
            <div className="flex align-center justify-center">
              <div className="max-w-[480px]">
                <h1 className="text-4xl text-center font-extrabold tracking-tight">
                  Unlock knowledge for any industry
                </h1>
              </div>
            </div>
            <div className="flex align-center justify-center">
              <div className="max-w-[560px]">
                <h3 className="text-center tracking-tight">
                  From frontier AI companies to consumer brands, leaders across
                  industries scale with Mintlify.
                </h3>
              </div>
            </div>
          </div>
          <div className="flex justify-center align-center">
            <Carousel className="w-full mt-8">
              <CarouselContent>
                {carousel.map((item) => (
                  <CarouselItem key={item.name} className="md:basis-1/3">
                    <div className="flex flex-col">
                      <div
                        className="w-full h-[300px] rounded-xl overflow-hidden bg-cover bg-center transition-transform duration-500 hover:scale-[1.02]"
                        style={{ backgroundImage: `url(${item.image})` }}
                      ></div>
                      <div className="mt-3">
                        <p className="text-md text-text-soft line-clamp-2 ">
                          {item.text}
                        </p>
                      </div>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>

              <CarouselPrevious className="top-[calc(100%+0.5rem)] translate-y-0 left-0" />
              <CarouselNext className="top-[calc(100%+0.5rem)] translate-y-0 left-2 translate-x-full" />
            </Carousel>
          </div>
        </Section>

        <Section classNames="mt-20">
          <div>
            <div className="grid grid-cols-1 gap-4">
              <div className="flex align-center justify-center">
                <div className="max-w-[480px]">
                  <h1 className="text-4xl text-center font-extrabold tracking-tight">
                    Make documentation your winning advantage
                  </h1>
                </div>
              </div>
              <div className="flex align-center justify-center">
                <div className="max-w-[560px]">
                  <h3 className="text-center tracking-tight">
                    Join the leaders of tomorrow to future proof your
                    documentation today
                  </h3>
                </div>
              </div>
            </div>

            <div className="flex gap-4 items-center mt-12 justify-center">
              <Button variant={"outline"}>Get Started for free</Button>
              <Button variant={"outline"}>Get a demo</Button>
            </div>
          </div>
        </Section>

        <div className="h-16"></div>
      </div>
    </div>
  );
}
