import Section from "@/components/ui/Section";
import { useHomeState } from "@/store/home";

export const BackersSection = () => {
    const backers = useHomeState((s) => s.backers);
    return (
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
    )
}
