export type ExternalLink = {
  label: string;
  href: string;
};

/** 문제 → 접근 → 결과 로 읽히는 하나의 기술 사례 */
export type CaseStudy = {
  id: string;
  /** 카드 상단의 짧은 분류 (예: "Event-Driven") */
  tag: string;
  title: string;
  /** 한두 문장 요약. 카드를 펼치지 않아도 이것만으로 읽힌다 */
  summary: string;
  problem: string[];
  approach: string[];
  result: string[];
  /** 흐름을 한 줄로 보여줄 때 (선택) */
  flow?: string[];
  keywords: string[];
};

export type Role = {
  company: string;
  role: string;
  period: string;
  summary: string;
  highlights: string[];
  stack?: string[];
};

/** A bullet whose `linkText` (a substring of `text`) becomes a hyperlink. */
export type LinkedPoint = { text: string; linkText: string; href: string };

export type SideProject = {
  name: string;
  href: string;
  period: string;
  summary: string;
  points: (string | LinkedPoint)[];
  stack: string[];
};

export type SkillGroup = {
  group: string;
  items: string[];
};

export type TimelineItem = {
  title: string;
  detail?: string;
  period: string;
};
