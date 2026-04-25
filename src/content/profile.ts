import type { ExternalLink } from "./types";

export const profile: {
  name: string;
  role: string;
  headline: string[];
  intro: string[];
  links: ExternalLink[];
  contactLead: string;
} = {
  name: "김승환",
  role: "Backend Engineer",
  headline: ["실패를 숨기지 않는 백엔드,", "규칙이 한곳에 있는 코드를", "만듭니다."],
  intro: [
    "실패를 숨기지 않고 정확한 이유로 거절하는 설계, 규칙을 한곳에 두고 어기면 사람이 아니라 기계가 막는 구조, 그리고 사람과 AI가 같은 기준 위에서 코드를 쓰는 팀에 관심이 많습니다.",
  ],
  links: [
    { label: "이메일 보내기", href: "mailto:prpn97@gmail.com" },
    { label: "GitHub", href: "https://github.com/sh5080" },
    { label: "Blog", href: "https://prpn97.tistory.com" },
  ],
  contactLead: "prpn97@gmail.com으로 편하게 연락 주세요.",
};
