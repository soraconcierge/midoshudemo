
import React from 'react';

const Company: React.FC = () => {
  const info = [
    { label: "サービス名", value: "ミドシーコイン (MIDSEA COIN)" },
    { label: "運営会社", value: "株式会社ミドシー" },
    { label: "設立", value: "2024年4月1日" },
    { label: "代表者", value: "代表取締役　佐藤 誠" },
    { label: "所在地", value: "東京都港区六本木 3-4-5 ミドシーセンタービル 24F" },
    { label: "事業内容", value: "デジタルアセットプラットフォームの運営、次世代決済システムの開発" },
  ];

  return (
    <section id="company" className="py-32 px-6 bg-slate-900/30">
      <div className="max-w-4xl mx-auto">
        <div className="mb-16">
          <h2 className="text-3xl font-bold mb-4">Company</h2>
          <div className="w-12 h-1 bg-sky-500"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-20">
          <div>
            <h3 className="text-xl font-bold mb-6 text-sky-400">Mission</h3>
            <p className="text-slate-300 leading-relaxed text-lg">
              「価値の循環を滑らかにし、世界をより自由に繋ぐ」<br /><br />
              私たちはミドシーコインを通じて、誰もが公平かつ安全に価値を交換できるインフラを構築します。
            </p>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-6 text-sky-400">Vision</h3>
            <p className="text-slate-300 leading-relaxed text-lg">
              境界のない経済圏が、<br />
              人々のライフスタイルを豊かにする未来。
            </p>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-800">
          <table className="w-full text-left border-collapse">
            <tbody>
              {info.map((item, i) => (
                <tr key={i} className="border-b border-slate-800 last:border-0 hover:bg-slate-800/20 transition-colors">
                  <th className="py-6 px-8 text-sm font-semibold text-slate-500 w-1/3 md:w-1/4">{item.label}</th>
                  <td className="py-6 px-8 text-sm text-slate-300">{item.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default Company;
