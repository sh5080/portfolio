import type { Role, SideProject, SkillGroup, TimelineItem } from "./types";

export const previousRoles: Role[] = [
  {
    company: "오토메타",
    role: "백엔드 엔지니어",
    period: "2024.08 — 2025.09",
    summary:
      "LG 멤버십 앱의 API 운영과 유지보수, 그리고 사내 백오피스와 대량 푸시 발송 모듈을 맡았습니다.",
    highlights: [
      "구축형 푸시 솔루션이 한 번에 2,000건까지만 보낼 수 있던 한계를, 대상을 큐에 나눠 적재하고 잡으로 이어 보내는 방식으로 풀었고, 이후 독자 발송 모듈로 바꿔 회당 평균 약 6만 건을 보냈습니다.",
      "Oracle 11g의 bigint 인덱스가 JavaScript Number 범위를 넘어 값이 틀어지는 문제는 ORM 모델에 타입을 정확히 지정해야 풀 수 있었습니다. 하지만 이미 쌓여 있는 수많은 테이블을 손으로 하나씩 정의하는 건 실수가 끼어들 여지가 크고 현실적이지도 않았습니다. 그래서 Oracle을 지원하지 않던 sequelize-auto의 스키마 조회 SQL을 Oracle 11g 공식 문서를 읽어 가며 직접 고쳐, 레거시 스키마를 그대로 모델로 안전하게 가져왔습니다.",
      "내부망 온프레미스에 React·Node.js 모노레포 백오피스를 세우고 타입과 스키마를 공유하게 했습니다. 반복 요청은 기획 쪽이 백오피스에서 직접 처리하도록 넘겼습니다.",
    ],
    stack: ["Node.js", "Oracle", "Sequelize", "React"],
  },
  {
    company: "뉴로서킷",
    role: "개발 팀장 · 백엔드 엔지니어",
    period: "2023.10 — 2024.08",
    summary:
      "백엔드로 입사해 석 달 뒤 개발 팀장을 맡았습니다. 데이팅 앱 '알파'의 백엔드와 프로젝트 관리를 맡았습니다.",
    highlights: [
      "Artillery로 같은 부하 시나리오를 반복해 돌리며 점수 계산·카드 생성 로직을 고쳤습니다. 생성 요청이 들어오면 내부 밸런서가 작업을 나누고, 공유 자원은 뮤텍스로 잠근 채 큐에 쌓아 순서대로 처리하게 바꿔, 서버가 죽기 전까지 버티는 요청 수를 2~3배로 늘렸습니다.",
      "점수 계산처럼 당장 결과를 보여 줄 필요가 없는 작업은 내부적으로 던져 두고 기다리지 않는 방식을 택했습니다. 사용자는 '점수를 줬다'는 저장 결과만 바로 받고 계산은 큐에서 차례대로 처리되므로, 요청이 몰려도 계산이 늦어질 뿐 응답은 막히지 않습니다.",
      "채팅은 WebSocket, 상시 대기가 필요한 알림은 SSE로 나누어 소켓을 계속 열어 두는 부담을 줄였습니다.",
      "JavaScript·Express로 짠 코드는 사람마다 구조가 달라, 남의 코드를 고치려면 먼저 읽고 물어봐야 했습니다. 클래스·DI 패턴과 정형화된 아키텍처를 익히면 인증·인가처럼 빨리 갖춰야 하는 기본 기능을 바로 가져다 쓸 수 있다고 보고, TypeScript·NestJS로 스펙을 정리해 팀과 같이 스터디하며 옮겼습니다. Prisma 타입은 어드민 프론트와 공유해 프론트·백 사이의 약속을 any 없이 컴파일러가 확인하게 했습니다.",
      "그 과정에서 DI와 의존성 역전을 배우며 클래스를 왜 쓰는지, 그리고 그 위에서 가능한 추상화와 TDD에 눈을 떴습니다. 인증·인가와 미들웨어 같은 AOP 개념, DTO로 데이터를 안전하게 받아 추상화하는 방법도 팀이 함께 익혔고, 부족한 시간 안에서 의미 있는 결과도 냈습니다. 다만 돌아보면 '개념을 배우기 좋다'는 건 프레임워크를 고를 이유로는 충분하지 않았습니다. 다시 고른다면 같은 개념을 필요한 만큼 직접 구현해 적용하고, NestJS는 쓰지 않을 것 같습니다.",
      "기존 서비스(오롯플러스) API를 리팩토링해 특정 로직의 응답 시간을 약 22% 줄였습니다.",
    ],
    stack: ["NestJS", "TypeScript", "Prisma", "Redis", "Artillery", "AWS Lambda", "React"],
  },
];

