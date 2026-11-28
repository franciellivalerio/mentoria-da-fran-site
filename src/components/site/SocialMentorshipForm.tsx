import { Link } from "@tanstack/react-router";
import { CircleAlert, MessageCircle } from "lucide-react";
import { useState, type FormEvent, type InvalidEvent } from "react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { AVAILABLE_DAYS, AVAILABLE_TIMES, whatsappUrl } from "@/lib/contact";

export const SOCIAL_PLANS = [
  { id: "avulso_social", label: "Sessão Avulsa Social | R$ 49,90" },
  { id: "mensal_social", label: "Acompanhamento Mensal Social | R$ 179,90" },
  { id: "indefinido_social", label: "Ainda não sei, gostaria de conversar" },
] as const;
export type SocialPlanId = (typeof SOCIAL_PLANS)[number]["id"];

const INTERESTS = [
  "Currículo",
  "LinkedIn",
  "Posicionamento profissional",
  "Preparação para entrevistas",
  "Recolocação profissional",
  "Transição de carreira",
  "Planejamento de carreira",
  "Desenvolvimento técnico",
  "Desenvolvimento comportamental",
  "Roadmap e plano de estudos",
  "Plano de Desenvolvimento Individual",
  "Outros",
] as const;
const MOMENTS = [
  "Estudante",
  "Em busca da primeira oportunidade",
  "Desempregado(a)",
  "Empregado(a)",
  "Em transição de carreira",
  "Profissional autônomo(a)",
  "Outro",
] as const;
const MOTIVATIONS = [
  "Estou buscando minha primeira oportunidade profissional",
  "Estou desempregado(a)",
  "Estou passando por uma transição de carreira",
  "Possuo limitações financeiras neste momento",
  "Busco uma alternativa mais acessível de desenvolvimento profissional",
  "Outro",
  "Prefiro não informar",
] as const;
const inputClass =
  "h-11 rounded-xl border-input bg-card/70 px-4 text-foreground focus-visible:ring-2 focus-visible:ring-ring";
const optionClass =
  "flex cursor-pointer items-start gap-3 rounded-xl border border-input bg-card/60 px-4 py-3 text-sm leading-snug transition-colors hover:border-primary/40 has-[:checked]:border-primary/55 has-[:checked]:bg-primary/10 focus-within:ring-2 focus-within:ring-ring";

function selected(data: FormData, name: string) {
  return data.getAll(name).map(String);
}

