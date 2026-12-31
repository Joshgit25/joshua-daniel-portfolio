import { CommonModule, DOCUMENT } from "@angular/common";
import { Component, HostListener, OnDestroy, inject } from "@angular/core";

interface Project {
  id: number; title: string; category: string;
  description: string[]; features: string[];
  challenges: { challenge: string; solution: string }[];
  imgUrl: string; skills: string[];
  liveUrl?: string; githubUrl?: string;
  status: string; accent: string;
}

@Component({
  selector: "app-projects",
  imports: [CommonModule],
  templateUrl: "./projects.component.html",
  styleUrl: "./projects.component.css",
})
export class ProjectsComponent implements OnDestroy {
  private document = inject(DOCUMENT);
  readonly proj = "Projects";
  readonly train = "Development";

  readonly projects: Project[] = [
    {
      id: 1, title: "Waffle Website", imgUrl: "/melt-desserts.png", category: "Frontend Development",
      description: [
        "Developed a responsive waffle website using React.js, HTML, CSS, and Bootstrap.",
        "Focused on creating an attractive user interface, smooth navigation, and responsive layouts for different screen sizes.",
        "Managed source code using Git and GitHub and deployed the application on Vercel.",
      ],
      features: ["Responsive navigation bar", "Interactive product sections", "Mobile-friendly user interface", "Reusable UI components", "Responsive layouts"],
      challenges: [
        { challenge: "Maintaining a consistent layout across different screen sizes.", solution: "Used Bootstrap grid, responsive utilities, and custom CSS media queries." },
        { challenge: "Maintaining a clean and organized codebase.", solution: "Organized the application into reusable React components and managed changes using Git." },
      ],
      skills: ["React.js", "HTML5", "CSS3", "JavaScript", "Bootstrap", "Git", "GitHub", "Vercel"],
      liveUrl: "https://melt-desserts.vercel.app", status: "Live", accent: "#6366f1",
    },
    {
      id: 2, title: "Doctor Appointment Booking System", imgUrl: "/doctor-app.png", category: "Full Stack Development",
      description: [
        "Developed a full-stack doctor appointment booking system using React.js, Node.js, Express.js, and PostgreSQL.",
        "Implemented user registration, login, doctor listings, appointment scheduling, and admin management.",
        "Implemented JWT-based authentication and role-based access for users, doctors, and administrators.",
        "Integrated Razorpay payment gateway for secure online appointment payments.",
      ],
      features: ["User, Doctor, and Admin roles", "User registration and login", "Doctor registration and approval", "Doctor profile and certificate management", "Appointment booking and slot management", "Prevention of duplicate appointment bookings", "Razorpay payment integration", "Admin dashboard and management", "Appointment reminders"],
      challenges: [
        { challenge: "Preventing multiple users from booking the same appointment slot.", solution: "Implemented appointment availability validation and booking checks to prevent duplicate slot bookings." },
        { challenge: "Managing different permissions for users, doctors, and administrators.", solution: "Implemented JWT authentication and role-based authorization." },
        { challenge: "Handling secure online appointment payments.", solution: "Integrated Razorpay payment gateway into the appointment booking workflow." },
      ],
      skills: ["React.js", "JavaScript", "Bootstrap", "Node.js", "Express.js", "PostgreSQL", "JWT", "Razorpay"],
      status: "Developed", accent: "#0d9488",
    },
    {
      id: 3, title: "Real-Time Chat Application", imgUrl: "/chat-app.png", category: "Full Stack Development",
      description: [
        "Developed a real-time chat application inspired by WhatsApp using Angular, Node.js, Express.js, and MySQL.",
        "Implemented user registration, login, JWT authentication, profile updates, and user search functionality.",
        "Integrated WebSocket-based communication to support real-time messaging between users.",
        "Managed source code using Git and GitHub.",
      ],
      features: ["User registration and login", "JWT authentication", "Real-time messaging", "User search functionality", "User profile updates", "Chat interface", "Access and refresh token handling", "Cookie-based token management"],
      challenges: [
        { challenge: "Implementing real-time communication between users.", solution: "Used WebSocket-based communication to exchange messages without repeatedly requesting the server." },
        { challenge: "Improving the user search experience.", solution: "Implemented debouncing to reduce unnecessary API requests while users type." },
        { challenge: "Managing user authentication and session security.", solution: "Implemented access and refresh token handling with cookie-based token management." },
      ],
      skills: ["Angular", "TypeScript", "Bootstrap", "Node.js", "Express.js", "WebSocket", "MySQL", "JWT", "Git", "GitHub"],
      status: "Developed", accent: "#e11d48",
    },
    {
      id: 4, title: "Personal Portfolio Website", imgUrl: "/josh-portfolio.png", category: "Frontend Development",
      description: [
        "Built a responsive personal portfolio with Angular to present my skills, projects and resume.",
        "Created reusable standalone components with smooth section navigation and scroll animations.",
      ],
      features: ["Responsive navbar with mobile menu", "Active section highlighting on scroll", "Theme support", "Project details popup", "Virtual resume and contact sections"],
      challenges: [
        { challenge: "Highlighting the correct menu link while scrolling.", solution: "Checked each section's position on scroll and updated the active link using Angular signals." },
        { challenge: "Stopping the page from scrolling behind open menus and popups.", solution: "Locked body scroll on open and restored it on close and component destroy." },
      ],
      skills: ["Angular", "TypeScript", "HTML5", "CSS3", "Bootstrap"],
      liveUrl: "https://joshuadaniel.netlify.app", status: "Live", accent: "#6c8fff",
    },
    {
      id: 5, title: "Aavederm – Skincare E-commerce Website", imgUrl: "aavederm-ecommerce.png", category: "Frontend Development",
      description: ["Developed a responsive skincare e-commerce website called Aavederm, featuring skincare products for concerns such as acne, serums, and pigmentation, using HTML5, CSS3, Bootstrap, and JavaScript."],
      features: ["Designed a responsive navigation bar with user-friendly navigation.", "Implemented product listing pages to display skincare products.", "Developed detailed product pages with product information.", "Implemented wishlist functionality to save favourite products.", "Developed shopping cart functionality for managing selected products.", "Added login alerts to restrict certain user actions for unauthenticated users.", "Created a clean, modern, and responsive UI for a better shopping experience."],
      challenges: [
        { challenge: "Managing wishlist and cart functionality while restricting access to unauthenticated users.", solution: "Implemented JavaScript-based cart and wishlist management with login alerts for unauthenticated users." },
        { challenge: "Creating a responsive UI and dynamically displaying product listings and details.", solution: "Used Bootstrap and custom CSS for responsive layouts and JavaScript for dynamic product rendering." },
      ],
      skills: ["HTML5", "CSS3", "Bootstrap", "JavaScript"],
      status: "Developed", accent: "#6c8fff",
    },
  ];

  selected: Project | null = null;
  activeId = 1;
  private previousOverflow = "";

  get active(): Project {
    return this.projects.find((p) => p.id === this.activeId) ?? this.projects[0];
  }

  openProject(project: Project): void {
    this.previousOverflow = this.document.body.style.overflow;
    this.selected = project;
    this.document.body.style.overflow = "hidden";
  }

  @HostListener("document:keydown.escape")
  closeProjects(): void {
    if (!this.selected) return;
    this.selected = null;
    this.document.body.style.overflow = this.previousOverflow;
  }

  ngOnDestroy(): void {
    this.closeProjects();
  }
}