export const sideProjects: SideProject[] = [
  {
    name: "home-hub",
    href: "https://github.com/sh5080/home-hub",
    period: "2026.07 — 현재",
    summary:
      "집 안의 Zigbee·BLE·RF·Wi-Fi 기기를 Go 단일 바이너리 허브 하나로 묶어, 별도 앱 없이 애플 홈에서 전부 제어하는 홈 IoT 허브입니다. 라즈베리 파이에서 상시 운영하고 있습니다.",
    points: [
      "프로토콜과 무관한 기기 모델과 이벤트 버스를 가운데 두고, Zigbee·MQTT·HomeKit(HAP)·Matter·RF·클라우드 API를 어댑터로 붙였습니다. 새 종류의 기기가 생겨도 어댑터 하나만 늘어납니다.",
      "램 1GB인 라즈베리 파이에서 Docker나 외부 브로커 없이 MQTT 브로커까지 한 프로세스에 담았습니다.",
      "라이브러리가 없으면 프로토콜을 직접 구현합니다. 산 Zigbee 동글이 기존 라이브러리가 지원하지 않는 칩이라 EZSP를 바닥부터 구현해 실제 동글로 네트워크 생성·복구까지 검증했고, Go에 쓸 만한 구현이 없는 Matter 컨트롤러와 Tuya LAN 3.5도 스펙의 테스트 벡터를 기준으로 한 층씩 쌓고 있습니다.",
      "앱이 없는 RF 전용 실링팬은 사내 박사님께 SDR로 리모컨 신호를 해독하는 법을 배워, 447MHz에서 도는 것을 확인하고 붙였습니다. 로직을 둘 곳도 나눴습니다. 신호는 하드웨어로 검증된 ESP32 펌웨어가 그대로 맡고, 허브는 HomeKit 명령을 MQTT 토픽으로 바꾸는 일만 합니다. BLE로만 제어되는 실링팬도 ESP32가 받아 MQTT로 넘깁니다.",
      "Wi-Fi 기기인 거실 전동커튼은 제조사 오픈 API로 제어하고 MQTT 푸시로 상태까지 받아 애플 홈에 붙였습니다.",
    ],
    stack: ["Go", "HomeKit (HAP)", "Zigbee (EZSP)", "MQTT", "Matter", "BLE", "ESP32 · ESPHome", "Raspberry Pi"],
  },
  {
    name: "내돈내산",
    href: "https://github.com/ndns-dev",
    period: "2025.04 — 2025.09",
    summary:
      "블로그 후기의 협찬 여부를 자동으로 판별해, 직접 돈 내고 쓴 후기만 골라 보여 주는 서비스입니다.",
    points: [
      "판별은 싼 것부터 했습니다. 검색 요약의 문구 → 본문 첫·끝 문단 → 이미지 도메인 순으로 보고, 그래도 모를 때만 OCR을 돌립니다. OCR도 첫 이미지 → 스티커 → (2025년 이전 글은) 마지막 이미지 순으로 한 장씩 보내고 협찬이 확인되면 바로 멈추며, 최종 결과만 DynamoDB에 남겨 같은 글은 다시 분석하지 않습니다.",
      "검색 한 번에 글 수십 개를 가져와 이미지를 내려받고 Tesseract로 OCR하는, 흩뿌렸다 모으는 작업이 대부분이었습니다. 처음 만든 Python 구현에서는 Tesseract 라이브러리 자체의 한계로 동시에 돌리면 같은 이미지도 결과가 흔들리고 느려졌습니다. 멀티프로세싱으로 우회하기보다 이런 팬아웃을 goroutine과 채널로 단순하게 쓰려고 Go로 옮겼고, 같은 로직을 두 구현으로 비교했을 때 평균 응답이 2~4초 줄었습니다.",
      "부하 중에도 같은 검색이 같은 결과를 내는지는 Locust로 응답을 해시해 갈래를 세어 확인했습니다. 결과를 흔드는 건 언어보다 실행 환경(OS)이어서, OCR은 AWS Lambda로 떼어 내 항상 같은 환경에서 돌게 했습니다.",
      "OCR이 필요한 글만 SQS → Lambda로 보내고 결과를 SSE로 바로 흘려, 10초 안팎이던 첫 응답을 2초 안으로 줄였습니다.",
      "API 서버는 EC2 한 대에 집에 있던 Mac M1과 Windows 데스크톱을 더해 꾸리고, 모자라면 Cloud Run으로 넘겼습니다. 집 장비는 포트포워딩 없이 ngrok 터널로 열고, 무료 ngrok이 다시 켤 때마다 바꾸는 터널 주소는 각 서버가 ngrok에서 직접 조회해 내주게 해 주소를 손으로 고쳐 적지 않아도 되게 했습니다. 라우터가 1분마다 모은 Prometheus 지표로 서버마다 점수를 매겨 좋은 서버부터 보내고, 요청 크기에 따라 우선순위를 바꾸며, 쓸 서버가 없으면 서버리스로 넘깁니다.",
      {
        text: "고정 IP는 사람이 편하자고 매시간 내는 비용이라 탄력적 IP를 쓰지 않았습니다. 대신 AWS CLI로 인스턴스 이름에 해당하는 현재 IP를 찾아 바로 접속하는 스크립트를 만들어, IP가 바뀌어도 늘 같은 명령 하나로 들어가게 했습니다.",
        linkText: "현재 IP를 찾아 바로 접속하는 스크립트",
        href: "https://prpn97.tistory.com/284",
      },
    ],
    stack: ["Go", "Fiber", "Tesseract OCR", "AWS Lambda", "SQS", "DynamoDB", "Prometheus", "SSE", "Cloud Run", "Locust", "Next.js"],
  },
];

