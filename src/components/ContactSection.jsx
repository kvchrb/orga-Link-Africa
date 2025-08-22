import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Button } from "./ui/button";
import { ArrowTag } from "./ui/arrowTag";
import MapView from "./MapView";

export function ContactSection() {
  return (
    <div id="contact" className="py-20 bg-gradient-to-br from-blue-50 via-white to-blue-50 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left Column */}
          <div className="space-y-8">
            <div>
              <h2 className="text-4xl lg:text-5xl special1 font-bold text-foreground mb-6">
                Let's get in<br />
                touch with us
              </h2>
              <p className="text-muted-foreground text-lg">
                Email, call or complete the form to connect with us.<br />
                We'll get back to you within 24 hours.
              </p>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="font-medium text-foreground mb-1">Phone</h3>
                <p className="text-muted-foreground">+228 XX XX XX XX</p>
              </div>

              <div>
                <h3 className="font-medium text-foreground mb-1">Email</h3>
                <p className="text-muted-foreground">hello@company.com</p>
              </div>

              <div>
                <h3 className="font-medium text-foreground mb-1">Office</h3>
                <p className="text-muted-foreground">
                  520 Norman Street New York,<br />
                  QC (USA) H8R 1A1
                </p>
              </div>
            </div>
          </div>

          {/* Right Column - Form */}
          <div className="bg-card with-left-bar shadow-md  p-8">
            <div className="mb-6">
              <h3 className="text-2xl font-bold text-foreground mb-2">Get in Touch</h3>
              <p className="text-muted-foreground">
                We'll get back to you within 24 hours.
              </p>
            </div>

            <form className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">
                    First name
                  </label>
                  <Input className="shadow-sm" placeholder="First name" />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">
                    Last name
                  </label>
                  <Input className="shadow-sm" placeholder="Last name" />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">
                  Email
                </label>
                <Input className="shadow-sm" placeholder="yourname@company.com" type="email" />
              </div>

              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">
                  Phone number
                </label>
                <Input className="shadow-sm" placeholder="+1 (555) 444-0000" type="tel" />
              </div>

              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">
                  Message
                </label>
                <Textarea
                  placeholder="Type your message"
                  className="min-h-[120px] resize-none shadow-sm"
                />
              </div>

              <div className="flex justify-center items-center">

                <ArrowTag
                  className="w-auto  bg-green-300 text-black hover:bg-green-800 hover:text-white"

                >
                 <p className="flex items-center text-xl   ">
                   Send message
                 </p>
                </ArrowTag>
              </div>


            </form>
          </div>
        </div>
        <div className="mt-16 ">
          <MapView />
        </div>
      </div>
    </div>
  );
};


