import { Component, OnInit, inject } from "@angular/core";
import { CommonModule } from "@angular/common";
import { ThemeService } from "../../../services/theme.service";
import AOS from "aos";

interface Skill {
  icon: string;
  name: string;
  color: string;
}

function layout(skills: Skill[]) {
  const perRow = Math.ceil(skills.length / 2);
  return skills.map((skill, i) => {
    const row = i < perRow ? 0 : 1;
    const inRow = row === 0 ? perRow : skills.length - perRow;
    const offset = (row === 0 ? i : i - perRow) - (inRow - 1) / 2;
    const peek = i < 3 ? i - 1 : 0;
    const pos =
      `--cx:${peek * 66}px; --cy:${Math.abs(peek) * 10}px; --cr:${peek * 12}deg;` +
      `--ox:${offset * 92}px; --oy:${(row === 0 ? -170 : -58) + Math.abs(offset) * 6}px; --or:${offset * 5}deg`;
    return { ...skill, pos };
  });
}

@Component({
  selector: "app-skills",
  imports: [CommonModule],
  templateUrl: "./skills.component.html",
  styleUrl: "./skills.component.css",
})
export class SkillsComponent implements OnInit {
  ts = inject(ThemeService);
  tech = "technologies";
  skill = "skills";
  openIndex: number | null = null;

  folders = [
    {
      title: "Frontend",
      cards: layout([
        { icon: "fa-brands fa-angular", name: "Angular", color: "#DD0031" },
        {
          icon: "fa-brands fa-typescript",
          name: "TypeScript",
          color: "#3178C6",
        },
        { icon: "fa-brands fa-js", name: "JavaScript", color: "#F7DF1E" },
        { icon: "fa-brands fa-html5", name: "HTML5", color: "#E34F26" },
        { icon: "fa-brands fa-css3-alt", name: "CSS3", color: "#1572B6" },
        { icon: "fa-brands fa-bootstrap", name: "Bootstrap", color: "#7952B3" },
      ]),
    },
    {
      title: "Backend and data",
      cards: layout([
        { icon: "fa-brands fa-node-js", name: "Node.js", color: "#339933" },
        { icon: "fa-solid fa-plug", name: "REST API", color: "#00A8CC" },
        { icon: "fa-solid fa-key", name: "JWT Auth", color: "#F59E0B" },
        { icon: "fa-solid fa-database", name: "MySQL", color: "#4479A1" },
      ]),
    },
    {
      title: "Tools",
      cards: layout([
        { icon: "fa-brands fa-git-alt", name: "Git", color: "#F05032" },
        { icon: "fa-brands fa-github", name: "GitHub", color: "#E6EDF3" },
        { icon: "fa-solid fa-paper-plane", name: "Postman", color: "#FF6C37" },
        {
          icon: "devicon-vscode-plain",
          name: "VS Code",
          color: "#007ACC",
        },
        { icon: "fa-brands fa-linux", name: "Linux", color: "#F4BC00" },
      ]),
    },
    {
      title: "Hosting",
      cards: layout([
        { icon: "devicon-netlify-plain", name: "Netlify", color: "#00C7B7" },
        { icon: "devicon-vercel-original", name: "Vercel", color: "#FFFFFF" },
      ]),
    },
  ];

  toggle(index: number): void {
    this.openIndex = this.openIndex === index ? null : index;
  }

  ngOnInit(): void {
    AOS.refresh();
  }
}
