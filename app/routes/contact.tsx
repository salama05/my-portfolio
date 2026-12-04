import { useState, type FormEvent } from "react";
import { Button } from "../components/Button";
import { Card } from "../components/Card";
import { Footer } from "../components/Footer";
import {
  AlertCircleIcon,
  CheckCircleIcon,
  GitHubIcon,
  GlobeIcon,
  IconTile,
  LinkedInIcon,
  MailIcon,
  MapPinIcon,
  WhatsAppIcon,
  XSocialIcon,
} from "../components/Icons";
import { Navbar } from "../components/Navbar";
import { profile } from "../profile";

export function meta() {
  return [
    { title: `Contact — ${profile.name} | Full-Stack Developer & GenAI Engineer` },
    {
      name: "description",
      content:
        "Get in touch with Abdessalam Benkorichi to discuss your next web app or AI engineering project.",
    },
    { property: "og:title", content: `Contact — ${profile.name}` },
    {
      property: "og:description",
      content:
        "Get in touch with Abdessalam Benkorichi to discuss your next web app or AI engineering project.",
    },
  ];
}

type SubmissionStatus = "idle" | "submitting" | "success" | "error";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<SubmissionStatus>("idle");
  const [statusMessage, setStatusMessage] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (status !== "idle" && status !== "submitting") {
      setStatus("idle");
      setStatusMessage("");
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus("error");
      setStatusMessage("Please fill in all required fields (Name, Email, Message).");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email.trim())) {
      setStatus("error");
      setStatusMessage("Please provide a valid email address.");
      return;
    }

    setStatus("submitting");
    setStatusMessage("");

    const rawEndpoint =
      import.meta.env.VITE_CONTACT_ENDPOINT ||
      import.meta.env.VITE_FORMSPREE_ENDPOINT;

    const isPlaceholder =
      !rawEndpoint ||
      rawEndpoint.includes("your_form_id") ||
      rawEndpoint.trim() === "";

    if (isPlaceholder) {
      setStatus("error");
      setStatusMessage(
        "Form submission endpoint is not configured yet. Please configure VITE_CONTACT_ENDPOINT or reach out directly at contact@salamaweb.me."
      );
      return;
    }

    try {
      const response = await fetch(rawEndpoint.trim(), {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          subject: formData.subject.trim() || "Inquiry from Portfolio",
          message: formData.message.trim(),
          _replyto: formData.email.trim(),
        }),
      });

      let responseData: { error?: string; errors?: Array<{ message: string }> } | null = null;
      try {
        responseData = await response.json();
      } catch {
        // Response wasn't JSON
      }

      if (!response.ok) {
        const errorDetail =
          responseData?.errors?.map((err) => err.message).join(", ") ||
          responseData?.error ||
          `Submission failed with status ${response.status} (${response.statusText || "Error"})`;
        throw new Error(errorDetail);
      }

      setStatus("success");
      setStatusMessage(
        "Thank you! Your message has been sent successfully. I will get back to you shortly."
      );
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      setStatus("error");
      setStatusMessage(
        err instanceof Error && err.message
          ? err.message
          : "An error occurred while sending your message. Please reach out directly to contact@salamaweb.me."
      );
    }
  };

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-20 hero-surface relative overflow-hidden" aria-label="Contact hero">
        <div className="absolute inset-0 opacity-10" aria-hidden="true">
          <div className="absolute top-16 start-16 w-28 h-28 bg-white rounded-full animate-pulse-slow" />
          <div
            className="absolute top-40 end-20 w-20 h-20 bg-white rounded-full animate-pulse-slow"
            style={{ animationDelay: "1s" }}
          />
          <div
            className="absolute bottom-20 start-1/3 w-16 h-16 bg-white rounded-full animate-pulse-slow"
            style={{ animationDelay: "2s" }}
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center animate-fadeInUp">
            <h1 className="heading-1 text-white mb-6">Let&apos;s Talk</h1>
            <p className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
              Have a project in mind? I&apos;d love to hear about it. Send me a message and let&apos;s build something great.
            </p>
          </div>
        </div>
      </section>

      {/* Contact content */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-start">
            {/* Form */}
            <Card className="animate-fadeInUp">
              <h2 className="heading-2 text-slate-900 mb-3">Send a Message</h2>
              <p className="text-slate-600 text-sm mb-6">
                Fill out the form below or reach out directly via email or WhatsApp.
              </p>

              {status === "success" && (
                <div
                  className="mb-6 p-4 rounded-xl bg-primary-light border border-primary-border text-primary text-sm flex items-start gap-3"
                  role="alert"
                >
                  <CheckCircleIcon size={20} className="text-primary mt-0.5" />
                  <div>
                    <p className="font-semibold">Message Delivered!</p>
                    <p className="mt-0.5 text-slate-700">{statusMessage}</p>
                  </div>
                </div>
              )}

              {status === "error" && (
                <div
                  className="mb-6 p-4 rounded-xl bg-accent-light border border-accent-border text-slate-900 text-sm flex items-start gap-3"
                  role="alert"
                >
                  <AlertCircleIcon size={20} className="text-accent mt-0.5" />
                  <div>
                    <p className="font-semibold">Unable to Send</p>
                    <p className="mt-0.5 text-slate-700">{statusMessage}</p>
                  </div>
                </div>
              )}

              <form className="space-y-6" onSubmit={handleSubmit} noValidate>
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-2">
                    Name <span className="text-primary">*</span>
                  </label>
                  <input
                    id="name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    autoComplete="name"
                    required
                    disabled={status === "submitting"}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all disabled:opacity-60 disabled:cursor-not-allowed"
                    placeholder="Your full name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">
                    Email <span className="text-primary">*</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    autoComplete="email"
                    required
                    disabled={status === "submitting"}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all disabled:opacity-60 disabled:cursor-not-allowed"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-slate-700 mb-2">
                    Subject
                  </label>
                  <input
                    id="subject"
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    disabled={status === "submitting"}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all disabled:opacity-60 disabled:cursor-not-allowed"
                    placeholder="What's this about? (e.g., Full-Stack Build, AI Consultation)"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-2">
                    Message <span className="text-primary">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    required
                    disabled={status === "submitting"}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all resize-none disabled:opacity-60 disabled:cursor-not-allowed"
                    placeholder="Tell me about your project, timeline, and requirements..."
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  color="primary"
                  disabled={status === "submitting"}
                  className="w-full"
                  ariaLabel="Send message"
                >
                  {status === "submitting" ? (
                    <>
                      <span
                        className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"
                        aria-hidden="true"
                      />
                      <span>Sending Message...</span>
                    </>
                  ) : (
                    <span>Send Message</span>
                  )}
                </Button>
              </form>
            </Card>

            {/* Contact info */}
            <div className="animate-slideInRight">
              <h2 className="heading-2 text-slate-900 mb-8">Contact Information</h2>
              <div className="space-y-5">
                <Card padding="md">
                  <div className="flex items-center gap-4">
                    <IconTile variant="primary">
                      <MailIcon size={20} />
                    </IconTile>
                    <div>
                      <h3 className="heading-3 text-slate-900">Email</h3>
                      <a
                        href={`mailto:${profile.email}`}
                        className="text-primary hover:text-primary-hover transition-colors text-sm"
                      >
                        {profile.email}
                      </a>
                    </div>
                  </div>
                </Card>

                <Card padding="md">
                  <div className="flex items-center gap-4">
                    <IconTile variant="primary">
                      <WhatsAppIcon size={20} />
                    </IconTile>
                    <div>
                      <h3 className="heading-3 text-slate-900">WhatsApp</h3>
                      <a
                        href={profile.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary hover:text-primary-hover transition-colors text-sm"
                      >
                        {profile.whatsapp}
                      </a>
                    </div>
                  </div>
                </Card>

                <Card padding="md">
                  <div className="flex items-center gap-4">
                    <IconTile variant="primary">
                      <GlobeIcon size={20} />
                    </IconTile>
                    <div>
                      <h3 className="heading-3 text-slate-900">Website</h3>
                      <a
                        href={profile.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary hover:text-primary-hover transition-colors text-sm"
                      >
                        {profile.website.replace("https://", "")}
                      </a>
                    </div>
                  </div>
                </Card>

                <Card padding="md">
                  <div className="flex items-center gap-4">
                    <IconTile variant="primary">
                      <MapPinIcon size={20} />
                    </IconTile>
                    <div>
                      <h3 className="heading-3 text-slate-900">Location</h3>
                      <p className="text-slate-600 text-sm">{profile.location}</p>
                    </div>
                  </div>
                </Card>
              </div>

              <div className="mt-10">
                <h3 className="heading-3 text-slate-900 mb-4">Follow Me</h3>
                <div className="flex items-center gap-3">
                  <a
                    href={profile.social.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Follow Abdessalam on X (Twitter)"
                    className="inline-flex rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <IconTile
                      variant="default"
                      className="hover:bg-primary hover:text-white hover:border-primary"
                    >
                      <XSocialIcon size={20} />
                    </IconTile>
                  </a>
                  <a
                    href={profile.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Connect on LinkedIn"
                    className="inline-flex rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <IconTile
                      variant="default"
                      className="hover:bg-primary hover:text-white hover:border-primary"
                    >
                      <LinkedInIcon size={20} />
                    </IconTile>
                  </a>
                  <a
                    href={profile.social.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="View GitHub profile"
                    className="inline-flex rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <IconTile
                      variant="default"
                      className="hover:bg-primary hover:text-white hover:border-primary"
                    >
                      <GitHubIcon size={20} />
                    </IconTile>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
