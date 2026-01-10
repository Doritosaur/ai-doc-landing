import Section from "@/components/ui/Section";
import { Button } from "@/components/ui/button";
import BuildIcon from "@/assets/build.svg";
import SecurityIcon from "@/assets/security.svg";

export const EnterpriseSection = () => {
    return (
        <div className="mt-20 bg-accent">
            <Section classNames="py-24">
                <div className="flex justify-between flex-col md:flex-row gap-6 pb-12">
                    <div className="flex flex-col gap-4 max-w-[40rem]">
                        <h4 className="text-brand font-mono text-md font-medium leading-[150%] tracking-[0.6px] uppercase text-left text-primary">
                            Enterprise-Grade Scalability
                        </h4>
                        <h3 className="text-4xl font-bold md:!text-left">
                            Empower Your Organization with Smart Knowledge
                        </h3>
                        <p className="text-main text-muted-foreground font-normal max-md:text-left">
                            Secure, compliant, and ready to scale with your team.
                            Trusted by leading tech companies.
                        </p>
                    </div>
                    <Button
                        variant={"primary"}
                        data-slot="button"
                        className="inline-flex md:items-center outline-offset-2 h-fit md:justify-center md:mt-auto max-md:w-fit mr-1"
                    >
                        Explore for enterprise
                    </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <img src={BuildIcon} alt="build-icon" width={48} height={48}></img>
                        <h4 className="mt-8 mb-4 text-text-main text-xl/6.5 font-semibold tracking-[-0.2px]">
                            Dedicated Partnership
                        </h4>

                        <p className="text-muted-foreground">
                            Get direct access to our solutions engineers.
                            We help migrate your existing docs and optimize your knowledge graph.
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
    )
}
