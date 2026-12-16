import { createFileRoute, Link } from "@tanstack/react-router";
import { PageIntro, SiteLayout } from "@/components/site/SiteLayout";

const TITLE = "A Mentoria — Mentoria da Fran";
const DESC =
  "Conheça a metodologia da mentoria de carreira e os formatos convencional e social, com orientação individual e planos para diferentes momentos.";

export const Route = createFileRoute("/mentoria")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
    ],
  }),
  component: MentoriaPage,
});

const PHASES = [
  {
    n: "01",
    title: "Diagnóstico",
    text: "Na primeira conversa, entendo sua trajetória, seu momento atual e o que você quer conquistar. Mapeamos dificuldades, pontos fortes e o contexto do mercado para a sua área.",
  },
  {
    n: "02",
    title: "Plano de ação",
    text: "Definimos juntos metas claras, com prazos realistas, e as atividades que você fará entre uma sessão e outra — currículo, LinkedIn, portfólio, estudos ou candidaturas.",
  },
  {
    n: "03",
    title: "Acompanhamento",
    text: "Nos planos de acompanhamento, revisamos o que foi feito e ajustamos a rota. Na sessão avulsa, você sai com orientações e próximos passos para colocar em prática.",
  },
];

const FORMAT = [
  {
    label: "Duração",
    value:
      "Na Mentoria Social, todos os encontros têm 30 minutos. Na convencional, a duração depende do plano e da necessidade do encontro.",
  },
  { label: "Formato", value: "Online, por videochamada, com materiais compartilhados" },
  {
    label: "Entre sessões",
    value: "Nos acompanhamentos, atividades práticas e suporte conforme a modalidade contratada",
  },
  {
    label: "Para quem",
    value:
      "Pessoas em qualquer etapa da trajetória profissional que buscam clareza, desenvolvimento, posicionamento ou apoio para planejar os próximos passos",
  },
];

function MentoriaPage() {
  return (
    <SiteLayout>
      <PageIntro
        eyebrow="A mentoria"
        title="Uma mentoria de carreira para o seu momento."
        description="Na mentoria convencional e na Mentoria Social, a orientação é individual e parte dos seus objetivos. Conheça o método e escolha o formato que faz sentido para você."
      />

      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <span className="eyebrow text-primary">O método</span>
        <h2 className="section-title mt-4">Como funciona a mentoria</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {PHASES.map((p) => (
            <div key={p.n} className="glass-card rounded-2xl p-7">
              <span className="font-display text-3xl font-semibold text-terracotta">{p.n}</span>
              <h3 className="card-title mt-4">{p.title}</h3>
              <p className="reading-copy mt-3 text-muted-foreground text-pretty">
                {p.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <span className="eyebrow text-primary">Modalidades</span>
        <h2 className="section-title mt-4">
          Duas formas de construir seus próximos passos.
        </h2>
        <p className="reading-copy mt-4 max-w-3xl text-muted-foreground">
          As duas modalidades seguem a mesma metodologia e oferecem orientação personalizada. Os
          formatos, a duração dos encontros e os valores mudam conforme o plano.
        </p>

        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          <article className="surface flex h-full flex-col rounded-[1.75rem] p-7 sm:p-9">
            <h3 className="card-title">Mentoria convencional</h3>
            <p className="mt-3 font-label text-lg leading-snug text-muted-foreground sm:text-xl">
              Orientação para cada etapa da carreira
            </p>
            <p className="reading-copy mt-4 text-muted-foreground">
              Encontros individuais e on-line para uma necessidade pontual ou um acompanhamento
              contínuo, com atividades e materiais conforme o plano escolhido.
            </p>
            <ul className="reading-copy mt-6 flex-1 list-disc space-y-3 border-t border-line pl-5 pt-6 text-muted-foreground marker:text-terracotta">
              <li>Sessão avulsa de 30 minutos: R$ 99,90</li>
              <li>Acompanhamento mensal com sessões semanais: R$ 249,90 por mês</li>
              <li>Programa trimestral de 3 meses: R$ 690,90 pelo programa</li>
            </ul>
            <Link
              to="/planos"
              className="secondary-button mt-8 inline-flex min-h-12 items-center justify-center rounded-xl px-6 py-3 text-center text-sm font-semibold transition-all hover:-translate-y-0.5"
            >
              Ver planos convencionais
            </Link>
          </article>

          <article className="surface flex h-full flex-col rounded-[1.75rem] p-7 sm:p-9">
            <h3 className="card-title">Mentoria Social</h3>
            <p className="mt-3 font-label text-lg leading-snug text-muted-foreground sm:text-xl">
              Desenvolvimento profissional mais acessível
            </p>
            <p className="reading-copy mt-4 text-muted-foreground">
              A mesma dedicação e personalização em encontros individuais de 30 minutos, com valores
              pensados para ampliar o acesso à orientação de carreira.
            </p>
            <ul className="reading-copy mt-6 flex-1 list-disc space-y-3 border-t border-line pl-5 pt-6 text-muted-foreground marker:text-terracotta">
              <li>Sessão Avulsa Social de 30 minutos: R$ 49,90</li>
              <li>Acompanhamento Mensal Social com quatro encontros: R$ 179,90 por mês</li>
              <li>Sem comprovação de renda; agendamento conforme a disponibilidade da agenda</li>
            </ul>
            <Link
              to="/mentoria-social"
              className="primary-button mt-8 inline-flex min-h-12 items-center justify-center rounded-xl px-6 py-3 text-center text-sm font-semibold text-primary-foreground transition-all hover:-translate-y-0.5"
            >
              Conhecer a Mentoria Social
            </Link>
          </article>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="surface rounded-[1.75rem] px-8 py-10 md:px-12">
          <span className="eyebrow text-support">Na prática</span>
          <h2 className="section-title mt-4">O que você pode esperar</h2>
          <dl className="mt-8 grid gap-6 md:grid-cols-2">
            {FORMAT.map((f) => (
              <div key={f.label} className="border-t border-line pt-4">
                <dt className="text-base font-semibold sm:text-[1.0625rem]">{f.label}</dt>
                <dd className="reading-copy mt-1 text-muted-foreground">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-20 pt-10 sm:px-6">
        <div className="surface rounded-[1.75rem] px-7 py-9 sm:px-9 md:px-12">
          <span className="eyebrow text-primary">Vamos conversar?</span>
          <h2 className="section-title mt-4 max-w-[28ch]">
            Escolha o próximo passo para a sua carreira.
          </h2>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/contato"
              search={{ assunto: "mentoria" }}
              className="secondary-button inline-flex min-h-12 items-center justify-center rounded-xl px-6 py-3 text-center text-sm font-semibold transition-all hover:-translate-y-0.5"
            >
              Quero fazer mentoria
            </Link>
            <Link
              to="/mentoria-social"
              className="primary-button inline-flex min-h-12 items-center justify-center rounded-xl px-6 py-3 text-center text-sm font-semibold text-primary-foreground transition-all hover:-translate-y-0.5"
            >
              Conhecer a Mentoria Social
            </Link>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
