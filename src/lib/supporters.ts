export type Supporter = {
  name: string;
  amount: number | null;
  message: string | null;
};

// Nomes informados pela família como parte da corrente.
// Valor e frase só entram quando a pessoa confirmar a doação e autorizar a mensagem.
export const supporters: Array<Supporter> = [
  { name: "Gabriel", amount: null, message: null },
  { name: "Matheus", amount: null, message: null },
  { name: "Luana", amount: null, message: null },
  { name: "Roberta", amount: null, message: null },
];

export const supportMessages: Array<string> = [
  "Cada gesto vira mais cuidado para o Guilherme. Vale a pena entrar nessa.",
  "Que bom ver tanta gente entrando nessa corrente.",
  "O que parece pequeno para você é um dia inteiro de tratamento para ele.",
  "Não espere o valor perfeito: comece com o que puder.",
  "Compartilhar também é uma forma de ajudar.",
];

function wrapIndex(index: number, length: number): number {
  if (length <= 0) {
    return 0;
  }
  return ((index % length) + length) % length;
}

export function supporterAt(index: number, list: Array<Supporter>): Supporter | null {
  if (list.length === 0) {
    return null;
  }
  return list[wrapIndex(index, list.length)] ?? null;
}

export function supportMessageAt(index: number): string {
  return supportMessages[wrapIndex(index, supportMessages.length)] ?? "";
}

export function supporterTotal(list: Array<Supporter>): number {
  return list.reduce(
    (total: number, supporter: Supporter) => total + (supporter.amount ?? 0),
    0,
  );
}

export function hasConfirmedAmount(list: Array<Supporter>): boolean {
  return list.some((supporter: Supporter) => supporter.amount !== null);
}

export function supporterHeadline(person: Supporter, money: string): string {
  if (person.amount === null) {
    return `${person.name} faz parte dessa corrente`;
  }
  return `${person.name} doou ${money}`;
}

export function supporterInitials(name: string): string {
  const parts = name.split(" ").filter((part: string) => part.length > 0);
  const first = parts[0] ?? "";
  const last = parts.length > 1 ? (parts.at(-1) ?? "") : "";
  const initials = `${first.charAt(0)}${last.charAt(0)}`.toUpperCase();
  return initials === "" ? "?" : initials;
}
