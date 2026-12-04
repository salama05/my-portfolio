import { useEffect, useRef, useState } from "react";
import type { FormEvent, ReactNode } from "react";
import { ChatBubbleIcon, CloseIcon, SendIcon } from "./Icons";

type Message = { role: "user" | "assistant"; content: string };

const ARABIC_CHAR_PATTERN = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/;
const ARABIC_CHAR_GLOBAL = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/g;
const LATIN_CHAR_GLOBAL = /[A-Za-z]/g;
const FIRST_STRONG_CHAR = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFFA-Za-z]/;

// Matches inline LTR terms (brand names, tech stack, emails, URLs, numeric ranges) without capturing trailing punctuation.
const LTR_TOKEN = "[A-Za-z0-9]+(?:[@._+/:~&-]+[A-Za-z0-9]+)*";
const LTR_PHRASE_RE = new RegExp(`(${LTR_TOKEN}(?:[ \\t]+${LTR_TOKEN})*)`, "g");
const RTL_PHRASE_RE =
  /([\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]+(?:[ \t]+[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]+)*)/g;

/**
 * Determine base text direction for a line/paragraph.
 * Prefers RTL for predominantly Arabic lines even when they start with a Latin brand name like "Salama Web".
 */
function detectDirection(text: string): "rtl" | "ltr" | "auto" {
  const arabicCount = text.match(ARABIC_CHAR_GLOBAL)?.length ?? 0;
  if (arabicCount === 0) {
    return /[A-Za-z]/.test(text) ? "ltr" : "auto";
  }

  const latinCount = text.match(LATIN_CHAR_GLOBAL)?.length ?? 0;
  if (arabicCount >= latinCount) {
    return "rtl";
  }

  const firstStrong = text.match(FIRST_STRONG_CHAR)?.[0];
  return firstStrong && ARABIC_CHAR_PATTERN.test(firstStrong) ? "rtl" : "ltr";
}

/**
 * Isolate opposite-direction inline spans using <bdi> so punctuation and brand names stay in natural reading order.
 */
function renderInlineBidi(line: string, baseDir: "rtl" | "ltr" | "auto"): ReactNode {
  if (baseDir === "rtl") {
    const parts = line.split(LTR_PHRASE_RE);
    if (parts.length === 1) return line;
    return parts.map((part, idx) =>
      idx % 2 === 1 ? (
        <bdi key={idx} dir="ltr">
          {part}
        </bdi>
      ) : (
        part
      )
    );
  }

  if (baseDir === "ltr" && ARABIC_CHAR_PATTERN.test(line)) {
    const parts = line.split(RTL_PHRASE_RE);
    if (parts.length === 1) return line;
    return parts.map((part, idx) =>
      idx % 2 === 1 ? (
        <bdi key={idx} dir="rtl" lang="ar" className="font-arabic">
          {part}
        </bdi>
      ) : (
        part
      )
    );
  }

  return line;
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading, open]);

  const lastMessage = messages[messages.length - 1];
  const isArabicActive = input.trim()
    ? detectDirection(input) === "rtl"
    : lastMessage
      ? detectDirection(lastMessage.content) === "rtl"
      : false;

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const text = input.trim();
    if (!text || loading) return;

    const next: Message[] = [...messages, { role: "user", content: text }];
    setMessages(next);
    setInput("");
    setError(null);
    setLoading(true);

    try {
      // The server accepts at most 20 messages, and the first must be from the user.
      const history = next.slice(-20);
      while (history.length > 0 && history[0].role !== "user") history.shift();

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);

      const data = (await res.json()) as { reply?: string };
      if (!data.reply) throw new Error("Empty reply");

      setMessages([...next, { role: "assistant", content: data.reply }]);
    } catch {
      // Roll back so the history never has two user messages in a row.
      setMessages(messages);
      setInput(text);
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      {open && (
        <div className="fixed bottom-20 end-4 z-50 flex h-[32rem] max-h-[calc(100vh-7rem)] w-88 max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
          <div className="bg-primary px-4 py-3 text-white">
            <p className="text-sm font-semibold">Salama Web Assistant</p>
            <p className="text-xs text-slate-200">Ask about projects, services, or start a project</p>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto p-3">
            <Bubble role="assistant">
              <p dir="ltr" lang="en" className="text-start">
                Hi! I&apos;m the Salama Web assistant. Ask me about Salama Web&apos;s projects and services, or tell me about your project.
              </p>
              <p dir="rtl" lang="ar" className="text-start mt-2 font-arabic">
                مرحباً! أنا مساعد <bdi dir="ltr">Salama Web</bdi>. اسألني عن مشاريع وخدمات{" "}
                <bdi dir="ltr">Salama Web</bdi>، أو أخبرني عن مشروعك.
              </p>
            </Bubble>

            {messages.map((m, i) => (
              <Bubble key={i} role={m.role}>
                <BidiText text={m.content} />
              </Bubble>
            ))}

            {loading && (
              <Bubble role="assistant">
                <p dir="auto">…</p>
              </Bubble>
            )}
            {error && (
              <p className="rounded-lg border border-accent-border bg-accent-light px-3 py-1.5 text-center text-xs font-medium text-slate-900">
                {error}
              </p>
            )}
            <div ref={endRef} />
          </div>

          <form onSubmit={handleSubmit} className="flex gap-2 border-t border-slate-200 p-3">
            <input
              dir="auto"
              lang={isArabicActive ? "ar" : undefined}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              maxLength={2000}
              placeholder={isArabicActive ? "اكتب رسالتك..." : "Type your message..."}
              className={`min-w-0 flex-1 rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-900 outline-none focus:border-primary ${
                isArabicActive ? "font-arabic" : ""
              }`}
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send message"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary p-2.5 text-white hover:bg-primary-hover transition-colors disabled:opacity-50"
            >
              <SendIcon size={16} />
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close chat" : "Open chat"}
        className="fixed bottom-4 end-4 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-white shadow-lg hover:bg-primary-hover transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
      >
        {open ? <CloseIcon size={20} /> : <ChatBubbleIcon size={24} />}
      </button>
    </>
  );
}

function Bubble({ role, children }: { role: "user" | "assistant"; children: ReactNode }) {
  const isUser = role === "user";
  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        dir="auto"
        className={`max-w-[85%] break-words rounded-2xl px-3.5 py-2.5 text-sm ${
          isUser ? "bg-primary text-white" : "bg-slate-100 text-slate-900"
        }`}
      >
        {children}
      </div>
    </div>
  );
}

function BidiText({ text }: { text: string }) {
  const lines = text.split("\n");
  return (
    <>
      {lines.map((line, index) => {
        if (line.trim() === "") {
          return <div key={index} className="h-2" aria-hidden="true" />;
        }

        const dir = detectDirection(line);
        const isRtl = dir === "rtl";

        return (
          <p
            key={index}
            dir={dir}
            lang={isRtl ? "ar" : undefined}
            className={`text-start ${isRtl ? "font-arabic" : ""} ${
              index > 0 && lines[index - 1].trim() !== "" ? "mt-1" : ""
            }`}
          >
            {renderInlineBidi(line, dir)}
          </p>
        );
      })}
    </>
  );
}
