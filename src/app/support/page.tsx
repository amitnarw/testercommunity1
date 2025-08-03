import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, MapPin } from "lucide-react";
import { FloatingLabelInput } from "@/components/FloatingLabelInput";
import { FloatingLabelTextarea } from "@/components/FloatingLabelTextarea";


export default function SupportPage() {
  return (
    <div className="py-24 sm:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto text-center mb-20">
          <h1 className="text-5xl font-bold tracking-tight sm:text-6xl font-display">Support Center</h1>
          <p className="mt-6 text-xl text-muted-foreground">
            We're here to help. Reach out to us with any questions.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-start">
          <div>
            <h2 className="text-4xl font-bold mb-8 font-display">Contact Us</h2>
            <form className="space-y-8">
              <FloatingLabelInput id="name" type="text" placeholder=" " label="Your Name" />
              <FloatingLabelInput id="email" type="email" placeholder=" " label="Your Email" />
              <FloatingLabelTextarea id="message" placeholder=" " label="How can we help?" rows={6} />
              <Button type="submit" size="lg" className="w-full text-lg">Send Message</Button>
            </form>
          </div>

          <div className="space-y-10">
             <h2 className="text-4xl font-bold mb-8 font-display">Our Information</h2>
            <div className="flex items-start gap-6">
              <Mail className="h-8 w-8 text-primary mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-2xl font-display">Email</h3>
                <p className="text-lg text-muted-foreground">support@testerscommunity.com</p>
              </div>
            </div>
             <div className="flex items-start gap-6">
              <Phone className="h-8 w-8 text-primary mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-2xl font-display">Phone</h3>
                <p className="text-lg text-muted-foreground">+1 (555) 123-4567</p>
              </div>
            </div>
             <div className="flex items-start gap-6">
              <MapPin className="h-8 w-8 text-primary mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-2xl font-display">Address</h3>
                <p className="text-lg text-muted-foreground">123 Test Street, San Francisco, CA 94105</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
