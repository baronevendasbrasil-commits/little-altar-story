import { describe, expect, it } from "vitest";
import {
  hasConfirmedAmount,
  supportMessageAt,
  supporterAt,
  supporterHeadline,
  supporterInitials,
  supporterTotal,
  supporters,
  supportMessages,
} from "./supporters";
import type { Supporter } from "./supporters";

const people: Array<Supporter> = [
  { name: "Ana Beatriz Souza", amount: 30, message: "Fiz a minha parte." },
  { name: "Carlos Henrique", amount: null, message: null },
  { name: "Dona Marta", amount: 100, message: "De coração." },
];

describe("Mural de apoio", () => {
  it("traz os quatro nomes informados pela família", () => {
    expect(supporters.map((person: Supporter) => person.name)).toEqual([
      "Gabriel",
      "Matheus",
      "Luana",
      "Roberta",
    ]);
  });
  it("não mostra valor nem frase sem confirmação", () => {
    for (const person of supporters) {
      expect(person.name.trim().length).toBeGreaterThan(1);
      expect(person.amount).toBeNull();
      expect(person.message).toBeNull();
    }
    expect(hasConfirmedAmount(supporters)).toBe(false);
  });
  it("não avisa doação quando ainda não há ninguém confirmado", () => {
    expect(supporterAt(0, [])).toBeNull();
    expect(supporterAt(7, [])).toBeNull();
  });
  it("volta ao primeiro quando a lista termina", () => {
    expect(supporterAt(0, people)?.name).toBe("Ana Beatriz Souza");
    expect(supporterAt(3, people)?.name).toBe("Ana Beatriz Souza");
    expect(supporterAt(-1, people)?.name).toBe("Dona Marta");
  });
  it("soma apenas valores confirmados", () => {
    expect(supporterTotal(people)).toBe(130);
    expect(supporterTotal([])).toBe(0);
    expect(hasConfirmedAmount(people)).toBe(true);
  });
  it("diz faz parte dessa corrente quando não há valor", () => {
    expect(supporterHeadline(people[1] ?? { name: "", amount: null, message: null }, "R$ 60"))
      .toBe("Carlos Henrique faz parte dessa corrente");
    expect(supporterHeadline(people[0] ?? { name: "", amount: null, message: null }, "R$ 30"))
      .toBe("Ana Beatriz Souza doou R$ 30");
  });
  it("reaproveita as frases de apoio em ordem", () => {
    expect(supportMessageAt(0)).toBe(supportMessages[0]);
    expect(supportMessageAt(supportMessages.length)).toBe(supportMessages[0]);
    expect(supportMessageAt(2).length).toBeGreaterThan(10);
  });
  it("forma iniciais para o retrato de quem ajudou", () => {
    expect(supporterInitials("Ana Beatriz Souza")).toBe("AS");
    expect(supporterInitials("Carlos")).toBe("C");
    expect(supporterInitials("   ")).toBe("?");
  });
});
