
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="pt-48 pb-32 px-6 flex flex-col items-center text-center">
      <div className="max-w-3xl animate-in fade-in slide-in-from-bottom-4 duration-1000">
        <h1 className="text-5xl md:text-6xl font-bold mb-8 leading-tight tracking-tight">
          価値の、<br />
          <span className="text-sky-400">新しいスタンダード</span>を。
        </h1>
        <p className="text-slate-400 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto">
          ミドシーコインは、最先端のブロックチェーンとAI技術を融合し、<br className="hidden md:block" />
          新しい経済圏の創出を支援する次世代のプラットフォームです。
        </p>
      </div>
    </section>
  );
};

export default Hero;
