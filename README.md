# 프론트엔드 개발자 포트폴리오

소개, 기술 스택, 프로젝트, 연락처를 한 페이지에서 확인할 수 있는 반응형 포트폴리오 사이트입니다. Next.js와 Tailwind CSS로 만들었습니다.

## 시작하기

```bash
npm install
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 확인할 수 있습니다. 포트가 사용 중이면 개발 서버가 다른 포트를 안내합니다.

## 콘텐츠 수정

- 프로젝트 목록: `app/data/projects.ts`의 `projects` 배열에 항목을 추가하거나 수정합니다.
- 소개, 기술 스택, 연락처: `app/page.tsx`에서 수정합니다.
- 페이지 제목과 설명: `app/layout.tsx`의 `metadata`를 수정합니다.

## 기술 스택

- Next.js 15
- React 19
- TypeScript
- Tailwind CSS 4
