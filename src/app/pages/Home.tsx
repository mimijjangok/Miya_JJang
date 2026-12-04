import React from 'react';
import { motion } from 'motion/react';
import { LineArtCard } from '../components/LineArtCard';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router';
import { HeroLineArt } from '../components/HeroLineArt';
import { works } from '../data/projects';
import { ClientMarquee } from '../components/ClientMarquee';

const projects = [
  {
    title: "Brand Identity System",
    category: "기업브랜딩 CIBI",
    figure: "brand",
    desc: "로고·CI부터 가이드라인까지, 브랜드를 하나의 언어로 정리합니다.",
    to: "/works/brand-identity",
    count: works.filter((w) => w.category === "brand-identity").length,
    label: "브랜드 키트 선 그림: 명함, 배지, 노트, 도장 중 마우스를 올린 것이 들려요"
  },
  {
    title: "Web Platform Design",
    category: "웹 · 앱 UIUX",
    figure: "web",
    desc: "정보 구조와 화면 설계로 쓰기 쉬운 웹과 앱 경험을 만듭니다.",
    to: "/works/web-platform",
    count: works.filter((w) => w.category === "web-platform").length,
    label: "노트북 선 그림: 마우스를 올리면 화면의 페이지·카드·버튼 층이 떠올라요"
  },
  {
    title: "Character Design",
    category: "캐릭터",
    figure: "character",
    desc: "MODUVA 캐릭터 가족을 기획하고 굿즈와 웹까지 이어지게 디자인합니다.",
    to: "/works/character",
    count: works.filter((w) => w.category === "character").length,
    label: "캐릭터 아크릴 스탠드 선 그림: 마우스를 올린 캐릭터가 폴짝 뛰어올라요"
  }
];

// Enhanced Motion Variants
const revealVariants = {
  hidden: { opacity: 0, y: 100, skewY: 5 },
  show: { 
    opacity: 1, 
    y: 0, 
    skewY: 0,
    transition: { 
      duration: 1.2, 
      ease: [0.16, 1, 0.3, 1] 
    } 
  }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1
    }
  }
};

const barIn = {
  hidden: { opacity: 0, x: 40 },
  show: { opacity: 1, x: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } }
};

const lineReveal = {
  hidden: { scaleX: 0 },
  show: { 
    scaleX: 1, 
    transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } 
  }
};

