import type { CaseStudy } from "./types";


export const vendit: {
  company: string;
  role: string;
  period: string;
  title: string;
  lead: string;
  scopeLine: string;
  stack: string[];
  cases: CaseStudy[];
} = {
  company: "벤디트",
  role: "풀스택 엔지니어 · 백엔드 중심",
  period: "2025.09 — 현재",
  title: "벤디트",
  lead:
    "신규 PMS 프로덕트인 VPMS를 여러 도메인에 걸쳐 백엔드부터 화면까지 만들고 있습니다. 실패가 숨지 않고 규칙이 흩어지지 않아 사람이든 AI든 같은 기준 위에서 코드를 쓰게 만드는 데 초점을 둡니다. 아래는 그 과정에서 신경 쓴 것들입니다.",
  scopeLine:
    "예약·객실·단체예약·재고·정산·키오스크·권한·감사 로그 등 여러 도메인을 백엔드부터 화면까지 만들고, 기존 예약·결제 서비스를 유지보수하며 새 구조로 옮기고 있습니다.",
  stack: [
    "TypeScript",
    "Fastify",
    "Apollo GraphQL",
    "Prisma",
    "PostgreSQL",
    "Redis",
    "Event Store · Saga",
    "AWS SQS · Lambda",
    "React",
    "Vitest · MSW",
    "Storybook",
  ],
  cases: [
    {
      id: "eda",
      tag: "Event-Driven",
      title: "도메인 이벤트 재설계 — 명령이 아니라 '일어난 사실'을 기록",
      summary:
        "팀이 만든 이벤트 스토어·사가 위에서, 이벤트를 어떻게 나누고 소비할지를 다시 설계했습니다. 뭉뚱그린 '수정됨' 대신 상태 전이마다 사실을 남기고, 후속 효과는 그 사실에서 파생되게 했습니다.",
      flow: ["도메인 이벤트 기록", "재배달 가능한 소비", "이벤트 id로 멱등", "후속 효과 파생"],
      problem: [
        "예약 확정·체크인 취소 같은 전이가 하나의 '수정됨' 이벤트에 섞여, 소비자가 이전·이후 값을 비교해 무슨 일이 있었는지 추측해야 했습니다.",
        "취소 요청을 커밋한 뒤 알림 생성을 따로 발행하고 있어, 둘 사이에서 끊기면 요청만 남고 업장은 그 요청을 볼 수 없었습니다.",
        "재처리 멱등 키를 예약 id로 잡아 '같은 이벤트의 재처리'와 '진짜 두 번째 취소'를 구분하지 못했고, 두 번째 취소 알림이 사라졌습니다.",
      ],
      approach: [
        "상태 전이마다 전용 이벤트와 사가 핸들러를 두었습니다. 객실 배정과 이용 시간 조정도 서로 다른 이벤트로 나눠, 감사 이력에 두 행위가 따로 보이게 했습니다.",
        "알림 같은 후속 효과는 별도 명령을 보내지 않고 원래 도메인 이벤트에서 파생시켰습니다.",
        "재처리 멱등성은 이벤트(stream + revision)에서 유도한 키로, 업무상 중복은 별도 키로 나눠 두 관심사를 분리했습니다.",
        "서비스 사이를 오가던 동기 RPC는 각 서비스가 자기 이벤트와 사가로 처리하게 바꿨습니다.",
      ],
      result: [
        "중간에 연결이 끊겨도 이벤트 재배달이 빈틈을 스스로 메우고, 이벤트에서 유도한 키 덕분에 중복도 생기지 않습니다.",
        "이벤트 스토어의 재전달 처리(이미 반영한 참여자는 건너뛰기)와 revision 0을 잘못 다뤄 2분 넘게 지연되던 버그도 함께 고쳤습니다.",
      ],
      keywords: ["Event Store", "Saga", "Idempotency", "Domain Event"],
    },
  ],
};
