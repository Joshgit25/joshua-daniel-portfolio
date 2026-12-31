import { CommonModule } from "@angular/common";
import {
  AfterViewInit,
  Component,
  ElementRef,
  inject,
  signal,
  viewChild,
} from "@angular/core";
import { FormsModule } from "@angular/forms";
import AOS from "aos";
import { ResumePreviewService } from "../../../services/resume-preview.service";

type Mode = "bio" | "json" | "terminal";

interface Seg {
  text: string;
  cls?: string;
  href?: string;
}

interface Line {
  prompt?: boolean;
  help?: boolean;
  segs: Seg[];
}

const s = (text: string, cls?: string, href?: string): Seg => ({
  text,
  cls,
  href,
});
const line = (...segs: Seg[]): Line => ({ segs });

const EMAIL = "joshuadaniel.dev@gmail.com";
const RESUME_URL = "/assets/Joshua-Daniel-Resume.pdf";

@Component({
  selector: "app-about",
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: "./about.component.html",
  styleUrls: ["./about.component.css"],
})
export class AboutComponent implements AfterViewInit {
  showFullBio: boolean = false;
  private resumePreview = inject(ResumePreviewService);

  readonly modes: { id: Mode; label: string; icon: string }[] = [
    { id: "bio", label: "Bio", icon: "bi-person" },
    { id: "json", label: "JSON", icon: "bi-braces" },
    { id: "terminal", label: "Terminal", icon: "bi-terminal" },
  ];
  readonly activeMode = signal<Mode>("bio");

  readonly profile = {
    name: "Joshua Daniel",
    role: "Angular Developer",
    location: "Madurai, Tamil Nadu, India",
    experienceYears: 1.5,
    openToWork: true,
    skills: {
      frontend: [
        "Angular",
        "React.js",
        "JavaScript",
        "TypeScript",
        "HTML5",
        "CSS3",
        "Bootstrap 5",
        "Tailwind CSS",
      ],
      angular: [
        "Components",
        "Routing",
        "Reactive Forms",
        "RxJS",
        "Services",
        "REST API Integration",
        "Signals",
      ],
      backend: [
        "Node.js",
        "Express.js",
        "JWT Authentication",
        "REST API",
        "WebSockets",
      ],
      database: ["MySQL", "PostgreSQL"],
      tools: ["Git", "GitHub", "Postman", "VS Code", "Netlify", "Vercel"],
    },
    focus: "Frontend Development & Responsive Web Applications",
    contact: { email: EMAIL },
  };

  /* ── JSON editor ── */
  private readonly jsonText = JSON.stringify(this.profile, null, 2);
  readonly jsonLines: Seg[][] = this.jsonText
    .split("\n")
    .map((l) => this.highlight(l));
  readonly copied = signal(false);

  /* ── Terminal ── */
  readonly chips = [
    "help",
    "whoami",
    "skills",
    "stack --top",
    "ls",
    "cat about.txt",
    "cat skills.json",
    "cat contact.txt",
    "neofetch",
    "pwd",
    "date",
    "echo Hello",
    "history",
    "resume",
    "hire-me",
    "clear",
  ];
  private readonly commandNames = [
    "help",
    "whoami",
    "skills",
    "stack --top",
    "ls",
    "cat",
    "neofetch",
    "pwd",
    "date",
    "echo",
    "history",
    "resume",
    "hire-me",
    "clear",
  ];
  private readonly files = ["about.txt", "skills.json", "contact.txt"];

  readonly lastLogin = new Date().toDateString();
  readonly lines = signal<Line[]>([
    line(s("Welcome to joshua.dev. Tap a command or type it below.")),
  ]);
  command = "";
  private history: string[] = [];
  private historyIndex = 0;

  private readonly screen = viewChild<ElementRef<HTMLElement>>("screen");
  private readonly prompt = viewChild<ElementRef<HTMLInputElement>>("cli");

  ngAfterViewInit(): void {
    AOS.init({ duration: 700, easing: "ease-out", once: true, offset: 80 });
  }

  showMore() {
    this.showFullBio = !this.showFullBio;
  }

  setMode(mode: Mode): void {
    this.activeMode.set(mode);
    if (mode === "terminal") this.scrollToBottom();
  }

  focusPrompt(): void {
    if (!window.getSelection()?.toString()) {
      this.prompt()?.nativeElement.focus({ preventScroll: true });
    }
  }

  onTerminalKey(event: KeyboardEvent): void {
    const key = event.key.toLowerCase();

    if (event.ctrlKey && key === "l") {
      event.preventDefault();
      this.lines.set([]);
    } else if (
      event.ctrlKey &&
      key === "c" &&
      !window.getSelection()?.toString()
    ) {
      event.preventDefault();
      this.print({ prompt: true, segs: [s(this.command + "^C")] });
      this.command = "";
    } else if (event.key === "ArrowUp" || event.key === "ArrowDown") {
      event.preventDefault();
      const step = event.key === "ArrowUp" ? -1 : 1;
      this.historyIndex = Math.min(
        Math.max(this.historyIndex + step, 0),
        this.history.length,
      );
      this.command = this.history[this.historyIndex] ?? "";
    } else if (event.key === "Tab" && !event.shiftKey && this.command) {
      this.autocomplete(event);
    }
  }

  private autocomplete(event: KeyboardEvent): void {
    const isCat = this.command.startsWith("cat ");
    const typed = isCat ? this.command.slice(4) : this.command;
    const matches = (isCat ? this.files : this.commandNames).filter((c) =>
      c.startsWith(typed),
    );
    if (!matches.length) return;
    event.preventDefault();
    if (matches.length === 1) {
      this.command = (isCat ? "cat " : "") + matches[0];
    } else {
      this.print(
        { prompt: true, segs: [s(this.command)] },
        line(s(matches.join("   "))),
      );
    }
  }

