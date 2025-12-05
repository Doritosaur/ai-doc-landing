import Section from "@/components/ui/Section";
import { createFileRoute } from "@tanstack/react-router";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
export const Route = createFileRoute("/contact")({
  component: RouteComponent,
});

function RouteComponent() {
  const form = useForm();
  return (
    <Section classNames="contact-box mt-20 mb-20">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight">
            Get in touch
          </h1>
          <p className="mt-4 text-md text-muted-foreground">
            If you have any questions or need assistance, please reach out to us
            at <a href="mailto:support@example.com">support@example.com</a>
          </p>
        </div>
        <div className="form-box border rounded-md p-6">
          <Form {...form}>
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="firstName"
                render={({ field }) => (
                <FormItem>
                  <FormLabel>First name</FormLabel>
                  <FormControl>
                  <Input placeholder="First name" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="lastName"
                render={({ field }) => (
                <FormItem>
                  <FormLabel>Last name</FormLabel>
                  <FormControl>
                  <Input placeholder="Last name" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
                )}
              />
              </div>

              <FormField
              control={form.control}
              name="company"
              render={({ field }) => (
                <FormItem>
                <FormLabel>Company</FormLabel>
                <FormControl>
                  <Input placeholder="Company" {...field} />
                </FormControl>
                <FormMessage />
                </FormItem>
              )}
              />

              <FormField
              control={form.control}
              name="companyEmail"
              render={({ field }) => (
                <FormItem>
                <FormLabel>Company email</FormLabel>
                <FormControl>
                  <Input
                  type="email"
                  placeholder="you@company.com"
                  {...field}
                  />
                </FormControl>
                <FormDescription>
                  We'll use this to get back to you.
                </FormDescription>
                <FormMessage />
                </FormItem>
              )}
              />

              <FormField
              control={form.control}
              name="message"
              render={({ field }) => (
                <FormItem>
                <FormLabel>How can we help?</FormLabel>
                <FormControl>
                  <Textarea
                  {...field}
                  placeholder="Describe your request..."
                  className="w-full min-h-[120px] rounded-md border px-3 py-2 resize-y"
                  />
                </FormControl>
                <FormMessage />
                </FormItem>
              )}
              />
            </div>

            <div className="flex justify-end mt-4">
              <Button
              type="submit"
              className="inline-flex items-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-black hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500"
              aria-label="Book a demo"
              >
              Book a demo
              </Button>
            </div>
          </Form>
        </div>
      </div>
    </Section>
  );
}