export const Home = () => {
  return (
    <div className="pt-28 md:pt-32 pb-20 px-6 md:px-12 max-w-7xl mx-auto overflow-hidden">
      {/* Hero Section */}
      <motion.section 
        initial="hidden"
        animate="show"
        variants={staggerContainer}
        className="mb-28 md:mb-40"
      >
        <h1 className="sr-only">Emotional designer in the age of AI</h1>
        <div aria-hidden="true" className="hero-rows mt-6 md:mt-10 mb-12 md:mb-16">
          {/* 1줄: EMOTIONAL + 세이지 바(꽃병·선글라스) */}
          <div className="hero-row">
            <motion.span variants={revealVariants} className="hero-word text-[#06DB44]">EMOTIONAL</motion.span>
            <motion.div variants={barIn} className="hero-bar bg-[#EDFC9C] justify-around">
              <HeroLineArt name="glasses" className="h-[62%] self-center" delay={0.4} />
              <HeroLineArt name="vase" className="h-[140%]" delay={0.6} />
            </motion.div>
          </div>
          {/* 2줄: DESIGNER + 블루 바(책·머그) */}
          <div className="hero-row">
            <motion.span variants={revealVariants} className="hero-word text-black">DESIGNER</motion.span>
            <motion.div variants={barIn} className="hero-bar bg-[#9CD2FC] justify-around">
              <HeroLineArt name="books" className="h-[112%]" delay={0.8} />
              <HeroLineArt name="mug" className="h-[128%]" delay={1.0} />
            </motion.div>
          </div>
          {/* 3줄: × AI + 핑크 바(가방) + 버터 바(램프) */}
          <div className="hero-row">
            <motion.span variants={revealVariants} className="hero-word text-black">× AI.</motion.span>
            <motion.div variants={barIn} className="hero-bar bg-[#FCAD9C] justify-center">
              <HeroLineArt name="bag" className="h-[128%]" delay={1.2} />
            </motion.div>
            <motion.div variants={barIn} className="hero-bar bg-[#FCE29C] justify-center">
              <HeroLineArt name="lamp" className="h-[124%]" delay={1.4} />
            </motion.div>
          </div>
        </div>

        <motion.div variants={revealVariants} className="flex flex-col md:flex-row md:items-end justify-between gap-12">
          <p className="text-lg md:text-2xl text-zinc-500 max-w-3xl font-normal leading-relaxed break-keep">
            AI 시대, 감성으로 디자인합니다. <br />
            아이디어에서 브랜드까지, 생각을 새로운 가치로 완성합니다.
          </p>
          
          <div className="flex flex-col gap-4 shrink-0">
            <Link to="/motion-prompt">
              <motion.button 
                whileHover={{ scale: 1.05, backgroundColor: '#000000', color: '#ffffff' }}
                whileTap={{ scale: 0.95 }}
                className="w-full px-12 py-5 bg-transparent border-2 border-black text-black font-bold rounded-none flex items-center justify-center gap-4 group transition-all shrink-0"
              >
                MOTION PROMPT <ArrowRight className="group-hover:translate-x-2 transition-transform" />
              </motion.button>
            </Link>
            <Link to="/experience-value">
              <motion.button 
                whileHover={{ scale: 1.05, backgroundColor: '#000000', color: '#ffffff' }}
                whileTap={{ scale: 0.95 }}
                className="w-full px-12 py-5 bg-transparent border-2 border-black text-black font-bold rounded-none flex items-center justify-center gap-4 group transition-all shrink-0"
              >
                EXPERIENCE VALUE <ArrowRight className="group-hover:translate-x-2 transition-transform" />
              </motion.button>
            </Link>
            <Link to="/tools">
              <motion.button
                whileHover={{ scale: 1.05, backgroundColor: '#000000', color: '#ffffff' }}
                whileTap={{ scale: 0.95 }}
                className="w-full px-12 py-5 bg-[#05D920] border-2 border-black text-black font-bold rounded-none flex items-center justify-center gap-4 group transition-all shrink-0"
              >
                CREATIVE TOOLS <ArrowRight className="group-hover:translate-x-2 transition-transform" />
              </motion.button>
            </Link>
          </div>
        </motion.div>
      </motion.section>

      {/* Philosophy Section */}
      <motion.section 
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
        className="mb-28 md:mb-40 grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-stretch"
      >
        <motion.div variants={revealVariants} className="relative p-12 border border-black/5 flex flex-col justify-center">
          <motion.div variants={lineReveal} className="absolute top-0 left-0 w-32 h-[2px] bg-black origin-left" />
          <motion.div variants={lineReveal} className="absolute top-0 left-0 w-[2px] h-32 bg-black origin-top" />
          
          <span className="text-xs font-bold text-black tracking-[0.4em] mb-8 block uppercase opacity-30">Section 01 / Core</span>
          <h2 className="text-4xl font-black mb-8 uppercase tracking-tighter text-black leading-tight">일상에 녹아드는 기술</h2>
          <p className="text-zinc-600 font-medium leading-relaxed break-keep mb-12 text-lg">
            인공지능은 이제 도구를 넘어 디자인의 일부가 되었습니다. 복잡한 알고리즘을 사용자가 인지하지 못할 만큼 아름답고 직관적인 형태로 녹여내는 것, 그것이 제가 지향하는 현대적 UI의 핵심입니다.
          </p>
          
          <div className="flex gap-20">
            <div className="border-l-2 border-black pl-8">
              <p className="text-4xl font-light text-black tracking-tighter">20+</p>
              <p className="text-[10px] text-black font-bold uppercase tracking-[0.2em] mt-2 opacity-50">Experience</p>
            </div>
            <div className="border-l-2 border-black pl-8">
              <p className="text-4xl font-light text-black tracking-tighter">100%</p>
              <p className="text-[10px] text-black font-bold uppercase tracking-[0.2em] mt-2 opacity-50">AI Driven</p>
            </div>
          </div>
        </motion.div>

        <motion.div variants={revealVariants} className="flex flex-col gap-8 [container-type:inline-size]">
          {/* 두 줄 모두 열 너비에 꽉 차게(좌우 정렬) */}
          <h2 className="font-black tracking-tighter uppercase leading-[0.85] text-black whitespace-nowrap">
            <span className="block text-[15.43cqi]">INTELLIGENT</span>
            <span className="block text-[15.62cqi] text-[#05D920]">AESTHETICS</span>
          </h2>
          <motion.p 
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="text-sm md:text-base text-zinc-400 font-medium italic break-keep"
          >
            "가장 고도화된 기술은 보이지 않는 디자인 속에 숨어있습니다."
          </motion.p>
          {/* Hairline 선 그림: 마우스를 올리면 스와치가 펼쳐짐 (엔진: github.com/lucasmarkes/hairline, MIT) */}
          <div className="w-full max-w-[520px] aspect-[400/330]">
            <iframe
              src="/hairline/swatch.html"
              title="컬러 스와치북 선 그림: 마우스를 올린 칩이 들리고 나머지가 펼쳐져요"
              loading="lazy"
              className="w-full h-full border-0 bg-transparent"
            />
          </div>
        </motion.div>
      </motion.section>

      <ClientMarquee />

      {/* Featured Works Grid */}
      <motion.section 
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
        className="mb-28 md:mb-40"
      >
        <motion.div variants={revealVariants} className="flex justify-between items-end mb-16 border-b border-black pb-12">
          <div>
            <h2 className="text-5xl font-black mb-4 uppercase tracking-tighter text-black">
              DESIGN PORTFOLIO
            </h2>
            <p className="text-zinc-500 font-medium text-lg">기술과 미학의 조화가 만들어낸 결과물</p>
          </div>
          <Link to="/works" className="text-black text-sm font-bold hover:text-[#05D920] transition-all hidden md:flex items-center gap-2 uppercase tracking-[0.2em] group">
            VIEW ALL WORKS <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-1">
          {projects.map((project, idx) => (
            <motion.div 
              key={idx} 
              variants={revealVariants}
              className="h-full"
            >
              <LineArtCard
                title={project.title}
                category={project.category}
                figure={project.figure}
                label={project.label}
                desc={project.desc}
                count={project.count}
                to={project.to}
                index={idx}
              />
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Capabilities */}
      <motion.section 
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
        className="mb-28 md:mb-40 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 border-t border-black pt-20"
      >
        {[
          { num: "01", title: "UXUI Design", desc: "단순히 예쁜 것을 넘어 사용자의 심리와 AI 데이터를 분석하여 최적화된 동선을 설계합니다." },
          { num: "02", title: "Leadership", desc: "20년의 프로젝트 리딩 경험으로 디자인과 개발, 비즈니스의 간극을 메우고 성공으로 이끕니다." },
          { num: "03", title: "AI Tech", desc: "최신 생성형 AI와 자동화 기술을 디자인 공정에 도입하여 압도적인 효율과 퀄리티를 구현합니다." },
          { num: "04", title: "Integration", desc: "온·오프라인을 넘나드는 심리스한 경험을 통해 브랜드의 정체성을 일상 곳곳에 각인시킵니다." }
        ].map((item, idx) => (
          <motion.div key={idx} variants={revealVariants} className="p-8 border border-black/15 hover:border-black hover:bg-black hover:text-white transition-colors duration-500 group">
            <span className="text-[12px] font-black tracking-[0.3em] uppercase block mb-8 group-hover:text-white transition-colors text-[#05d920]">{item.num} / Focus</span>
            <div className="space-y-6">
              <h3 className="text-2xl font-black uppercase tracking-tighter leading-none">{item.title}</h3>
              <p className="text-sm leading-relaxed font-medium break-keep opacity-60 group-hover:opacity-100 transition-opacity">
                {item.desc}
              </p>
            </div>
          </motion.div>
        ))}
      </motion.section>

      {/* Footer / CTA */}
      <motion.section 
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        variants={revealVariants}
        className="text-center py-52 relative group overflow-hidden bg-white text-black border-[1px] border-black/10 cursor-pointer"
      >
        {/* Hover Background Motion */}
        <motion.div 
          className="absolute inset-0 z-0 bg-black opacity-0 group-hover:opacity-100 transition-opacity duration-700"
        />
        <motion.div 
          initial={{ scale: 1.2, opacity: 0 }}
          whileHover={{ scale: 1, opacity: 0.3 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0 z-0 bg-[url('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80')] bg-cover bg-center grayscale pointer-events-none" 
        />

        {/* Decorative Lines - Thinner and Lighter */}
        <div className="absolute top-0 left-0 w-full h-[1px] bg-black/10 z-20 group-hover:bg-[#05D920]/50 transition-colors duration-500" />
        <div className="absolute bottom-0 left-0 w-full h-[1px] bg-black/10 z-20 group-hover:bg-[#05D920]/50 transition-colors duration-500" />
        <div className="absolute top-0 left-0 h-full w-[1px] bg-black/10 z-20 group-hover:bg-[#05D920]/50 transition-colors duration-500" />
        <div className="absolute top-0 right-0 h-full w-[1px] bg-black/10 z-20 group-hover:bg-[#05D920]/50 transition-colors duration-500" />
        
        <div className="relative z-10 px-6 transition-colors duration-500 group-hover:text-white">
          <p className="text-[#05D920] font-bold tracking-[0.4em] mb-10 uppercase text-xs">Project Inquiry</p>
          <h2 className="text-6xl md:text-9xl font-black mb-16 uppercase tracking-tighter leading-[0.85] break-keep">
            당신의 일상에 <br />
            <span className="text-[#05D920]">디자인</span>을 입히다
          </h2>
          <div className="inline-block relative overflow-hidden group/link">
            <Link to="/contact" className="text-2xl md:text-4xl font-black pb-2 tracking-tighter block hover:text-[#05D920] transition-colors uppercase">
              START A PROJECT
            </Link>
            <motion.div 
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              className="h-[4px] w-full bg-[#05D920] transform origin-left" 
            />
          </div>
          <div className="mt-6 flex flex-col items-center gap-2">
            <a 
              href="mailto:mimijjangok@naver.com" 
              className="text-[11px] font-bold tracking-[0.2em] opacity-40 uppercase hover:opacity-100 group-hover:text-[#05D920] group-hover:opacity-100 transition-all"
            >
              mimijjangok@naver.com
            </a>
            <a 
              href="tel:01027773462" 
              className="text-[11px] font-bold tracking-[0.2em] opacity-40 uppercase hover:opacity-100 group-hover:text-[#05D920] group-hover:opacity-100 transition-all"
            >
              010 2777 3462
            </a>
          </div>
        </div>
      </motion.section>
    </div>
  );
};
