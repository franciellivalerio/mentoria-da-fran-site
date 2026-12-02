import { createFileRoute } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, Check, HeartHandshake } from "lucide-react";
import { useState } from "react";
import { SocialMentorshipForm, type SocialPlanId } from "@/components/site/SocialMentorshipForm";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Toaster } from "@/components/ui/sonner";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const TITLE = "Mentoria Social de Carreira | Mentoria da Fran";
const DESCRIPTION =
  "Mentoria de carreira com valores acessíveis, encontros individuais e orientação personalizada. Conheça a sessão avulsa social e o acompanhamento mensal.";

export const Route = createFileRoute("/mentoria-social")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: "https://mentoriadafran.netlify.app/mentoria-social" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
  }),
  component: SocialMentorshipPage,
});

const AUDIENCES = [
  ["Estudantes", "Pessoas que desejam se preparar para o mercado de trabalho."],
  ["Profissionais desempregados", "Pessoas que buscam recolocação profissional."],
  ["Em transição de carreira", "Pessoas que desejam ingressar em uma nova área."],
  ["Em início de carreira", "Pessoas que precisam de direcionamento e desenvolvimento."],
  [
    "Com limitações financeiras",
    "Profissionais que desejam evoluir, mas não conseguem investir nos valores convencionais da mentoria.",
  ],
] as const;
const DEVELOPMENT = [
  "Planejamento e direcionamento de carreira",
  "Análise e otimização de currículo",
  "Otimização de perfil no LinkedIn",
  "Posicionamento profissional",
  "Preparação para entrevistas",
  "Estratégias de candidatura e busca de oportunidades",
  "Desenvolvimento de competências técnicas",
  "Desenvolvimento de competências comportamentais",
  "Construção de Plano de Desenvolvimento Individual (PDI)",
  "Roadmaps e planos de estudos personalizados",
  "Orientação para transição de carreira",
  "Autonomia e confiança profissional",
] as const;
const PLANS = [
  {
    id: "avulso_social" as const,
    name: "Sessão Avulsa Social",
    price: "R$ 49,90",
    reference: "R$ 99,90",
    period: "por sessão",
    description:
      "Ideal para uma orientação pontual, esclarecer dúvidas ou trabalhar uma necessidade profissional específica.",
    features: [
      "1 encontro individual e on-line",
      "30 minutos de atendimento",
      "Orientação personalizada",
      "Direcionamento estratégico",
      "Materiais de apoio conforme a necessidade",
      "Suporte relacionado ao tema trabalhado",
    ],
    cta: "Quero uma sessão avulsa social",
  },
  {
    id: "mensal_social" as const,
    name: "Acompanhamento Mensal Social",
    price: "R$ 179,90",
    reference: "R$ 249,90",
    period: "por mês",
    description:
      "Ideal para desenvolver a carreira de forma estruturada, com acompanhamento contínuo, orientação estratégica e planejamento personalizado.",
    features: [
      "4 encontros individuais e on-line",
      "30 minutos por encontro",
      "Acompanhamento semanal",
      "Planejamento de carreira personalizado",
      "Materiais de apoio e desenvolvimento",
      "Suporte entre as sessões",
      "Acompanhamento da evolução profissional",
      "Ajustes de estratégias conforme a necessidade",
    ],
    cta: "Quero acompanhamento mensal social",
  },
] as const;
const JOURNEY = [
  [
    "01",
    "Manifestação de interesse",
    "Preencha o formulário e compartilhe um pouco sobre seu momento profissional e seus objetivos.",
  ],
  [
    "02",
    "Contato e agendamento",
    "Após o envio, entrarei em contato para alinharmos os detalhes, a contratação e a disponibilidade de horários.",
  ],
  [
    "03",
    "Diagnóstico e alinhamento",
    "No primeiro encontro, vamos compreender seu momento profissional, seus desafios, expectativas e necessidades.",
  ],
  [
    "04",
    "Desenvolvimento",
    "Vamos trabalhar estratégias, competências e ações práticas de acordo com seus objetivos profissionais e a modalidade contratada.",
  ],
] as const;
const FAQ = [
  [
    "A Mentoria Social é diferente da mentoria convencional?",
    "A Mentoria Social mantém a mesma metodologia, dedicação, qualidade de orientação e personalização. As principais diferenças estão nos valores e na duração dos encontros, que são de 30 minutos.",
  ],
  [
    "Preciso comprovar minha renda?",
    "Não. A proposta é facilitar o acesso ao desenvolvimento profissional, sem criar barreiras burocráticas.",
  ],
  [
    "Existe limite de vagas sociais?",
    "Não existe uma quantidade fixa de vagas sociais. Os atendimentos são realizados conforme a disponibilidade da agenda.",
  ],
  [
    "Quando acontecem os encontros?",
    "Os encontros são realizados durante a semana, mediante agendamento e disponibilidade.",
  ],
  [
    "Receberei materiais personalizados?",
    "Sim. Os materiais são disponibilizados de acordo com os objetivos e necessidades trabalhados durante a mentoria.",
  ],
  [
    "Terei suporte entre os encontros?",
    "Sim. O suporte é oferecido conforme a modalidade contratada e os temas trabalhados.",
  ],
  [
    "Posso renovar meu acompanhamento mensal social?",
    "Sim. A renovação pode ser realizada conforme seu interesse e a disponibilidade da agenda.",
  ],
  [
    "A mentoria garante uma oportunidade de emprego?",
    "Não. A mentoria oferece orientação, estratégias, ferramentas e desenvolvimento profissional, mas não garante contratações, promoções ou resultados específicos em processos seletivos.",
  ],
] as const;

