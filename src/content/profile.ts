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
  headline: ["소통하는 개발자,", "설득하는 개발자,", "일 잘하는 개발자,", "개발을 좋아하는 개발자 김승환입니다."],
  intro: [
    "빨리 만들어 내는 것보다, 여러 의미로 아키텍처를 직접 설계하고 쌓아 가는 데 관심이 많습니다.\n제 발자취를 봐 주신다면 아시겠지만, 코드 수준의 안정적인 설계를 즐기는 것뿐 아니라,\n함께 재미있고 보람차게 일할 수 있도록 팀을 이끄는 데에도 자신이 있습니다.",
    "요즘은 옳다고 믿는 것을 위해 때로는 한발 물러서더라도 포기하지 않고 돌아가서라도 설득하는 법을,\n그리고 제가 정답이 아닐 수도 있다는 것을 배우고 있습니다.",
    "요구의 핵심을 파악해 정리하고, 맺고 끊는 데 익숙합니다.\n태스크를 개발자의 시선으로만 보지 않고, 프로덕트 전체 로드맵을 고려해 우선순위가 높은 일부터 정렬합니다.",
    "최근에는 실패를 안전하게 처리하거나 인정하고 회복하는 설계,\n그리고 AI Native 환경에서도 단순한 하네스에 기대지 않고 클린 코드로 상태 전이를 다루는 설계를 해 왔습니다.",
    "회사에서 키오스크와 객실 제어 프로그램을 다루며 눈을 뜬 뒤로,\nIoT 자동화와 하드웨어 연동, 그리고 그 사이의 프로토콜에도 관심이 많습니다.",
  ],
  links: [
    { label: "이메일 보내기", href: "mailto:prpn97@gmail.com" },
    { label: "GitHub", href: "https://github.com/sh5080" },
    { label: "Blog", href: "https://prpn97.tistory.com" },
  ],
  contactLead: "prpn97@gmail.com으로 편하게 연락 주세요.",
};
