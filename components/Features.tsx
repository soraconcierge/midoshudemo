
import React from 'react';
import { 
  MessageSquare, 
  Zap, 
  ShieldCheck, 
  Globe, 
  Layers, 
  Cpu 
} from 'lucide-react';

const featureList = [
  {
    title: "自然言語理解",
    description: "人間のように自然な対話が可能な、高度な言語処理エンジンを搭載。",
    icon: <MessageSquare className="w-6 h-6 text-sky-400" />,
  },
  {
    title: "高速レスポンス",
    description: "独自のエッジ・コンピューティング技術により、遅延を最小限に抑制。",
    icon: <Zap className="w-6 h-6 text-yellow-400" />,
  },
  {
    title: "セキュリティ",
    description: "軍用レベルの暗号化と、厳格なプライバシー保護ポリシーを適用。",
    icon: <ShieldCheck className="w-6 h-6 text-green-400" />,
  },
  {
    title: "多言語対応",
    description: "100以上の言語で即座に翻訳、要約、生成が可能。",
    icon: <Globe className="w-6 h-6 text-indigo-400" />,
  },
  {
    title: "マルチモーダル",
    description: "テキストだけでなく、画像、音声、動画もシームレスに処理。",
    icon: <Layers className="w-6 h-6 text-purple-400" />,
  },
  {
    title: "API連携",
    description: "既存のシステムに数分で統合可能な、直感的で堅牢なAPI。",
    icon: <Cpu className="w-6 h-6 text-rose-400" />,
  },
];

const Features: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {featureList.map((feature, index) => (
        <div 
          key={index} 
          className="group p-8 glass rounded-3xl border-slate-800 hover:border-sky-500/50 transition-all duration-300 hover:-translate-y-1"
        >
          <div className="w-12 h-12 rounded-2xl bg-slate-800 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
            {feature.icon}
          </div>
          <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
          <p className="text-slate-400 leading-relaxed text-sm">
            {feature.description}
          </p>
        </div>
      ))}
    </div>
  );
};

export default Features;
