import React, { useState } from "react";
import { Bot, Mic, Camera, Sparkles } from "lucide-react";

const DEMO_LANGS = {
  en: {
    label: "EN",
    userQ: "Crop condition?",
    botText:
      "According to the latest satellite observation (dated 11 June), your soybean field shows healthy crop greenness and good soil moisture with no water stress.",
    question: "How does the crop look to you in the field right now?",
    pills: [
      { label: "🌱 Green & Healthy", reply: "Great! Keep monitoring soil moisture every 4–5 days and avoid over-watering black Vertisol soil." },
      { label: "🟡 Yellowing Leaves", reply: "Check lower leaves for nitrogen/waterlogging or shoot-fly damage. Upload a leaf photo for diagnosis." },
      { label: "🐛 Pest Attack", reply: "Scout 5 plants for caterpillars/sucking pests (ETL check) before spraying verified MPKV dosages." },
    ],
  },
  mr: {
    label: "मराठी",
    userQ: "माझे पीक कोणत्या टप्प्यावर आहे?",
    botText:
      "नवीनतम सॅटेलाइट छायाचित्रानुसार (११ जून), तुमच्या शेतातील पिकाची हिरवाई चांगली आहे आणि जमिनीतील ओलावा योग्य आहे.",
    question: "आता तुमच्या शेतात काही तण दिसत आहेत का?",
    pills: [
      { label: "🌱 हो, थोडेसे तण", reply: "१५–२५ दिवसांच्या टप्प्यात कोळपणी किंवा मजुरांद्वारे तण नियंत्रण करा." },
      { label: "💧 नाही, शेत स्वच्छ आहे", reply: "उत्तम! वाफसा स्थिती पाहूनच पुढचे पाणी द्या." },
    ],
  },
  hi: {
    label: "हिंदी",
    userQ: "फसल को पानी कब दें?",
    botText:
      "नवीनतम उपग्रह आंकड़ों (११ जून) के अनुसार, आपकी फसल की हरियाली अच्छी है और मिट्टी में पर्याप्त नमी मौजूद है।",
    question: "अभी खेत में मिट्टी की नमी कैसी लग रही है?",
    pills: [
      { label: "🌱 मिट्टी नम है", reply: "अभी सिंचाई की आवश्यकता नहीं है, 4–5 दिन बाद वाफसा स्थिति जांचें।" },
      { label: "🟡 ऊपरी परत सूखी है", reply: "मध्यम काली मिट्टी में ऊपरी 2–3 इंच सूखने पर ही हल्की सिंचाई करें।" },
    ],
  },
};

export function KisanAIPreview({ interactive = true, compact = false }) {
  const [lang, setLang] = useState("en");
  const [picked, setPicked] = useState(null);
  const data = DEMO_LANGS[lang];

  const stopLink = (e) => {
    if (interactive) {
      e.preventDefault();
      e.stopPropagation();
    }
  };

  if (compact) {
    return (
      <div className="grid h-full w-full place-items-center bg-[#0c1a13] p-2">
        <Bot size={24} className="text-accent" />
      </div>
    );
  }

  return (
    <div
      onClick={interactive ? stopLink : undefined}
      className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#07130d] via-[#0a1912] to-[#080808] p-4 sm:p-5"
    >
      {/* Top Advisor Bar */}
      <div className="flex items-center justify-between border-b border-emerald-500/20 pb-3">
        <div className="flex items-center gap-2.5">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-accent/15 text-accent ring-1 ring-accent/40">
            <Bot size={16} />
          </span>
          <div>
            <p className="font-display text-sm font-800 uppercase tracking-tight text-ink">
              Kisan AI Advisor
            </p>
            <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-accent">
              Mistral · Gemini Fallback
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1 rounded-full border border-emerald-500/30 bg-black/40 p-0.5">
          {Object.entries(DEMO_LANGS).map(([k, v]) => (
            <button
              key={k}
              type="button"
              onClick={(e) => {
                stopLink(e);
                setLang(k);
                setPicked(null);
              }}
              className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-600 transition-colors ${
                lang === k ? "bg-accent text-black" : "text-ink/65 hover:text-ink"
              }`}
            >
              {v.label}
            </button>
          ))}
        </div>
      </div>

      {/* Chat Stream */}
      <div className="my-auto flex flex-col gap-2.5 py-3 text-left">
        <div className="self-end rounded-2xl rounded-br-sm bg-amber-500/90 px-3.5 py-1.5 text-xs font-600 text-black shadow">
          {data.userQ}
        </div>

        <div className="max-w-[92%] rounded-2xl rounded-bl-sm border border-emerald-500/25 bg-[#10261b]/90 p-3 text-[12px] leading-relaxed text-ink/90 shadow-lg">
          <p>{data.botText}</p>
          <p className="mt-2 flex items-center gap-1.5 font-semibold text-emerald-300">
            <Sparkles size={12} className="shrink-0 text-accent" />
            {data.question}
          </p>
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {data.pills.map((pill) => {
              const isSelected = picked?.label === pill.label;
              return (
                <button
                  key={pill.label}
                  type="button"
                  onClick={(e) => {
                    stopLink(e);
                    setPicked(pill);
                  }}
                  className={`rounded-full border px-2.5 py-1 text-[11px] font-600 transition-all ${
                    isSelected
                      ? "border-accent bg-accent text-black"
                      : "border-emerald-400/40 bg-emerald-500/15 text-emerald-200 hover:border-accent hover:bg-emerald-500/30"
                  }`}
                >
                  {pill.label}
                </button>
              );
            })}
          </div>
          {picked && (
            <p className="mt-2 rounded-lg border border-accent/30 bg-black/45 px-2.5 py-1.5 text-[11px] text-accent">
              {picked.reply}
            </p>
          )}
        </div>
      </div>

      {/* Bottom Input Dock */}
      <div className="flex items-center justify-between gap-2 rounded-full border border-emerald-500/25 bg-black/50 px-3 py-1.5">
        <div className="flex items-center gap-2 text-ink/50">
          <Camera size={14} className="text-emerald-300" />
          <Mic size={14} className="text-accent" />
          <span className="font-mono text-[10px] tracking-wide">Voice · Leaf Photo · 1-Tap Pills</span>
        </div>
        <span className="h-2 w-2 rounded-full bg-accent" />
      </div>
    </div>
  );
}
