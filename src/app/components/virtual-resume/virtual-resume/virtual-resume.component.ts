import { CommonModule } from "@angular/common";
import {
  AfterViewInit,
  Component,
  HostListener,
  inject,
  OnDestroy,
} from "@angular/core";
import AOS from "aos";
import { ResumePreviewService } from "../../../services/resume-preview.service";

type Section = "overview" | "skills" | "projects" | "education";

@Component({
  selector: "app-virtual-resume",
  standalone: true,
  imports: [CommonModule],
  templateUrl: "./virtual-resume.component.html",
  styleUrl: "./virtual-resume.component.css",
})
export class VirtualResumeComponent implements AfterViewInit, OnDestroy {
  firstName = "virtual";
  secondName = "resume";
  public resumePreview = inject(ResumePreviewService);

  readonly sections: Section[] = [
    "overview",
    "skills",
    "projects",
    "education",
  ];
  contents: Section = "overview";

  /** One colour per binder tab. */
  readonly colors: Record<Section, string> = {
    overview: "#5b7cfa",
    skills: "#0d9488",
    projects: "#d9467a",
    education: "#d97706",
  };

  previewResume = "/Joshua_resume.jpeg";
  resumePdf = "/Joshua_Dev.pdf";

  stacks = [
    {
      name: "Frontend",
      tech: [
        "HTML5",
        "CSS3",
        "JavaScript",
        "React.Js",
        "Angular 19",
        "Bootstrap 5",
      ],
    },
    {
      name: "Angular Concepts",
      tech: [
        "Reusable Components",
        "Data Binding",
        "Service-Based Architecture",
        "RxJS",
        "HTTP Interceptors",
        "AuthGuard",
        "AuthService",
        "SessionService",
      ],
    },
    {
      name: "Backend & APIs",
      tech: [
        "Node.js",
        "Express.js",
        "RESTful API Integration",
        "JWT Authentication",
        "Rate Limiting (express-rate-limit)",
      ],
    },
    { name: "Database", tech: ["MySQL"] },
    { name: "Tools & Workflow", tech: ["Git", "GitHub", "Postman", "VS Code"] },
    {
      name: "Environment",
      tech: ["Linux (Ubuntu, Xubuntu)", "Basic Linux Commands"],
    },
  ];

  experience = [
    {
      role: "Angular Developer & Node.js Developer",
      company: "Spiegel Technologies, Madurai",
      period: "Feb 2025 – Jul 2026",
      points: [
        "Developed a P2P web application using Angular 19 with data binding, reusable components and service-based architecture",
        "Built full-stack Admin and User Panels using Angular 19, Node.js and MySQL",
        "Implemented authentication flows using HTTP Interceptors, AuthGuard, AuthService and SessionService",
        "Added API rate limiting with express-rate-limit to protect backend endpoints",
        "Created responsive interfaces with HTML5, CSS3, Bootstrap 5 and TypeScript; tested APIs with Postman",
      ],
    },
    {
      role: "Front-End Developer Intern",
      company: "Techpila Technologies, Madurai",
      period: "Nov 2024 – Jan 2025",
      points: [
        "Worked with HTML, CSS and JavaScript through structured front-end tasks",
        "Built a Login Page, Registration Form and W3Schools-inspired UI",
      ],
    },
  ];

  projects = [
    {
      title: "E-Commerce Website",
      tech: "Angular · TypeScript · REST API · JSON · HTML · CSS · Bootstrap",
      description:
        "Developed and maintained an e-commerce web application with separate admin and user panels to manage products, customers, and shopping activities.",
      points: [
        "Developed responsive user interfaces using Angular.",
        "Implemented CRUD operations for managing application data.",
        "Integrated REST APIs to retrieve and update data.",
        "Worked on admin and user panel functionalities.",
        "Improved usability and responsive layouts across devices.",
      ],
    },
    {
      title: "Trading Website",
      tech: "Angular · TypeScript · REST API · JSON · HTML · CSS · Bootstrap",
      description:
        "Contributed to the development of a trading web application with responsive interfaces and dedicated admin and user panels for managing application data and trading-related information.",
      points: [
        "Developed reusable Angular components.",
        "Implemented CRUD operations for application modules.",
        "Integrated REST APIs for backend communication.",
        "Created responsive layouts using HTML, CSS, and Bootstrap.",
        "Worked on UI improvements and application functionality.",
      ],
    },
  ];

  education = [
    {
      title: "BCOMCA (Computer Application)",
      place: "The American College, Madurai",
      period: "2021 – 2024",
    },
    {
      title: "Higher Secondary Certificate (HSC) — 12th",
      place: "Madurai • Score: 73%",
      period: "2020 – 2021",
    },
  ];

  ngAfterViewInit(): void {
    AOS.init({ duration: 800, easing: "ease-in-out", once: true, offset: 100 });
    AOS.refresh();
  }

  ngOnDestroy(): void {
    AOS.refreshHard();
  }

  selectSection(key: Section): void {
    this.contents = key;
  }

  viewResume(): void {
    this.resumePreview.openPreview();
  }

  @HostListener("document:keydown.escape")
  closeResume(): void {
    this.resumePreview.closePreview();
  }
}
