import { projects } from "./data/projects";

const skills = [
  { category: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind CSS"] },
  { category: "Design", items: ["Figma", "반응형 UI"] },
  { category: "Tools", items: ["Git", "GitHub", "Vercel"] },
];

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

export default function Home() {
  return (
    <main className="overflow-hidden">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-5 py-5 sm:px-10 sm:py-6 lg:px-12">
        <a href="#home" className="shrink-0 font-serif text-xl font-semibold tracking-tight">portfolio<span className="text-[#ef6849]">.</span></a>
        <nav aria-label="주요 메뉴" className="flex gap-4 text-[13px] text-[#67675f] sm:gap-9 sm:text-sm">
          <a className="transition-colors hover:text-[#ef6849]" href="#about">소개</a>
          <a className="transition-colors hover:text-[#ef6849]" href="#work">프로젝트</a>
          <a className="transition-colors hover:text-[#ef6849]" href="#contact">연락하기</a>
        </nav>
      </header>

      <section id="home" className="hero-wash relative mx-auto grid min-h-[600px] max-w-6xl items-center px-5 pb-24 pt-14 sm:min-h-[650px] sm:px-10 sm:pt-16 lg:min-h-[720px] lg:grid-cols-[1.2fr_.8fr] lg:px-12 lg:pb-32 lg:pt-10">
        <div className="relative z-10">
          <p className="mb-7 flex items-center gap-2 text-[10px] font-medium tracking-[.16em] text-[#76766c] sm:mb-8 sm:text-xs sm:tracking-[.2em]"><span className="h-2 w-2 shrink-0 rounded-full bg-[#ef6849]" /> FRONTEND DEVELOPER · SEOUL, KR</p>
          <h1 className="max-w-3xl text-[clamp(2.75rem,11vw,7.6rem)] font-semibold leading-[1.08] tracking-[-.075em] sm:text-[clamp(3.6rem,9vw,7.6rem)] sm:leading-[.98]">
            안녕하세요,<br />좋은 경험을<br /><span className="font-serif font-normal italic text-[#ef6849]">만드는</span> 개발자입니다.
          </h1>
          <p className="mt-6 max-w-md text-[15px] leading-7 text-[#68685f] sm:mt-8 sm:text-lg sm:leading-8">
            사람들의 일상에 자연스럽게 스며드는 웹을 만듭니다.<br className="hidden sm:block" /> 세심한 디테일과 따뜻한 코드에 관심이 있어요.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4 sm:mt-10 sm:gap-5">
            <a href="#work" className="inline-flex min-h-12 items-center gap-4 rounded-full bg-[#25251f] px-5 py-3 text-sm font-medium text-white transition-transform hover:-translate-y-1 sm:px-6 sm:py-4">프로젝트 보기 <span aria-hidden="true">↓</span></a>
            <a href="#contact" className="py-3 text-sm font-medium underline decoration-[#c8c5bb] underline-offset-4 transition-colors hover:text-[#ef6849]">함께 이야기해요</a>
          </div>
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute -right-40 top-16 h-[320px] w-[320px] rounded-full border border-[#dedbd1] opacity-50 sm:-right-20 sm:top-28 sm:h-[430px] sm:w-[430px] sm:opacity-100 lg:right-0 lg:top-1/2 lg:h-[500px] lg:w-[500px] lg:-translate-y-1/2">
          <div className="absolute inset-8 rounded-full border border-[#dedbd1]" />
          <div className="absolute inset-16 rounded-full border border-[#dedbd1]" />
          <div className="absolute right-[13%] top-[20%] grid h-24 w-24 rotate-12 place-items-center rounded-[2rem] bg-[#ef6849] text-4xl text-white shadow-xl shadow-[#ef6849]/20">✳</div>
          <div className="absolute bottom-[15%] left-[14%] h-16 w-16 rounded-full bg-[#d7dfcf]" />
          <span className="absolute bottom-[22%] right-[7%] font-serif text-sm italic text-[#77766d]">made with care</span>
        </div>
        <a href="#about" aria-label="소개 섹션으로 이동" className="absolute bottom-8 left-5 flex items-center gap-3 text-[10px] tracking-[.14em] text-[#77766d] sm:bottom-10 sm:left-10 sm:text-xs lg:left-12"><span className="h-px w-8 bg-[#bcb9ae] sm:w-10" /> SCROLL TO EXPLORE</a>
      </section>

      <section id="about" className="bg-[#e9eee4]">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 sm:gap-14 sm:px-10 sm:py-24 lg:grid-cols-[.7fr_1.3fr] lg:px-12 lg:py-32">
          <div>
            <p className="section-label">01 — ABOUT</p>
            <h2 className="mt-5 font-serif text-5xl italic tracking-tight sm:text-6xl">A little<br />about me<span className="text-[#ef6849]">.</span></h2>
          </div>
          <div className="max-w-2xl">
            <p className="text-[22px] font-medium leading-[1.5] tracking-tight sm:text-3xl">작은 불편을 발견하고, 더 나은 흐름으로 바꾸는 일을 좋아합니다.</p>
            <p className="mt-5 text-[15px] leading-7 text-[#68685f] sm:mt-6 sm:text-base sm:leading-8">사용자의 입장에서 한 번 더 생각하고, 디자이너와 동료의 의견을 꼼꼼히 듣습니다. 빠르게 만드는 것만큼 오래 쓰기 좋은 구조를 고민하며, 배운 것을 나누고 함께 성장하는 개발자가 되고 싶습니다.</p>
            <div className="mt-12 border-t border-[#d4d2c9] pt-7">
              <p className="section-label">MY TOOLKIT</p>
              <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-3 sm:gap-7">
                {skills.map((group) => <div key={group.category}><h3 className="mb-3 text-sm font-semibold">{group.category}</h3><ul className="flex flex-wrap gap-2 text-xs text-[#56584f]">{group.items.map((item) => <li className="skill-chip" key={item}>{item}</li>)}</ul></div>)}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="work" className="bg-[#f4eadc]">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-10 sm:py-24 lg:px-12 lg:py-32">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4 sm:mb-14 sm:gap-6">
          <div><p className="section-label">02 — SELECTED WORK</p><h2 className="mt-5 text-5xl font-semibold tracking-[-.06em] sm:text-6xl">만든 것들<span className="font-serif font-normal italic text-[#ef6849]">.</span></h2></div>
          <p className="max-w-xs text-sm leading-6 text-[#68685f]">배우고, 시도하고, 더 나은 방향을 찾아가며 만든 프로젝트입니다.</p>
        </div>
        <div className="grid gap-4 sm:gap-5">
          {projects.map((project) => <article key={project.number} className="group grid grid-cols-[28px_minmax(0,1fr)] gap-x-3 gap-y-5 rounded-xl border border-[#ded5c8] bg-white/65 p-4 transition-shadow hover:shadow-lg hover:shadow-[#63543e]/[.06] sm:grid-cols-[56px_1fr_1fr] sm:items-center sm:gap-8 sm:p-7 lg:p-8">
            <span className="font-serif text-sm italic text-[#99968b]">{project.number}</span>
            <div><p className="mb-3 text-[10px] font-medium tracking-[.16em] text-[#8c897e]">{project.type}</p><h3 className="text-2xl font-semibold tracking-tight transition-colors group-hover:text-[#ef6849] sm:text-3xl">{project.title}</h3><p className="mt-3 max-w-lg text-sm leading-6 text-[#68685f]">{project.description}</p><ul className="mt-5 flex flex-wrap gap-2">{project.tags.map((tag) => <li key={tag} className="rounded-full border border-[#dedbd1] px-3 py-1 text-[11px] text-[#68685f]">{tag}</li>)}</ul></div>
            <div className={`relative col-start-2 flex aspect-[16/9] items-center justify-center overflow-hidden rounded-sm sm:col-auto ${project.color}`}><div className="absolute h-44 w-44 rounded-full border border-black/10 transition-transform duration-500 group-hover:scale-110" /><div className="absolute h-32 w-32 rounded-full border border-black/10 transition-transform duration-500 group-hover:scale-110" /><span className="relative font-serif text-5xl italic tracking-tight text-[#292923]/80">{project.mark}<span className="text-[#ef6849]">.</span></span><span className="absolute bottom-4 right-5 text-xl transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"><Arrow /></span></div>
          </article>)}
        </div>
        </div>
      </section>

      <section id="contact" className="bg-[#25251f] text-[#f3f1e9]">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-10 sm:py-24 lg:px-12 lg:py-32">
          <p className="section-label text-[#aaa89e]">03 — CONTACT</p>
          <div className="mt-8 grid gap-12 lg:grid-cols-[1fr_auto] lg:items-end">
            <div><h2 className="max-w-3xl text-[clamp(2.35rem,9vw,4.5rem)] font-semibold leading-[1.12] tracking-[-.06em]">좋은 일을 함께<br />만들어 볼까요<span className="font-serif font-normal italic text-[#ef6849]">?</span></h2><p className="mt-5 text-[15px] leading-7 text-[#aaa89e] sm:mt-6 sm:text-sm sm:leading-7">새로운 프로젝트나 반가운 인사, 언제든 편하게 연락 주세요.</p></div>
            <a href="mailto:hello@example.com" className="inline-flex min-h-12 w-fit items-center gap-5 border-b border-[#77766d] py-3 text-base transition-colors hover:border-[#ef6849] hover:text-[#ef6849] sm:text-xl">hello@example.com <Arrow /></a>
          </div>
          <footer className="mt-24 flex flex-wrap items-center justify-between gap-5 border-t border-white/15 pt-6 text-xs text-[#aaa89e]"><a href="#home" className="font-serif text-base text-[#f3f1e9]">portfolio<span className="text-[#ef6849]">.</span></a><p>© 2025 YOUR NAME. MADE WITH CARE.</p><div className="flex gap-5"><a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-white">GitHub <Arrow /></a><a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-white">LinkedIn <Arrow /></a></div></footer>
        </div>
      </section>
    </main>
  );
}
