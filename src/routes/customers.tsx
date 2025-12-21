import Section from "@/components/ui/Section";
import { createFileRoute } from "@tanstack/react-router";
import FeaturedStoryBg from "@/assets/featured-story.svg";
import { useCustomersStore } from "@/store/customers";
export const Route = createFileRoute("/customers")({
  component: RouteComponent,
});

function RouteComponent() {
  const customers = useCustomersStore((s) => s.stories) || [];

  return (
    <Section classNames="mt-20 mb-20">
      <div>
        <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
          {customers.map((customer: any, idx: number) => (
            <div
              key={idx}
              className={`customer-story w-full ${customer?.featured ? "col-span-2" : ""}`}
            >
              <div
                id={`customer-story-panel-${idx}`}
                className={`group relative w-full mx-auto max-w-full md:p-16 p-8 bg-background-main rounded-3xl flex flex-col ${customer.featured ? "h-[518px]" : "h-[300px]"} overflow-hidden cursor-pointer`}
                role="tabpanel"
                aria-labelledby={`customer-story-tab-${idx}`}
              >
                <img
                  alt={customer?.imageAlt ?? "customer background"}
                  loading="lazy"
                  decoding="async"
                  data-nimg="fill"
                  src={customer?.image ?? FeaturedStoryBg}
                  className="absolute inset-0 h-full w-full object-cover object-center scale-[1.15] select-none bg-background-invert/20"
                  style={{ backfaceVisibility: "hidden", color: "transparent" }}
                />
                <p className="uppercase font-mono text-white text-xs leading-4 font-semibold tracking-[0.6px] relative z-10">
                  {customer?.label ?? "Featured customer story"}
                </p>
                <h3 className="text-white text-2xl mt-4 font-medium tracking-[-0.24px] max-w-[28rem] relative z-10">
                  {customer?.title ??
                    "Learn how Coinbase builds AI-native developer experiences with Mintlify"}
                </h3>
                <div className="mt-8 z-10 text-white hover:text-white w-fit">
                  <span className="group font-medium flex items-center gap-1.5 text-[15px] leading-[150%]">
                    {customer?.cta ?? "Read story"}
                  </span>
                </div>

                {customer?.metrics && (
                  <div className="mt-auto flex items-start gap-7 relative z-10">
                    <div className="flex flex-col gap-2 w-[12rem]">
                      <p className="text-white text-[2.5rem] leading-[110%] tracking-[-0.8px]">
                        {customer?.metrics?.[0]?.value ?? "+50x"}
                      </p>
                      <p className="text-white/80 text-sm leading-6 text-balance">
                        {customer?.metrics?.[0]?.label ??
                          "Faster deployment time"}
                      </p>
                    </div>

                    <div className="flex flex-col gap-2 w-[12rem]">
                      <p className="text-white text-[2.5rem] leading-[110%] tracking-[-0.8px]">
                        {customer?.metrics?.[1]?.value ?? "12+"}
                      </p>
                      <p className="text-white/80 text-sm leading-6">
                        {customer?.metrics?.[1]?.label ??
                          "Products serviced including Base, and Coinbase Wallet"}
                      </p>
                    </div>
                  </div>
                )}
                <div
                  className="absolute inset-0 bg-linear-to-t from-background-main to-transparent opacity-0 group-hover:opacity-70 group-focus-visible:opacity-70 transition-opacity duration-200 dark select-none pointer-events-none"
                  aria-hidden="true"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
