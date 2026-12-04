import React from "react";
import { motion } from "motion/react";
import { ProjectCard } from "../components/ProjectCard";
import { categories } from "../data/projects";
import { ArchiveCanvas } from "../components/ArchiveCanvas";

// 작업 목록은 data/projects.ts 한 곳에서 관리
const allProjects = categories;

export const Works = () => {
  return (
    <div className="pt-28 md:pt-32 pb-20 px-6 md:px-12 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="mb-20 border-b-2 border-black pb-12 flex flex-col md:flex-row md:items-end justify-between gap-8"
      >
        <div className="max-w-2xl">
          <h1 className="text-6xl font-black uppercase mb-4 tracking-tighter text-black">
            PROJECT{" "}
            <span className="text-[#05D920]">ARCHIVE</span>
          </h1>
          <p className="text-xl text-black font-medium">
            실제 출시된 상용 앱부터 실험적인 컨셉 디자인까지,
            미니멀리즘 철학이 담긴 작업물들을 소개합니다.
          </p>
        </div>

      </motion.div>

      <ArchiveCanvas />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
        {allProjects.map((project, idx) => (
          <ProjectCard
            key={project.slug}
            title={project.title}
            category={project.category}
            image={project.image}
            index={idx}
          />
        ))}
        {/* 모션 프롬프트 배너 */}
        <ProjectCard
          title="Motion Prompt"
          category="클로드 모션 프롬프트 12"
          image="/works/motion-banner.jpg"
          index={allProjects.length}
          href="/motion-prompt"
        />
      </div>
    </div>
  );
};
