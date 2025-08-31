import { Instagram, Linkedin, Mail, MapPin, Send, Github } from "lucide-react";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";

export const ContactSection = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Your handles
  const EMAIL = "sahithisabbu22@gmail.com";
  const LINKEDIN = "https://www.linkedin.com/in/sahithisabbu/";
  const INSTAGRAM = "https://www.instagram.com/sahithi.__.reddie/";
  const GITHUB = "https://github.com/Sahithireddie9";

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      toast({
        title: "Message sent!",
        description: "Thanks for reaching out — I’ll get back to you soon.",
      });
      setIsSubmitting(false);
      e.currentTarget.reset();
    }, 1200);
  };

  return (
    <section id="contact" className="py-24 px-4 relative bg-transparent">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          Get In <span className="text-primary">Touch</span>
        </h2>

        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Have a project or role in mind? I’m open to collaborating on full-stack builds,
          Java/Spring services, and React interfaces.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          {/* LEFT — neat & aligned */}
          <div className="space-y-8">
            <h3 className="text-2xl font-semibold">Contact Information</h3>

            {/* Info card */}
            <div className="bg-card border border-border rounded-lg p-6">
              <ul className="space-y-5">
               {/* Email — perfectly centered with the icon */}
<li className="flex items-center gap-4">
  <div className="w-11 h-11 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
    <Mail className="h-5 w-5 text-primary" />
  </div>

  {/* Match the icon's height and center the two text lines */}
  <div className="min-w-0 flex flex-col justify-center min-h-[44px]">
    <p className="text-xs uppercase tracking-wide text-muted-foreground/80">
      Email
    </p>
    <a
      href={`mailto:${EMAIL}`}
      className="font-medium hover:text-primary transition-colors truncate leading-tight"
      title={EMAIL}
    >
      {EMAIL}
    </a>
  </div>
</li>

{/* Location — same structure so it stays in sync */}
<li className="flex items-center gap-4">
  <div className="w-11 h-11 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
    <MapPin className="h-5 w-5 text-primary" />
  </div>

  <div className="min-w-0 flex flex-col justify-center min-h-[44px]">
    <p className="text-xs uppercase tracking-wide text-muted-foreground/80">
      Location
    </p>
    <span className="font-medium leading-tight">United States</span>
  </div>
</li>

              </ul>
            </div>

            {/* Social card — icons centered in the box */}
            <div className="bg-card border border-border rounded-lg p-6">
              <h4 className="font-medium mb-4 text-center">Connect with me</h4>
              <div className="flex items-center justify-center gap-3">
                <a
                  href={LINKEDIN}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="w-11 h-11 rounded-full border border-border flex items-center justify-center hover:bg-primary/10 transition-colors"
                >
                  <Linkedin className="h-5 w-5" />
                </a>
                <a
                  href={GITHUB}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="w-11 h-11 rounded-full border border-border flex items-center justify-center hover:bg-primary/10 transition-colors"
                >
                  <Github className="h-5 w-5" />
                </a>
                <a
                  href={INSTAGRAM}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="w-11 h-11 rounded-full border border-border flex items-center justify-center hover:bg-primary/10 transition-colors"
                >
                  <Instagram className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT — form */}
          <div className="bg-card border border-border p-8 rounded-lg">
            <h3 className="text-2xl font-semibold mb-6">Send a Message</h3>

            <form className="space-y-6 text-left" onSubmit={handleSubmit} noValidate>
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-2">
                  Your Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  className="w-full px-4 py-3 rounded-md border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Sahithi Reddy Sabbu"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-2">
                  Your Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  className="w-full px-4 py-3 rounded-md border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="you@example.com"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-2">
                  Your Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  className="w-full px-4 py-3 rounded-md border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                  placeholder="Hello! I'd like to discuss a project about..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className={cn(
                  "cosmic-button w-full flex items-center justify-center gap-2",
                  isSubmitting && "opacity-80 cursor-not-allowed"
                )}
              >
                {isSubmitting ? "Sending..." : "Send Message"}
                <Send size={16} />
              </button>

              <p className="sr-only" aria-live="polite">
                {isSubmitting ? "Submitting" : "Idle"}
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
