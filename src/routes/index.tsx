import Section from "@/components/ui/Section";
import { createFileRoute } from "@tanstack/react-router";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import HeroImage from "@/assets/hero-image-dark.svg";
import { useHomeState } from "@/store/home";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import BuildIcon from "@/assets/build.svg";
import SecurityIcon from "@/assets/security.svg"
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

        <Section classNames="mt-20">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 gap-y-12">
            {backers.map((item) => (
              <div key={item.name} className="flex items-center justify-center">
                <img
                  alt={item.name}
                  src={item.image}
                  className="w-20 h-8 md:w-24 md:h-12 object-contain"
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
                  <h3 className="text-center tracking-tight text-muted-foreground">
                    Integrate AI into every part of your docs lifecycle. Woven
                    into how your knowledge is written, maintained, and
                    understood by both users and LLMs.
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
                  LLMs.txt &amp; MCP
                </p>
                <h3 className="md:text-2xl text-xl font-medium leading-[130%] md:tracking-[-0.24px] tracking-[-0.2px] text-text-main">
                  Built for both people and AI
                </h3>
                <p className="text-text-soft text-base/[1.5] text-muted-foreground">
                  Ensure your product shows up in the AI workflows users already
                  rely on. We support llms.txt, MCP, and whatever comes next.
                </p>
              </div>
            </div>
            <div className="border">
              <div className="p-6 flex flex-col gap-4">
                <p className="text-brand font-mono text-xs font-medium leading-[150%] tracking-[0.6px] uppercase text-primary">
                  agent
                </p>
                <h3 className="md:text-2xl text-xl font-medium leading-[130%] md:tracking-[-0.24px] tracking-[-0.2px] text-text-main">
                  Self-updating knowledge management
                </h3>
                <p className="text-text-soft text-base/[1.5] text-muted-foreground">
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
              <h3 className="text-md tracking-[0.6px] uppercase font-mono text-primary">
                Assitant
              </h3>
            </div>
            <div className="flex align-center justify-center">
              <div className="max-w-[480px]">
                <h1 className="text-2xl text-center font-extrabold tracking-tight">
                  Intelligent assistance for your users
                </h1>
              </div>
            </div>
            <div className="flex align-center justify-center">
              <div className="max-w-[560px]">
                <h3 className="text-center tracking-tight text-muted-foreground">
                  Turn every documentation visit into a guided conversation.
                  Your AI assistant understands context and delivers what users
                  need.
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

        <div className="mt-20 bg-accent">
          <Section classNames="py-24">
            <div className="flex justify-between flex-col md:flex-row gap-6 pb-12">
              <div className="flex flex-col gap-4 max-w-[40rem]">
                <h4 className="text-brand font-mono text-md font-medium leading-[150%] tracking-[0.6px] uppercase max-md:text-center text-primary">
                  Enterprise-reinvention
                </h4>
                <h3 className="text-4xl font-bold md:!text-left">
                  Bring intelligence to enterprise knowledge
                </h3>
                <p className="text-main text-muted-foreground font-normal max-md:text-left">
                  Modernize without the rebuild with enterprise-grade
                  professional service &amp; security.
                </p>
              </div>
              <Button
                variant={"default"}
                data-slot="button"
                className="inline-flex items-center outline-offset-2 h-fit justify-center md:mt-auto max-md:w-fit max-md:mx-auto mr-1"
              >
                Explore for enterprise
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <img src={BuildIcon} alt="build-icon" width={48} height={48}></img>
                <h4 className="mt-8 mb-4 text-text-main text-xl/6.5 font-semibold tracking-[-0.2px]">
                  Build with partnership
                </h4>

                <p className="text-muted-foreground">
                  Direct, white-glove access to our documentation experts.
                  Dedicated migration support and guidance tailored to your
                  setup, and elevated support SLAs.
                </p>
              </div>

              <div>
                 <img src={SecurityIcon} alt="build-icon" width={48} height={48}></img>
                <h4 className="mt-8 mb-4 text-text-main text-xl/6.5 font-semibold tracking-[-0.2px]">
                  Compliance and access control
                </h4>

                <p className="text-muted-foreground">
                  Compliant with SOC 2, GDPR, and ISO/27001 to meet your
                  internal and external data requirements. Secure access and
                  provisioning with SAML-based SSO.
                </p>
              </div>
            </div>
          </Section>
        </div>

        <Section classNames="mt-20">
          <div className="grid grid-cols-1 gap-4">
            <div className="flex align-center justify-center">
              <h3 className="text-md tracking-[0.6px] uppercase font-mono text-primary">
                Customers
              </h3>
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
                <h3 className="text-center tracking-tight text-muted-foreground">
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
                        <p className="text-md text-text-soft line-clamp-2 text-muted-foreground">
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
                  <h3 className="text-center tracking-tight text-muted-foreground">
                    Join the leaders of tomorrow to future proof your
                    documentation today
                  </h3>
                </div>
              </div>
            </div>

            <div className="flex gap-4 items-center mt-12 justify-center">
              <Button variant={"default"}>Get Started for free</Button>
              <Button variant={"outline"}>Get a demo</Button>
            </div>
          </div>
        </Section>

        <div className="h-16"></div>
      </div>
    </div>
  );
}