export const education: TimelineItem[] = [
  { title: "Normaltic Segfault 모의해킹 6기", detail: "수료", period: "2024.04 — 2024.08" },
  { title: "엘리스트랙 SW 4기", detail: "수료", period: "2023.03 — 2023.06" },
  { title: "총신대학교 대학원", detail: "목회학 석사 과정 (중퇴)", period: "2021.03 — 2023.01" },
  { title: "침례신학대학교", detail: "신학 학사 (편입, 졸업)", period: "2019.03 — 2021.02" },
  { title: "학점은행제", detail: "심리학", period: "2017.03 — 2019.02" },
];

export const skills: SkillGroup[] = [
  { group: "Language", items: ["TypeScript", "Go", "Python"] },
  { group: "Backend", items: ["Node.js", "Fastify", "NestJS", "Apollo GraphQL", "Express"] },
  { group: "Data", items: ["PostgreSQL", "MySQL", "Oracle", "Redis", "MongoDB", "Prisma", "Drizzle", "Sequelize"] },
  { group: "Event · Messaging", items: ["Event Store · Saga", "AWS SQS", "RabbitMQ", "Bull"] },
  { group: "Testing", items: ["Vitest", "node:test", "MSW", "Testing Library", "Playwright", "Storybook"] },
  { group: "Infra", items: ["AWS (Lambda, EC2, S3, SQS, EventBridge)", "GCP Cloud Run", "Docker", "GitHub Actions", "Jenkins"] },
  { group: "Observability", items: ["ClickStack (ClickHouse · HyperDX)", "CloudWatch", "Prometheus"] },
  { group: "Frontend", items: ["React", "Next.js", "Apollo Client"] },
];
