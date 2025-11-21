import ProfileCard from "./components/ProfileCard";
import SocialLinks from "./components/SocialLinks";
import ScrollDown from "./components/ScrollDown";
import AboutSection from "./components/AboutSection";
import PortfolioSection from "./components/PortfolioSection";

export default function Home() {
  const socialLinks = [
    { name: "YouTube", url: "https://youtube.com/@NOZY_jp", icon: "youtube" },
    { name: "X (Twitter)", url: "https://x.com/NOZY_jp", icon: "x" },
    { name: "GitHub", url: "https://github.com/NOZY-jp", icon: "github" },
  ];

  const skills = [
    { name: "Python", category: "language" as const, level: "advanced" as const },
    { name: "TypeScript", category: "language" as const, level: "intermediate" as const },
    { name: "Rust", category: "language" as const, level: "beginner" as const },
    { name: "Next.js", category: "framework" as const, level: "beginner" as const },
    { name: "Svelte", category: "framework" as const, level: "beginner" as const },
    { name: "Flask", category: "framework" as const, level: "intermediate" as const },
    { name: "Git", category: "tool" as const, level: "intermediate" as const },
    { name: "Docker", category: "tool" as const, level: "beginner" as const },
  ];

  const portfolios = [
    {
      title: "Ackunity",
      description: "複数の通知プラットフォームを一元管理するwebアプリケーション。モダンなSvelteフレームワークを用いてクロスプラットフォームを実現。",
      technologies: ["Svelte", "TypeScript", "Tailwind CSS"],
      imageUrl: "/ackunity.png",
      projectUrl: "https://ackunity.com",
      githubUrl: "https://github.com/ackunity",
    },
    {
      title: "Blueprint Protocol",
      description: "幅広く深い知識と根気を要する超高難易度CTF。あなたは真実にたどり着けるか。。。",
      technologies: ["Flask", "Python", "Jinja"],
      imageUrl: "/blueprintProtocol.png",
      projectUrl: "https://nozyjp.com/blueprint-protocol",
      githubUrl: "https://github.com/NOZY-jp/IBS",
    },
    {
      title: "The Gatekeeper",
      description: "初心者に寄り添った入門編CTF。謎解きを楽しみながらWebサイトに詳しくなれるかも！？",
      technologies: ["Flask", "Python", "Jinja"],
      imageUrl: "/theGatekeeper.jpg",
      projectUrl: "https://nozyjp.com/blueprint-protocol",
      githubUrl: "https://github.com/NOZY-jp/IBS",
    },
    // {
    //   title: "Cookey Typer",
    //   description: "大人気ゲームCookie Clickerをコマンドラインゲームに昇華し、タイピングゲームへと変貌させた。構造的に堅牢なRust言語を用いて究極の抽象化に挑戦。",
    //   technologies: ["Rust"],
    //   imageUrl: "/cookeyTyper.jpg",
    //   projectUrl: "https://nozyjp.com/blueprint-protocol",
    //   githubUrl: "https://github.com/NOZY-jp/IBS",
    // },
    // {
    //   title: "Cookey Typer Python",
    //   description: "大人気ゲームCookie Clickerをコマンドラインゲームに昇華し、Pythonを用いたタイピングゲームへと変貌させた。",
    //   technologies: ["Python"],
    //   imageUrl: "/cookeyTyperPython.jpg",
    // },
    {
      title: "Portfolio Website",
      description: "Next.jsとTailwind CSSを使用したモダンなポートフォリオサイト。レスポンシブデザインとスムーズなアニメーションを実装。",
      technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
      imageUrl: "/portfolio.jpg",
      githubUrl: "https://github.com/NOZY-jp/portfolio-website",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="min-h-screen flex flex-col items-center justify-center px-4 py-20 relative">
        <div className="flex-1 flex flex-col items-center justify-center gap-12 w-full">
          <ProfileCard
            name="林希望"
            nameEn="Nozomi Hayashi"
            university="立命館大学情報理工学部"
            affiliations={[
              { name: "RCC", url: "http://www.rcc.ritsumei.ac.jp/" },
              { name: "RiPPro", url: "https://rippro.github.io/" },
            ]}
            imageUrl="/profile.jpg"
          />

          <SocialLinks links={socialLinks} />
        </div>

        <div className="pb-10">
          <ScrollDown />
        </div>
      </section>

      {/* About Section */}
      <AboutSection
        title="About Me"
        description={`こんにちは！立命館大学情報理工学部で学んでいます。
Web開発やソフトウェアエンジニアリングに興味があり、日々学習を続けています。

RCCとRiPProに所属し、様々なプロジェクトに取り組んでいます。
新しい技術を学ぶことが好きで、チーム開発の経験も積んでいます。`}
        skills={skills}
      />

      {/* Portfolio Section */}
      <PortfolioSection portfolios={portfolios} />

      {/* Footer */}
      <footer className="py-8 text-center text-foreground/50 border-t border-purple-accent/20">
        <p>&copy; 2025 Nozomi Hayashi. All rights reserved.</p>
      </footer>
    </div>
  );
}
