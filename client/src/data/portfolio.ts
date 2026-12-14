import {
  siCss,
  siGit,
  siGithub,
  siHtml5,
  siReact,
  siVite,
} from "simple-icons";

export const profile = {
  displayName: "Hermes",
  fullName: "Hermes de Almeida Martins Neto",
  degree: "Engenharia de Computação",
  university: "Universidade Ceuma",
  period: "2º período",
} as const;

export const navigationItems = [
  { label: "Início", to: "/" },
  { label: "Sobre", to: "/sobre" },
  { label: "Projetos", to: "/projetos" },
  { label: "Contato", to: "/contato" },
] as const;

export type PortfolioProject = {
  number: string;
  name: string;
  area: string;
  description: string;
};

export const projects: PortfolioProject[] = [
  {
    number: "01",
    name: "Serviço de Avaliação PlusMedia",
    area: "FRONT END",
    description: "Interface para um serviço de avaliação.",
  },
  {
    number: "02",
    name: "Sistema Portuário Evereste",
    area: "FRONT END",
    description: "Experiência de interface para um sistema portuário.",
  },
  {
    number: "03",
    name: "Sistema de Automatização de Clínicas",
    area: "BANCO DE DADOS",
    description: "Projeto de sistema para apoiar a organização de dados de clínicas.",
  },
  {
    number: "04",
    name: "Loja Virtual OutfitMen",
    area: "FRONT END + BANCO DE DADOS",
    description: "Loja virtual de moda masculina, com interface e estrutura de dados.",
  },
  {
    number: "05",
    name: "Base do Clássico DayZ",
    area: "MOBILE",
    description: "Desenvolvimento da base de um launcher mobile para o Clássico DayZ.",
  },
];

export const focusAreas = [
  {
    number: "01",
    title: "Front End",
    description: "Interfaces para produtos e serviços digitais.",
  },
  {
    number: "02",
    title: "Banco de dados",
    description: "Organização e estruturação de dados para aplicações.",
  },
  {
    number: "03",
    title: "Mobile",
    description: "Estudos e desenvolvimento de aplicações para dispositivos móveis.",
  },
] as const;

export const technologyGroups = [
  {
    title: "Front End",
    items: [
      { name: "HTML", icon: siHtml5 },
      { name: "CSS", icon: siCss },
      { name: "React", icon: siReact },
      { name: "Vite", icon: siVite },
    ],
  },
  {
    title: "Versionamento",
    items: [
      { name: "Git", icon: siGit },
      { name: "GitHub", icon: siGithub },
    ],
  },
] as const;
