"use client";
import { SVGLine } from "@/components/SVGLine";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Spinner } from "@/components/ui/spinner";
import { Textarea } from "@/components/ui/textarea";
import { AlertCircleIcon, CheckCircle2Icon, Send } from "lucide-react";
import { useActionState } from "react";
import { sendEmail } from "../actions/sendEmail";

export default function ContactUsPage() {
  const [state, formAction, pending] = useActionState(sendEmail, {
    success: false,
    error: null,
  });

  return (
    <section
      className="bg-white dark:bg-gray-900 pt-24 dotted-bg border"
      id="contact-us"
    >
      <div className="gap-16 items-center py-8 px-4 mx-auto max-w-7xl lg:grid lg:grid-cols-2 lg:py-16 lg:px-6">
        <div className="sm:text-lg dark:text-gray-400">
          <span className="relative pr-1 font-berkshire text-2xl dark:text-rumi-50">
            Contact Us
            <SVGLine />
          </span>
          <h2 className="mb-4 text-4xl md:text-5xl tracking-tight font-extrabold text-gray-900 dark:text-white mt-4">
            We’re always happy to hear from you
          </h2>
          <p className="mb-4 text-lg text-gray-500 dark:text-gray-400">
            Whether it’s a question, a visit, or a kind word — we value every
            connection.
          </p>
        </div>

        <div className="contact-us__form bg-white dark:bg-gray-800 dotted-bg p-6 md:p-12 border rounded-2xl">
          <form action={formAction}>
            <div className="grid gap-8">
              <div className="grid w-full items-center gap-3">
                <Label htmlFor="name">Your name</Label>
                <Input
                  type="text"
                  id="name"
                  name="name"
                  autoComplete="name"
                  placeholder="John Doe"
                  className="bg-rumi-50 focus:bg-white px-4 py-6 h-aut rounded-2xl"
                  required
                />
              </div>

              <div className="grid w-full items-center gap-3">
                <Label htmlFor="email">Your email</Label>
                <Input
                  type="email"
                  id="email"
                  name="email"
                  autoComplete="email"
                  placeholder="John.doe@example.com"
                  className="bg-rumi-50 focus:bg-white px-4 py-6 h-aut rounded-2xl"
                  required
                />
              </div>

              <div className="grid w-full items-center gap-3">
                <Label htmlFor="tel">Phone number</Label>
                <Input
                  type="tel"
                  id="tel"
                  name="tel"
                  autoComplete="tel"
                  placeholder="+962790000000"
                  className="bg-rumi-50 focus:bg-white px-4 py-6 h-aut rounded-2xl"
                />
              </div>

              <div className="grid w-full gap-3">
                <Label htmlFor="message">Your message</Label>
                <Textarea
                  placeholder="Type your message here."
                  id="message"
                  name="message"
                  className="bg-rumi-50 focus:bg-white px-4 py-6 min-h-40 rounded-2xl"
                  required
                />
              </div>

              <Button
                type="submit"
                disabled={pending}
                className="rounded-2xl justify-self-end flex items-center"
              >
                {pending ? "Sending ..." : "Send message"}
                {pending ? <Spinner /> : <Send />}
              </Button>

              {state.success && (
                <Alert className="bg-green-100 text-rumi-800">
                  <CheckCircle2Icon />
                  <AlertTitle>
                    Thanks! We have received your message.
                  </AlertTitle>
                  <AlertDescription className="dark:text-gray-500">
                    We’ll reply as soon as we can.
                  </AlertDescription>
                </Alert>
              )}
              {state.error && (
                <Alert
                  variant="destructive"
                  className="bg-red-100 dark:bg-rumi-50"
                >
                  <AlertCircleIcon />
                  <AlertTitle>Hmm... something went wrong.</AlertTitle>
                  <AlertDescription>
                    Your email couldn’t be delivered. Give it another try in a
                    bit.
                  </AlertDescription>
                </Alert>
              )}
              {state.error && (
                <Alert
                  variant="destructive"
                  className="bg-red-100 dark:bg-rumi-50"
                >
                  <AlertCircleIcon />
                  <AlertTitle>Hmm... something went wrong.</AlertTitle>
                  <AlertDescription>
                    Your email couldn’t be delivered. Give it another try in a
                    bit.
                  </AlertDescription>
                </Alert>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
