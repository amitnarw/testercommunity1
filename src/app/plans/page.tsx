import { Pricing } from "@/components/pages/home/Pricing";
import { Check } from "lucide-react";

const features = [
    "Access to tester community", "Invite up to 20 testers", "Manual tester management", 
    "Automated tester invitations", "Tester activity tracking", "Progress dashboard", 
    "Priority support", "Multiple app submissions", "Dedicated account manager"
]

export default function PricingPage() {
    return (
        <div className="py-24 sm:py-32">
            <Pricing />

            <div className="py-24 sm:py-32 bg-secondary">
                 <div className="container mx-auto px-4 md:px-6">
                     <div className="max-w-4xl mx-auto text-center mb-20">
                        <h2 className="text-4xl font-bold tracking-tight sm:text-5xl font-display">Full Feature Comparison</h2>
                        <p className="mt-6 text-lg text-muted-foreground">
                            A detailed look at what each plan offers to help you choose the right one.
                        </p>
                    </div>

                    <div className="max-w-5xl mx-auto">
                        <div className="grid grid-cols-3 gap-4 font-bold text-xl p-4 text-center sticky top-24 bg-secondary z-10">
                            <div className="text-left">Feature</div>
                            <div>Free</div>
                            <div className="text-primary">Professional</div>
                        </div>
                        {features.map((feature, index) => (
                            <div key={index} className="grid grid-cols-3 gap-4 items-center p-6 border-b text-base">
                                <div className="font-medium">{feature}</div>
                                <div className="flex justify-center">
                                    {index < 3 && <Check className="h-6 w-6 text-primary" />}
                                </div>
                                <div className="flex justify-center">
                                    <Check className="h-6 w-6 text-primary" />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}
