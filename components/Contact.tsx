
import React from 'react';
import { Mail, ArrowRight } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-32 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="mb-16 text-center">
          <h2 className="text-3xl font-bold mb-4">Contact</h2>
          <p className="text-slate-400">ミドシーコインに関するお問い合わせやご相談はこちらから。</p>
        </div>

        <div className="glass p-8 md:p-12 rounded-3xl border-slate-800">
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 ml-1">お名前</label>
                <input 
                  type="text" 
                  placeholder="山田 太郎" 
                  className="w-full bg-slate-900/50 border border-slate-800 rounded-xl px-4 py-3 focus:outline-none focus:border-sky-500 transition-colors"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 ml-1">メールアドレス</label>
                <input 
                  type="email" 
                  placeholder="contact@midsea-coin.com" 
                  className="w-full bg-slate-900/50 border border-slate-800 rounded-xl px-4 py-3 focus:outline-none focus:border-sky-500 transition-colors"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-500 ml-1">お問い合わせ内容</label>
              <textarea 
                rows={5} 
                placeholder="メッセージを入力してください..." 
                className="w-full bg-slate-900/50 border border-slate-800 rounded-xl px-4 py-3 focus:outline-none focus:border-sky-500 transition-colors resize-none"
              ></textarea>
            </div>
            <button className="w-full md:w-auto px-12 py-4 bg-sky-500 hover:bg-sky-600 rounded-full font-bold transition-all flex items-center justify-center gap-2 group">
              送信する
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </form>
          
          <div className="mt-12 pt-12 border-t border-slate-800 flex flex-col items-center text-center">
            <div className="flex items-center gap-3 text-slate-400 mb-2">
              <Mail className="w-5 h-5 text-sky-400" />
              <span>support@midsea-coin.com</span>
            </div>
            <p className="text-xs text-slate-600">通常24時間以内に返信させていただきます。</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
