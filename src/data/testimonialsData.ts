import { TestimonialItem } from "@/types";

export const testimonialsData: TestimonialItem[] = [
  {
    id: "adepha",
    name: "Dr. Manuel Domingos",
    role: "Diretor Geral",
    company: "ADEPHA – Comércio e Prestação de Serviços, LDA",
    quote: "A VIMORAIZ transformou a nossa relação com o fisco em Angola. O acompanhamento rigoroso nas obrigações com a AGT eliminou qualquer risco de pendências e trouxe uma clareza financeira que nunca tínhamos alcançado.",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&h=400&q=80",
    ringColor: "var(--color-brand-blue)", // Azul Corporativo Oficial
    stars: 5
  },
  {
    id: "jfx",
    name: "Eng. Cláudio Santos",
    role: "Administrador Executivo",
    company: "J.F.X – Comércio Geral e Prestação de Serviços (SU), LDA",
    quote: "Trabalhar com a VIMORAIZ é ter a certeza de que as contas da empresa estão em mãos de especialistas sérios. Os relatórios mensais de gestão são fundamentais para as nossas decisões estratégicas de investimento.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&h=400&q=80",
    ringColor: "var(--testimonial-wine)", // Vinho / Carmim
    stars: 5
  },
  {
    id: "aai",
    name: "Teresa Quaresma",
    role: "Diretora Financeira",
    company: "Associação Angolana de Internet",
    quote: "Excelente suporte técnico e prontidão exemplar. A equipa da VIMORAIZ destaca-se pela transparência, confidencialidade no tratamento de dados e cumprimento escrupuloso de todos os prazos legais.",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&h=400&q=80",
    ringColor: "var(--testimonial-slate)", // Slate Navy nobre
    stars: 5
  },
  {
    id: "natercia",
    name: "António Ferreira",
    role: "Sócio-Gerente",
    company: "Natercia Ferreira e Filhos, LDA",
    quote: "A regularização fiscal conduzida pela VIMORAIZ desbloqueou a nossa certidão perante a AGT em tempo recorde, permitindo-nos concorrer a grandes contratos públicos com total conformidade e tranquilidade.",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&h=400&q=80",
    ringColor: "var(--testimonial-crimson)", // Vermelho / Carmim central com anel duplo
    stars: 5
  },
  {
    id: "mindware",
    name: "Afonso Vicente",
    role: "Parceiro Tecnológico",
    company: "Mindware",
    quote: "A VIMORAIZ distingue-se pelo rigor, pela seriedade e pela confiança que imprime em cada relação profissional. É com elevada satisfação que a Mindware se associa a esta parceria, colocando a tecnologia ao serviço de uma gestão mais organizada, segura e eficiente.",
    avatar: "/images/partners/mindware-avatar.png",
    ringColor: "var(--color-brand-mindware)"
  }
];