  runCommand(cmd: string = this.command): void {
    const value = cmd.trim();
    this.command = "";

    if (!value) {
      this.print({ prompt: true, segs: [] });
      return;
    }

    this.history.push(value);
    this.historyIndex = this.history.length;

    if (value.toLowerCase() === "clear") {
      this.lines.set([]);
      return;
    }

    this.print({ prompt: true, segs: [s(value)] }, ...this.respond(value));
  }

  private print(...newLines: Line[]): void {
    this.lines.update((old) => [...old, ...newLines]);
    this.scrollToBottom();
  }

  private scrollToBottom(): void {
    setTimeout(() => {
      const el = this.screen()?.nativeElement;
      if (el) el.scrollTop = el.scrollHeight;
    });
  }

  private respond(input: string): Line[] {
    const [name, ...args] = input.split(/\s+/);
    const arg = args.join(" ");
    const p = this.profile;

    switch (name.toLowerCase()) {
      case "help":
        return this.helpLines();
      case "whoami":
        return [
          line(s(p.name, "c-cyan"), s(` — ${p.role}, ${p.location}`)),
          line(s("I build responsive web applications with Angular.")),
        ];
      case "skills":
        return Object.entries(p.skills).flatMap(([group, list]) => [
          line(s(`▸ ${group}`, "c-magenta")),
          line(s("  " + list.join(" · "))),
        ]);
      case "stack":
        return [
          line(
            s("frontend  ", "c-magenta"),
            s("Angular, React.js, TypeScript, Tailwind CSS"),
          ),
          line(
            s("backend   ", "c-magenta"),
            s("Node.js, Express.js, WebSockets"),
          ),
          line(s("database  ", "c-magenta"), s("MySQL, PostgreSQL")),
        ];
      case "ls":
        return [
          line(
            s(this.files.join("   "), "c-blue"),
            s("   "),
            s("resume.pdf", "c-red", RESUME_URL),
          ),
        ];
      case "cat":
        switch (arg) {
          case "about.txt":
            return this.respond("whoami");
          case "skills.json":
            return JSON.stringify({ skills: p.skills }, null, 2)
              .split("\n")
              .map((l) => ({ segs: this.highlight(l) }));
          case "contact.txt":
            return this.respond("hire-me");
          default:
            return [
              line(
                s(
                  arg
                    ? `cat: ${arg}: No such file or directory`
                    : "usage: cat <file>",
                  "c-red",
                ),
              ),
            ];
        }
      case "neofetch":
        return [
          line(s("joshua", "c-green"), s("@"), s("dev", "c-green")),
          line(s("----------", "c-dim")),
          ...[
            ["Role", p.role],
            ["Location", p.location],
            ["Uptime", `${p.experienceYears} years of professional experience`],
            ["Shell", "zsh"],
            ["Editor", "Angular 19 + TypeScript"],
          ].map(([k, v]) => line(s(k + ": ", "c-cyan"), s(v))),
        ];
      case "hire-me":
        return [
          line(s("✔ Open to opportunities", "c-green")),
          line(s("  email: "), s(EMAIL, "c-cyan", "mailto:" + EMAIL)),
        ];
      case "resume":
        this.resumePreview.openPreview();
        return [
          line(
            s("→ ", "c-green"),
            s("Open Joshua-Daniel-Resume.pdf", "c-cyan", RESUME_URL),
          ),
        ];
      case "pwd":
        return [line(s("/home/joshua/portfolio"))];
      case "date":
        return [line(s(new Date().toString()))];
      case "echo":
        return [line(s(arg))];
      case "history":
        return this.history.map((h, i) =>
          line(s(String(i + 1).padStart(4) + "  ", "c-dim"), s(h)),
        );
      default:
        return [line(s(`zsh: command not found: ${name}`, "c-red"))];
    }
  }

  private helpLines(): Line[] {
    const rows = [
      ["help", "show this list"],
      ["whoami", "who I am"],
      ["skills", "technical skills"],
      ["stack --top", "main tools"],
      ["ls", "list files"],
      ["cat <file>", "read a file"],
      ["neofetch", "profile summary"],
      ["pwd", "current folder"],
      ["date", "date and time"],
      ["echo <text>", "print text"],
      ["history", "past commands"],
      ["resume", "open my resume"],
      ["hire-me", "get in touch"],
      ["clear", "clear the screen"],
    ];
    return [
      ...rows.map(([c, d]) => ({
        help: true,
        segs: [s(c, "c-green"), s(d, "c-dim")],
      })),
      line(s("Tab completes, ↑ ↓ browse history.", "c-dim")),
    ];
  }

  /** Splits one line of formatted JSON into coloured tokens. */
  private highlight(text: string): Seg[] {
    const pattern =
      /("(?:\\.|[^"\\])*")(?=\s*:)|("(?:\\.|[^"\\])*")|(true|false|null)|(-?\d+(?:\.\d+)?)|([{}\[\]])|([^"{}\[\]\dtfn-]+|.)/g;
    const classes = ["j-key", "j-str", "j-bool", "j-num", "j-brace", ""];
    return Array.from(text.matchAll(pattern), (m) =>
      s(m[0], classes[m.slice(1).findIndex((g) => g !== undefined)]),
    );
  }

  async copyJson(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.jsonText);
      this.copied.set(true);
      setTimeout(() => this.copied.set(false), 1500);
    } catch {
      this.copied.set(false);
    }
  }
}