export function SocialMentorshipForm({
  plan,
  onPlanChange,
}: {
  plan: SocialPlanId;
  onPlanChange: (plan: SocialPlanId) => void;
}) {
  const [error, setError] = useState<string | null>(null);

  function warn(message: string) {
    setError(message);
    toast.error(message, { id: "social-required-fields" });
  }

  function onInvalid(event: InvalidEvent<HTMLFormElement>) {
    event.preventDefault();
    warn("Preencha os campos obrigatórios e confira os formatos de e-mail, WhatsApp e LinkedIn.");
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const phone = String(data.get("whatsapp") ?? "").trim();
    const linkedin = String(data.get("linkedin") ?? "").trim();
    const moment = String(data.get("professionalMoment") ?? "").trim();
    const area = String(data.get("area") ?? "").trim();
    const goal = String(data.get("goal") ?? "").trim();
    const interests = selected(data, "interests");
    const motivations = selected(data, "socialMotivation");
    const days = selected(data, "availableDays");
    const times = selected(data, "availableTimes");
    const chosenPlan = SOCIAL_PLANS.find((item) => item.id === data.get("mentorshipPlan"));

    if (!name || !email || !phone || !moment || !chosenPlan) {
      warn("Preencha nome, e-mail, WhatsApp, momento profissional e plano de interesse.");
      form.reportValidity();
      return;
    }
    if (interests.length === 0) {
      warn("Selecione pelo menos um interesse.");
      return;
    }
    if (days.length === 0 || times.length === 0) {
      warn("Selecione pelo menos um dia e um horário disponível.");
      return;
    }
    if (data.get("legalAcceptance") !== "on") {
      warn("Leia e aceite as Regras e Condições e a Política de Privacidade.");
      return;
    }

    const blocks = [
      "Olá, Fran! 🤎",
      "Gostaria de conversar sobre a *Mentoria Social*. Organizei minhas informações abaixo:",
      "🤎 *Modalidade de interesse*\nMentoria Social",
      `👤 *Nome*\n${name}`,
      `📧 *E-mail*\n${email}`,
      `📱 *WhatsApp*\n${phone}`,
      `💼 *Momento profissional*\n${moment}`,
      ...(area ? [`🎓 *Profissão ou área de interesse*\n${area}`] : []),
      ...(linkedin ? [`🔗 *LinkedIn*\n${linkedin}`] : []),
      `🎯 *Principais interesses*\n${interests.join(", ")}`,
      ...(motivations.length
        ? [`🤎 *Motivação para a modalidade social*\n${motivations.join(", ")}`]
        : []),
      `📅 *Disponibilidade*\nDias: ${days.join(", ")}\nHorários: ${times.join(", ")}`,
      `📋 *Plano de interesse*\n${chosenPlan.label}`,
      ...(goal ? [`🚀 *O que desejo alcançar com a mentoria*\n${goal}`] : []),
      "Fico no aguardo para combinarmos os próximos passos. 🤎",
      `Origem: ${data.get("origin")} | Modalidade: ${data.get("modality")} | Plano: ${chosenPlan.id} | Página de origem: ${data.get("sourcePage")}`,
    ];
    setError(null);
    window.open(whatsappUrl(blocks.join("\n\n")), "_blank", "noopener,noreferrer");
    toast.success("WhatsApp aberto com a sua mensagem pronta.");
  }

  return (
    <section
      id="participar"
      className="mx-auto max-w-5xl scroll-mt-28 px-4 py-16 sm:px-6"
      aria-labelledby="social-form-title"
    >
      <div className="mb-8 max-w-3xl">
        <span className="eyebrow text-primary">Seu próximo passo</span>
        <h2 id="social-form-title" className="mt-4 font-display text-3xl font-semibold md:text-4xl">
          Vamos construir sua próxima etapa profissional?
        </h2>
        <p className="reading-copy mt-4 text-muted-foreground">
          Compartilhe um pouco sobre você, seu momento profissional e o que deseja alcançar. Essas
          informações me ajudarão a compreender suas necessidades e oferecer um direcionamento mais
          personalizado.
        </p>
      </div>
      <div className="surface rounded-[1.75rem] p-6 sm:p-8 md:p-10">
        <form
          onSubmit={onSubmit}
          onInvalid={onInvalid}
          onChange={() => error && setError(null)}
          className="space-y-9"
        >
          <input type="hidden" name="origin" value="mentoria_social" />
          <input type="hidden" name="modality" value="social" />
          <input type="hidden" name="sourcePage" value="/mentoria-social" />
          <p className="text-sm text-muted-foreground">
            Campos marcados com <span className="font-semibold text-primary">*</span> são
            obrigatórios.
          </p>
          <fieldset className="space-y-5">
            <legend className="mb-4 font-display text-xl font-semibold">Dados pessoais</legend>
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="social-name">
                  Nome completo <span className="text-primary">*</span>
                </Label>
                <Input
                  id="social-name"
                  name="name"
                  required
                  autoComplete="name"
                  className={inputClass}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="social-email">
                  E-mail <span className="text-primary">*</span>
                </Label>
                <Input
                  id="social-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  className={inputClass}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="social-phone">
                  WhatsApp <span className="text-primary">*</span>
                </Label>
                <Input
                  id="social-phone"
                  name="whatsapp"
                  type="tel"
                  required
                  autoComplete="tel"
                  placeholder="(21) 99999-9999"
                  className={inputClass}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="social-linkedin">
                  LinkedIn{" "}
                  <span className="text-sm font-normal text-muted-foreground">(opcional)</span>
                </Label>
                <Input
                  id="social-linkedin"
                  name="linkedin"
                  type="url"
                  inputMode="url"
                  placeholder="https://linkedin.com/in/seu-perfil"
                  className={inputClass}
                />
              </div>
            </div>
          </fieldset>
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="social-moment">
                Momento profissional <span className="text-primary">*</span>
              </Label>
              <select
                id="social-moment"
                name="professionalMoment"
                required
                defaultValue=""
                className={`${inputClass} w-full border`}
              >
                <option value="" disabled>
                  Selecione uma opção
                </option>
                {MOMENTS.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="social-area">
                Profissão ou área de interesse{" "}
                <span className="text-sm font-normal text-muted-foreground">(opcional)</span>
              </Label>
              <Input id="social-area" name="area" className={inputClass} />
            </div>
          </div>
          <fieldset aria-required="true">
            <legend className="text-sm font-medium">
              Principais interesses <span className="text-primary">*</span>
            </legend>
            <p className="mt-1 text-sm text-muted-foreground">Você pode marcar mais de um.</p>
            <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {INTERESTS.map((item) => (
                <label key={item} className={optionClass}>
                  <input
                    type="checkbox"
                    name="interests"
                    value={item}
                    className="mt-0.5 size-4 shrink-0 accent-primary"
                  />
                  {item}
                </label>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend className="text-sm font-medium">
              O que motivou seu interesse pela Mentoria Social?{" "}
              <span className="font-normal text-muted-foreground">(opcional)</span>
            </legend>
            <p className="mt-1 text-sm text-muted-foreground">
              Você pode marcar mais de um. Sua resposta ajuda a entender seu contexto; não existe
              seleção ou comprovação de renda.
            </p>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {MOTIVATIONS.map((item) => (
                <label key={item} className={optionClass}>
                  <input
                    type="checkbox"
                    name="socialMotivation"
                    value={item}
                    className="mt-0.5 size-4 shrink-0 accent-primary"
                  />
                  {item}
                </label>
              ))}
            </div>
          </fieldset>
          <div className="grid gap-6 md:grid-cols-2">
            <fieldset aria-required="true">
              <legend className="text-sm font-medium">
                Dias disponíveis <span className="text-primary">*</span>
              </legend>
              <p className="mt-1 text-sm text-muted-foreground">De segunda a quinta-feira.</p>
              <div className="mt-3 grid gap-3 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
                {AVAILABLE_DAYS.map((item) => (
                  <label key={item} className={optionClass}>
                    <input
                      type="checkbox"
                      name="availableDays"
                      value={item}
                      className="mt-0.5 size-4 shrink-0 accent-primary"
                    />
                    {item}
                  </label>
                ))}
              </div>
            </fieldset>
            <fieldset aria-required="true">
              <legend className="text-sm font-medium">
                Horários disponíveis <span className="text-primary">*</span>
              </legend>
              <p className="mt-1 text-sm text-muted-foreground">Horários a partir das 19h.</p>
              <div className="mt-3 grid grid-cols-3 gap-3 md:grid-cols-1 lg:grid-cols-3">
                {AVAILABLE_TIMES.map((item) => (
                  <label key={item} className={optionClass}>
                    <input
                      type="checkbox"
                      name="availableTimes"
                      value={item}
                      className="mt-0.5 size-4 shrink-0 accent-primary"
                    />
                    {item}
                  </label>
                ))}
              </div>
            </fieldset>
          </div>
          <fieldset aria-required="true">
            <legend className="text-sm font-medium">
              Plano de interesse <span className="text-primary">*</span>
            </legend>
            <div className="mt-3 grid gap-3 md:grid-cols-3">
              {SOCIAL_PLANS.map((item) => (
                <label key={item.id} className={optionClass}>
                  <input
                    type="radio"
                    name="mentorshipPlan"
                    value={item.id}
                    required
                    checked={plan === item.id}
                    onChange={() => onPlanChange(item.id)}
                    className="mt-0.5 size-4 shrink-0 accent-primary"
                  />
                  {item.label}
                </label>
              ))}
            </div>
          </fieldset>
          <div className="space-y-2">
            <Label htmlFor="social-goal">
              O que você deseja alcançar com a mentoria?{" "}
              <span className="text-sm font-normal text-muted-foreground">(opcional)</span>
            </Label>
            <Textarea
              id="social-goal"
              name="goal"
              rows={5}
              className="rounded-xl border-input bg-card/70 px-4 py-3 text-foreground focus-visible:ring-2 focus-visible:ring-ring"
            />
          </div>
          <div className="rounded-2xl border border-input bg-card/50 p-5">
            <div className="flex items-start gap-3">
              <input
                id="social-legal"
                name="legalAcceptance"
                type="checkbox"
                required
                className="mt-1 size-4 shrink-0 accent-primary"
              />
              <label htmlFor="social-legal" className="text-base leading-relaxed">
                Li e concordo com as{" "}
                <Link
                  to="/regras-e-condicoes"
                  className="font-semibold text-primary underline underline-offset-4"
                >
                  Regras e Condições
                </Link>{" "}
                e declaro estar ciente da{" "}
                <Link
                  to="/privacidade"
                  className="font-semibold text-primary underline underline-offset-4"
                >
                  Política de Privacidade
                </Link>
                . <span className="text-primary">*</span>
              </label>
            </div>
            <p className="mt-3 pl-7 text-sm text-muted-foreground">
              Os dados são usados para preparar sua conversa com a Fran. O site não armazena o
              formulário; você revisa e envia a mensagem pelo WhatsApp. Não há autorização de
              publicidade neste formulário.
            </p>
          </div>
          {error && (
            <div
              role="alert"
              className="flex items-start gap-3 rounded-xl border border-primary/35 bg-primary/10 px-4 py-3 text-sm"
            >
              <CircleAlert className="mt-0.5 size-4 shrink-0 text-primary" />
              <span>{error}</span>
            </div>
          )}
          <div className="flex flex-col items-start gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="submit"
              className="primary-button inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-primary-foreground transition-all hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:w-auto"
            >
              <MessageCircle className="size-4" />
              Enviar meu interesse na Mentoria Social
            </button>
            <p className="max-w-sm text-xs leading-relaxed text-muted-foreground">
              O WhatsApp abrirá com a mensagem pronta para sua revisão e envio.
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}
