"use client";
import { useState } from "react";

const TYPE_OPTIONS = [
  "Newsletter Signup", "Ebook Download", "Demo Request",
  "Purchase / Order Confirmation", "Contact Form Submission",
  "Whitepaper Download", "Course Enrollment", "Free Trial Signup",
];

export default function Home() {
  const [form, setForm] = useState({ conversionType: "Newsletter Signup", nextStep: "", relatedResources: "", socialSharing: "yes" });
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const generate = async () => {
    setLoading(true); setError(""); setResult("");
    try {
      const res = await fetch("/api/generate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
      const data = await res.json();
      if (!res.ok) { setError(data.error || "Error"); return; }
      setResult(data.result);
    } catch { setError("Failed to generate."); } finally { setLoading(false); }
  };

  const copy = async () => { await navigator.clipboard.writeText(result); setCopied(true); setTimeout(() => setCopied(false), 2000); };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-green-950 to-slate-900 text-white">
      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent mb-3">Thank You Page Generator</h1>
          <p className="text-slate-400">High-converting confirmation pages for every conversion type.</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-slate-900/60 border border-slate-700/50 rounded-2xl p-6 space-y-5">
            <div>
              <label className="block text-sm text-slate-300 mb-1">Conversion Type *</label>
              <select name="conversionType" value={form.conversionType} onChange={handleChange}
                className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-2.5 text-white focus:border-green-500 focus:outline-none">
                {TYPE_OPTIONS.map((t) => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm text-slate-300 mb-1">Next Logical Step</label>
              <input name="nextStep" value={form.nextStep} onChange={handleChange}
                placeholder="e.g., Book a strategy call, Browse the blog"
                className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:border-green-500 focus:outline-none" />
            </div>
            <div>
              <label className="block text-sm text-slate-300 mb-1">Related Resources</label>
              <input name="relatedResources" value={form.relatedResources} onChange={handleChange}
                placeholder="e.g., Case studies, Documentation, Pricing page"
                className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:border-green-500 focus:outline-none" />
            </div>
            <div className="flex items-center gap-4">
              <label className="flex items-center gap-2 text-sm text-slate-300">
                <input type="checkbox" name="socialSharing" checked={form.socialSharing === "yes"} onChange={(e) => setForm(p => ({ ...p, socialSharing: e.target.checked ? "yes" : "no" }))} className="w-4 h-4 accent-green-500" />
                Include social sharing
              </label>
            </div>
            {error && <p className="text-red-400 text-sm">{error}</p>}
            <button onClick={generate} disabled={loading}
              className="w-full bg-green-600 hover:bg-green-500 disabled:bg-green-900 text-white font-semibold py-3 rounded-xl transition-colors">
              {loading ? "Generating..." : "Generate Thank You Page"}
            </button>
          </div>
          <div className="bg-slate-900/60 border border-slate-700/50 rounded-2xl p-6 flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-green-300">Page Copy</h2>
              {result && <button onClick={copy} className="text-sm text-green-400 hover:text-green-300 border border-green-500/40 px-3 py-1 rounded-lg">{copied ? "✓ Copied" : "Copy"}</button>}
            </div>
            <div className="flex-1 bg-slate-800/50 rounded-xl p-5 overflow-y-auto max-h-[600px]">
              {result ? <pre className="whitespace-pre-wrap text-slate-200 text-sm leading-relaxed">{result}</pre> : (
                <div className="flex items-center justify-center h-full text-slate-500"><p>Copy will appear here...</p></div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
