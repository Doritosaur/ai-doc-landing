import Section from "@/components/ui/Section";
import { useHomeState } from "@/store/home";
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel";

export const CustomersSection = () => {
    const carousel = useHomeState((s) => s.carousel);

    return (
        <Section classNames="mt-20">
            <div className="grid grid-cols-1 gap-4">
                <div className="flex align-center justify-center">
                    <h3 className="text-md tracking-[0.6px] uppercase font-mono text-primary">
                        Customers
                    </h3>
                </div>
                <div className="flex align-center justify-center">
                    <div className="max-w-[480px]">
                        <h1 className="text-4xl text-center font-medium tracking-tight">
                            Unlock knowledge for any industry
                        </h1>
                    </div>
                </div>
                <div className="flex align-center justify-center">
                    <div className="max-w-[560px]">
                        <h3 className="text-center tracking-tight text-muted-foreground">
                            From frontier AI companies to consumer brands, leaders across
                            industries scale with Lumina.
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
                                    <div className="w-full h-[300px] rounded-xl overflow-hidden transition-transform duration-500 hover:scale-[1.02]">
                                        <img
                                            src={item.image}
                                            alt={item.name}
                                            className="w-full h-full object-fill"
                                        />
                                    </div>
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
    )
}
