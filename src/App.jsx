import React, { useState } from "react";
import "./App.css";

export default function App() {
  const [age, setAge] = useState("");
  const [sex, setSex] = useState("female");
  const [systolic, setSystolic] = useState("");
  const [diastolic, setDiastolic] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const inputBase =
    "w-full border border-gray-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm";

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setResult(null);

    const ageNum = Number(age);
    const sysNum = Number(systolic);
    const diaNum = Number(diastolic);

    if (!ageNum || ageNum < 1) {
      setError("Please enter a valid age.");
      return;
    }

    // basic sanity checks for BP ranges
    if (!sysNum || !diaNum || sysNum < 70 || diaNum < 40) {
      setError("Please enter realistic blood pressure values.");
      return;
    }

    const zone = classifyBP(sysNum, diaNum);
    const interpretation = interpretBP(sysNum, diaNum, zone);
    const lifestyleTips = lifestyleAdvice(zone);

    setResult({
      systolic: sysNum,
      diastolic: diaNum,
      zone,
      interpretation,
      lifestyleTips,
    });
  };

  const classifyBP = (sys, dia) => {
    // General adult BP categories (educational, not diagnostic)
    if (sys < 90 || dia < 60)
      return { level: "low", label: "Below Typical Range" };
    if (sys < 120 && dia < 80)
      return { level: "normal", label: "Normal Range" };
    if (sys >= 120 && sys <= 129 && dia < 80)
      return { level: "elevated", label: "Elevated" };
    if ((sys >= 130 && sys <= 139) || (dia >= 80 && dia <= 89))
      return { level: "stage1", label: "High (Stage 1–like)" };
    if ((sys >= 140 && sys <= 179) || (dia >= 90 && dia <= 119))
      return { level: "stage2", label: "High (Stage 2–like)" };
    // Very high readings
    return { level: "veryhigh", label: "Very High Reading" };
  };

  const interpretBP = (sys, dia, zone) => {
    const level = zone.level;

    switch (level) {
      case "low":
        return (
          "This is below the usual adult range. Some people feel fine with lower " +
          "blood pressure, but dizziness or faintness can be a sign to speak with a professional."
        );
      case "normal":
        return (
          "This is within the generally healthy range for most adults. " +
          "Maintaining a balanced lifestyle can help keep it here over time."
        );
      case "elevated":
        return (
          "This is slightly above the ideal range. It often responds well to lifestyle changes " +
          "like more movement, less salt, and managing stress."
        );
      case "stage1":
        return (
          "This reading is higher than ideal and may indicate increased strain on your heart and blood vessels. " +
          "Lifestyle improvements are especially important, and a healthcare professional can give personalized guidance."
        );
      case "stage2":
        return (
          "This is a clearly high reading. Over time, blood pressure in this range can raise the risk of heart, brain, " +
          "and kidney problems if not managed. A health professional can help you plan next steps."
        );
      case "veryhigh":
        return (
          "This is a very high blood pressure reading. Do not rely on this tool alone. " +
          "If readings like this are real and repeat, it’s important to contact a healthcare professional promptly."
        );
      default:
        return "";
    }
  };

  const lifestyleAdvice = (zone) => {
    switch (zone.level) {
      case "low":
        return [
          "Stand up slowly if you feel dizzy or light-headed.",
          "Stay hydrated throughout the day.",
          "Talk with a healthcare professional if you often feel weak or faint.",
        ];
      case "normal":
        return [
          "Keep moving regularly (walking, cycling, or similar most days).",
          "Aim for plenty of fruits, vegetables, and whole grains.",
          "Limit highly processed food, excess salt, and sugary drinks.",
          "Protect your sleep routine and manage day-to-day stress.",
        ];
      case "elevated":
        return [
          "Increase daily movement (even short walks add up).",
          "Cut back on salty snacks, fast food, and heavily processed meals.",
          "Keep alcohol, caffeine, and smoking (if any) as low as possible.",
          "Build a regular wind-down routine to reduce stress.",
        ];
      case "stage1":
        return [
          "Aim for 150–300 minutes per week of moderate activity (like brisk walking), if safe for you.",
          "Choose a mostly home-cooked, lower-salt eating pattern with plenty of plants.",
          "Work on a stable sleep schedule and stress-management habits (breathing, journaling, stretching, etc.).",
          "Discuss your readings with a healthcare professional, especially if they’re consistently in this range.",
        ];
      case "stage2":
        return [
          "Avoid relying on apps alone; track your readings and share them with a professional.",
          "Be careful with high-salt foods and heavy alcohol use.",
          "Ask a clinician what type and intensity of exercise is safe for you.",
          "Try to keep a log of your blood pressure, sleep, and symptoms.",
        ];
      case "veryhigh":
        return [
          "Do not ignore repeated very high readings on a home monitor.",
          "Avoid extreme exertion until a professional has reviewed your numbers.",
          "Keep a record of your readings (with date and time) to show a clinician.",
        ];
      default:
        return [];
    }
  };

  const badgeClass = (level) => {
    switch (level) {
      case "low":
        return "bg-sky-100 text-sky-700";
      case "normal":
        return "bg-emerald-100 text-emerald-700";
      case "elevated":
        return "bg-yellow-100 text-yellow-700";
      case "stage1":
        return "bg-orange-100 text-orange-700";
      case "stage2":
        return "bg-red-100 text-red-700";
      case "veryhigh":
        return "bg-rose-100 text-rose-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center py-10 px-4">
      <div className="w-full max-w-md h-fit bg-white shadow-md rounded-xl p-6">
        <h2 className="text-2xl font-semibold text-center mb-2">
          Blood Pressure Lifestyle Risk Helper
        </h2>
        <p className="text-gray-500 text-sm text-center mb-5">
          Get a lifestyle-focused look at what your blood pressure reading may
          suggest about your heart health. Informational only, not medical
          advice or a diagnosis.
        </p>

        {/* FORM */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Row 1: Age + Sex */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-sm font-medium block">Age (years)</label>
              <input
                className={inputBase}
                type="number"
                placeholder="e.g. 35"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                required
              />
            </div>

            <div className="space-y-1">
              <label className="text-sm font-medium block">Sex</label>
              <select
                className={inputBase}
                value={sex}
                onChange={(e) => setSex(e.target.value)}
              >
                <option value="female">Female</option>
                <option value="male">Male</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>

          {/* Row 2: Blood pressure */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-sm font-medium block">
                Systolic (top)
              </label>
              <input
                className={inputBase}
                type="number"
                placeholder="e.g. 124"
                value={systolic}
                onChange={(e) => setSystolic(e.target.value)}
                required
              />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium block">
                Diastolic (bottom)
              </label>
              <input
                className={inputBase}
                type="number"
                placeholder="e.g. 78"
                value={diastolic}
                onChange={(e) => setDiastolic(e.target.value)}
                required
              />
            </div>
          </div>

          <p className="text-[11px] text-gray-400">
            Use the average of 2–3 readings taken a minute apart, after resting
            quietly and avoiding caffeine or nicotine for ~30 minutes.
          </p>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg text-sm transition"
          >
            Check Lifestyle Risk
          </button>
        </form>

        {/* ERROR */}
        {error && (
          <p className="mt-4 bg-red-100 text-red-600 p-3 rounded-lg text-sm">
            {error}
          </p>
        )}

        {/* RESULT */}
        {result && (
          <div className="bg-gray-50 p-4 rounded-lg shadow-inner mt-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-lg font-medium">Your BP Analysis</h3>
              <span
                className={`px-2 py-1 rounded-full text-xs font-semibold ${badgeClass(
                  result.zone.level
                )}`}
              >
                {result.zone.label}
              </span>
            </div>

            <p className="text-2xl font-bold text-blue-600 mb-1">
              {result.systolic} / {result.diastolic} mmHg
            </p>

            <p className="text-sm text-gray-700 mb-3">
              {result.interpretation}
            </p>

            {result.lifestyleTips?.length > 0 && (
              <>
                <h4 className="text-sm font-semibold mb-1">
                  Lifestyle-oriented tips:
                </h4>
                <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
                  {result.lifestyleTips.map((tip, idx) => (
                    <li key={idx}>{tip}</li>
                  ))}
                </ul>
              </>
            )}

            <hr className="my-3" />

            <p className="text-[11px] text-gray-400">
              Home blood pressure readings can be affected by cuff size,
              measurement technique, stress, pain, caffeine, and many other
              factors. Always discuss ongoing high or concerning readings with a
              qualified healthcare professional.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