function SocialMentorshipPage() {
  const [plan, setPlan] = useState<SocialPlanId>("indefinido_social");
  function choosePlan(id: SocialPlanId) {
    setPlan(id);
    document.getElementById("participar")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  return (
    <SiteLayout>
      <section className="hero-glow mx-auto max-w-6xl px-4 pb-16 pt-16 sm:px-6 md:pb-20 md:pt-24">
        <div className="relative grid gap-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(17rem,0.6fr)] lg:items-center">
          <div>
            <span className="eyebrow text-primary">Mentoria Social</span>
            <h1 className="mt-5 max-w-[24ch] font-display text-4xl font-semibold leading-[1.12] tracking-tight text-balance md:text-5xl">
              Desenvolvimento profissional acessível. Oportunidades para todos.
            </h1>
            <p className="mt-6 max-w-[54ch] text-xl font-semibold leading-snug text-heading">
              Sua condição financeira não precisa ser uma barreira para o seu desenvolvimento
              profissional.
            </p>
            <p className="reading-copy mt-5 max-w-[65ch] text-muted-foreground">
              A Mentoria Social nasceu com o propósito de ampliar o acesso à orientação de carreira,
              oferecendo acompanhamento individualizado, estratégias personalizadas e materiais de
              desenvolvimento profissional por valores mais acessíveis.
            </p>
            <p className="reading-copy mt-3 max-w-[65ch] text-muted-foreground">
              A mesma dedicação, metodologia e compromisso com a sua evolução, em um formato pensado
              para ampliar oportunidades.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#participar"
                className="primary-button inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-6 py-3 text-center text-sm font-semibold text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                Quero participar da Mentoria Social <ArrowRight className="size-4" />
              </a>
              <a
                href="#planos-sociais"
                className="secondary-button inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-6 py-3 text-center text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                Conhecer os planos <ArrowDown className="size-4" />
              </a>
            </div>
          </div>
          <div className="surface relative rounded-[2rem] p-8 text-center sm:p-10">
            <HeartHandshake
              aria-hidden="true"
              className="mx-auto size-12 text-primary"
              strokeWidth={1.3}
            />
            <p className="mt-7 font-display text-2xl leading-snug">
              Seu desenvolvimento merece espaço.
            </p>
            <div className="mx-auto mt-6 h-px w-16 bg-terracotta/50" />
            <p className="reading-copy mt-6 text-muted-foreground">
              Orientação individual, prática e alinhada ao seu momento.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="surface rounded-[1.75rem] p-7 sm:p-10 md:p-12">
          <span className="eyebrow text-primary">Uma mensagem da Fran</span>
          <h2 className="mt-4 font-display text-3xl font-semibold">
            Por que a Mentoria Social existe?
          </h2>
          <div className="reading-copy mt-6 max-w-4xl space-y-4 text-muted-foreground">
            <p>
              Acredito que todas as pessoas merecem a oportunidade de construir uma carreira
              alinhada aos seus objetivos, independentemente do momento financeiro que estejam
              vivendo.
            </p>
            <p>
              Sei que investir no desenvolvimento profissional nem sempre é fácil, especialmente
              para quem está buscando a primeira oportunidade, passando por uma transição de
              carreira ou enfrentando desafios financeiros.
            </p>
            <p>
              Por isso, criei a Mentoria Social: uma modalidade que mantém o compromisso com a
              qualidade, a personalização e o desenvolvimento de cada mentorado, oferecendo
              condições mais acessíveis para transformar conhecimento em oportunidades.
            </p>
          </div>
          <p className="mt-7 font-label text-sm font-semibold text-heading">
            Francielli Valerio{" "}
            <span className="font-normal text-muted-foreground">
              | Engenheira de Dados e Mentora de Carreira
            </span>
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <span className="eyebrow text-primary">Para quem é</span>
        <h2 className="mt-4 font-display text-3xl font-semibold md:text-4xl">
          Diferentes momentos, o mesmo direito de avançar.
        </h2>
        <p className="reading-copy mt-3 max-w-3xl text-muted-foreground">
          Estes são exemplos de quem pode se beneficiar da Mentoria Social. Não são critérios de
          aprovação.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {AUDIENCES.map(([title, description], index) => (
            <div key={title} className="glass-card rounded-2xl p-6">
              <span className="font-display text-2xl text-terracotta" aria-hidden="true">
                0{index + 1}
              </span>
              <h3 className="mt-3 font-display text-xl font-semibold">{title}</h3>
              <p className="reading-copy mt-2 text-muted-foreground">{description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="surface rounded-[1.75rem] p-7 sm:p-10 md:p-12">
          <span className="eyebrow text-primary">Desenvolvimento personalizado</span>
          <h2 className="mt-4 font-display text-3xl font-semibold md:text-4xl">
            O que você pode desenvolver?
          </h2>
          <p className="reading-copy mt-3 max-w-3xl text-muted-foreground">
            Os temas trabalhados são definidos de acordo com as necessidades e objetivos de cada
            mentorado.
          </p>
          <ul className="mt-8 grid gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
            {DEVELOPMENT.map((item) => (
              <li
                key={item}
                className="reading-copy flex items-start gap-3 border-b border-line pb-3"
              >
                <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-support" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="planos-sociais" className="mx-auto max-w-6xl scroll-mt-28 px-4 py-16 sm:px-6">
        <span className="eyebrow text-primary">Planos sociais</span>
        <h2 className="mt-4 font-display text-3xl font-semibold md:text-4xl">
          Escolha o acompanhamento para o seu momento.
        </h2>
        <p className="reading-copy mt-3 max-w-3xl text-muted-foreground">
          Encontros individuais e on-line, com 30 minutos de duração. A contratação depende da
          disponibilidade real da agenda.
        </p>
        <div className="mt-9 grid gap-5 lg:grid-cols-2">
          {PLANS.map((item) => (
            <div key={item.id} className="glass-card flex h-full flex-col rounded-2xl p-7 sm:p-8">
              <h3 className="font-display text-2xl font-semibold">{item.name}</h3>
              <p className="reading-copy mt-2 text-muted-foreground">{item.description}</p>
              <div className="mt-6">
                <span className="font-display text-4xl text-terracotta">{item.price}</span>
                <span className="ml-2 text-sm text-muted-foreground">{item.period}</span>
                <p className="mt-1 text-sm text-muted-foreground">
                  Valor convencional de referência: {item.reference}
                </p>
              </div>
              <ul className="reading-copy mt-6 flex-1 space-y-2 border-t border-line pt-6">
                {item.features.map((feature) => (
                  <li key={feature} className="flex gap-2">
                    <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-support" />
                    {feature}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => choosePlan(item.id)}
                className="primary-button mt-8 rounded-xl px-5 py-3 text-sm font-semibold text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                {item.cta}
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <span className="eyebrow text-primary">Como funciona</span>
        <h2 className="mt-4 font-display text-3xl font-semibold md:text-4xl">
          Uma jornada construída com você.
        </h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {JOURNEY.map(([number, title, description]) => (
            <div key={number} className="glass-card rounded-2xl p-6">
              <span className="font-display text-3xl text-terracotta">{number}</span>
              <h3 className="mt-4 font-display text-lg font-semibold">{title}</h3>
              <p className="reading-copy mt-2 text-muted-foreground">{description}</p>
            </div>
          ))}
        </div>
      </section>

      <SocialMentorshipForm plan={plan} onPlanChange={setPlan} />

      <section className="mx-auto max-w-4xl px-4 pb-24 pt-14 sm:px-6">
        <span className="eyebrow text-primary">Perguntas frequentes</span>
        <h2 className="mt-4 font-display text-3xl font-semibold md:text-4xl">
          Dúvidas sobre a Mentoria Social
        </h2>
        <Accordion type="single" collapsible className="mt-8 space-y-3">
          {FAQ.map(([question, answer], index) => (
            <AccordionItem
              key={question}
              value={`social-${index}`}
              className="glass-card rounded-2xl px-6 last:border-b"
            >
              <AccordionTrigger className="py-5 text-left text-base font-semibold hover:no-underline">
                {question}
              </AccordionTrigger>
              <AccordionContent className="reading-copy pb-5 text-muted-foreground">
                {answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>
      <Toaster />
    </SiteLayout>
  );
}
