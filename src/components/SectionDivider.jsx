import React from 'react';

// Hero to About transition: Treetops & Mist
export const HeroToAboutDivider = () => {
  return (
    <div className="relative w-full overflow-hidden" style={{ height: '120px', marginTop: '-60px', marginBottom: '-60px', zIndex: 12 }}>
      <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="absolute top-0 w-full h-full">
        <path
          d="M0,80 C240,120 480,20 720,70 C960,120 1200,30 1440,90 L1440,120 L0,120 Z"
          fill="#e8f5e9"
          opacity="0.9"
        />
        {/* Decorative small trees silhouettes on the horizon */}
        <path d="M120,95 L130,70 L140,95 Z" fill="#2d6a4f" opacity="0.4" />
        <path d="M135,95 L142,75 L150,95 Z" fill="#1b4332" opacity="0.5" />
        <path d="M450,85 L460,55 L470,85 Z" fill="#40916c" opacity="0.3" />
        <path d="M820,95 L832,60 L845,95 Z" fill="#2d6a4f" opacity="0.4" />
        <path d="M1100,90 L1112,65 L1125,90 Z" fill="#1b4332" opacity="0.5" />
      </svg>
    </div>
  );
};

// About to Skills transition: Lush Grass Blades & Leaves
export const AboutToSkillsDivider = () => {
  return (
    <div className="relative w-full overflow-hidden" style={{ height: '140px', marginTop: '-70px', marginBottom: '-70px', zIndex: 12 }}>
      <svg viewBox="0 0 1440 140" preserveAspectRatio="none" className="absolute top-0 w-full h-full">
        <path
          d="M0,60 Q360,130 720,70 Q1080,10 1440,80 L1440,140 L0,140 Z"
          fill="#f1f8e9"
          opacity="0.95"
        />
        {/* Soft leaf shapes along the curve */}
        <path d="M300,75 C310,65 330,65 340,75 C330,85 310,85 300,75 Z" fill="#90a955" opacity="0.6" />
        <path d="M600,68 C615,55 635,55 650,68 C635,80 615,80 600,68 Z" fill="#4f772d" opacity="0.5" />
        <path d="M980,50 C992,38 1012,38 1025,50 C1012,62 992,62 980,50 Z" fill="#90a955" opacity="0.7" />
      </svg>
    </div>
  );
};

// Skills to Experience transition: Mountain River Flow
export const SkillsToExperienceDivider = () => {
  return (
    <div className="relative w-full overflow-hidden" style={{ height: '150px', marginTop: '-75px', marginBottom: '-75px', zIndex: 12 }}>
      <svg viewBox="0 0 1440 150" preserveAspectRatio="none" className="absolute top-0 w-full h-full">
        {/* Rocky slope */}
        <path
          d="M0,90 Q300,40 720,95 Q1140,150 1440,75 L1440,150 L0,150 Z"
          fill="#e0f2fe"
          opacity="0.9"
        />
        {/* Water wave overlap */}
        <path
          d="M0,110 C360,60 720,130 1080,80 C1260,60 1380,110 1440,120 L1440,150 L0,150 Z"
          fill="#bae6fd"
          opacity="0.5"
        />
      </svg>
    </div>
  );
};

// Experience to Projects: Water ripples / Ocean curves
export const ExperienceToProjectsDivider = () => {
  return (
    <div className="relative w-full overflow-hidden" style={{ height: '160px', marginTop: '-80px', marginBottom: '-80px', zIndex: 12 }}>
      <svg viewBox="0 0 1440 160" preserveAspectRatio="none" className="absolute top-0 w-full h-full">
        <path
          d="M0,80 Q240,140 480,90 Q720,40 960,110 Q1200,160 1440,90 L1440,160 L0,160 Z"
          fill="#e0f7fa"
          opacity="0.95"
        />
        {/* Wave details */}
        <path
          d="M0,110 Q360,150 720,110 Q1080,70 1440,120 L1440,160 L0,160 Z"
          fill="#b2ebf2"
          opacity="0.4"
        />
      </svg>
    </div>
  );
};

// Projects to Contact: Forest Canopy / Sunset Hill
export const ProjectsToContactDivider = () => {
  return (
    <div className="relative w-full overflow-hidden" style={{ height: '150px', marginTop: '-75px', marginBottom: '-75px', zIndex: 12 }}>
      <svg viewBox="0 0 1440 150" preserveAspectRatio="none" className="absolute top-0 w-full h-full">
        <path
          d="M0,70 C360,120 720,30 1080,95 C1260,120 1380,50 1440,80 L1440,150 L0,150 Z"
          fill="#e8f5e9"
          opacity="0.95"
        />
        {/* Treetops silhouettes */}
        <path d="M220,95 L235,50 L250,95 Z" fill="#2d6a4f" opacity="0.35" />
        <path d="M240,95 L252,65 L265,95 Z" fill="#1b4332" opacity="0.45" />
        <path d="M680,65 L692,40 L705,65 Z" fill="#4f772d" opacity="0.3" />
        <path d="M1020,95 L1035,60 L1050,95 Z" fill="#2d6a4f" opacity="0.4" />
      </svg>
    </div>
  );
};
