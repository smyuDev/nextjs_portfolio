export type Project = {
  number: string;
  title: string;
  type: string;
  description: string;
  tags: string[];
  color: string;
  mark: string;
};

// 새 프로젝트는 이 배열에 항목을 추가하면 페이지에 자동으로 표시됩니다.
export const projects: Project[] = [
  {
    number: "01",
    title: "나만의 기록을 모으는 공간",
    type: "PERSONAL PROJECT · 2025",
    description:
      "흩어진 생각과 일상을 한곳에 정리하는 개인 아카이브 서비스입니다. 읽기 편한 화면과 간결한 기록 흐름을 설계했습니다.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    color: "bg-[#f2d1c5]",
    mark: "note",
  },
  {
    number: "02",
    title: "동네의 작은 가게들",
    type: "TEAM PROJECT · 2025",
    description:
      "동네의 취향 있는 가게를 발견하고 저장하는 웹 서비스입니다. 위치와 카테고리별로 둘러볼 수 있는 경험을 만들었습니다.",
    tags: ["React", "TypeScript", "Figma"],
    color: "bg-[#cfe0df]",
    mark: "local",
  },
  {
    number: "03",
    title: "오늘의 할 일을 가볍게",
    type: "UI STUDY · 2024",
    description:
      "매일의 할 일을 부담 없이 정리하는 태스크 보드입니다. 작은 성취가 쌓이는 경험을 중심으로 인터랙션을 다듬었습니다.",
    tags: ["Next.js", "React", "CSS"],
    color: "bg-[#ddd6ed]",
    mark: "today",
  },
];
