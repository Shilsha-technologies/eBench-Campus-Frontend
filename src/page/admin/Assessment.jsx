import { useState, useEffect } from "react";
import { Pencil, Trash } from "lucide-react";
import {
  useAddTestConfigLevelMutation,
  useEditTestConfigLevelMutation,

  useGetTestConfigQuery,
  useAddDifficultyMutation,
  useEditDifficultyMutation,
  // useDeleteDifficultyMutation, // removed delete
  useToggleLevelStatusMutation,
  useToggleDifficultyStatusMutation,
  useDeleteTestConfigLevelMutation,
} from "../../redux/services/adminApi";
import toast from "react-hot-toast";

// ─── Constants ────────────────────────────────────────────────────────────────

const LEVEL_ICONS = { 1: "🎙", 2: "📝", 3: "🎥" };
const LEVEL_COLORS = {
  1: { ring: "ring-green-400", bg: "bg-green-50", icon: "bg-green-600", badge: "bg-green-100 text-green-700", dot: "bg-green-500", label: "text-green-700" },
  2: { ring: "ring-emerald-400", bg: "bg-emerald-50", icon: "bg-emerald-600", badge: "bg-emerald-100 text-emerald-700", dot: "bg-emerald-500", label: "text-emerald-700" },
  3: { ring: "ring-teal-400", bg: "bg-teal-50", icon: "bg-teal-500", badge: "bg-teal-100 text-teal-700", dot: "bg-teal-500", label: "text-teal-700" },
};

const DIFF_META = {
  medium: { color: "amber", bg: "bg-amber-50", ring: "ring-amber-400", badge: "bg-amber-100 text-amber-700", dot: "bg-amber-400", text: "text-amber-700" },
  easy: { color: "emerald", bg: "bg-emerald-50", ring: "ring-emerald-400", badge: "bg-emerald-100 text-emerald-700", dot: "bg-emerald-400", text: "text-emerald-700" },
  hard: { color: "rose", bg: "bg-rose-50", ring: "ring-rose-400", badge: "bg-rose-100 text-rose-700", dot: "bg-rose-400", text: "text-rose-700" },
  Easy: { color: "emerald", bg: "bg-emerald-50", ring: "ring-emerald-400", badge: "bg-emerald-100 text-emerald-700", dot: "bg-emerald-400", text: "text-emerald-700" },
  Medium: { color: "amber", bg: "bg-amber-50", ring: "ring-amber-400", badge: "bg-amber-100 text-amber-700", dot: "bg-amber-400", text: "text-amber-700" },
  Hard: { color: "rose", bg: "bg-rose-50", ring: "ring-rose-400", badge: "bg-rose-100 text-rose-700", dot: "bg-rose-400", text: "text-rose-700" },
};

// ─── Tiny Helpers ─────────────────────────────────────────────────────────────

const Toggle = ({ checked, onChange }) => (
  <button
    type="button"
    role="switch"
    aria-checked={checked}
    onClick={() => onChange(!checked)}
    className={`relative w-10 h-[22px] rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-green-500 flex-shrink-0
      ${checked ? "bg-green-600" : "bg-green-400"}`}
  >
    <span className={`absolute top-[2px] left-[2px] w-[18px] h-[18px] bg-white rounded-full shadow transition-transform duration-200 ${checked ? "translate-x-[18px]" : ""}`} />
  </button>
);

const Badge = ({ children, className = "" }) => (
  <span className={`inline-flex items-center text-xs font-semibold px-2.5 py-0.5 rounded-full whitespace-nowrap ${className}`}>{children}</span>
);

const Field = ({ label, note, children }) => (
  <div>
    <div className="flex items-baseline gap-2 mb-1.5 flex-wrap">
      <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{label}</label>
      {note && <span className="text-xs text-slate-400 normal-case font-normal">{note}</span>}
    </div>
    {children}
  </div>
);


const SliderField = ({
  label,
  note,
  min,
  max,
  step,
  value,
  onChange,
}) => {
  const percentage = ((value - min) / (max - min)) * 100;

  return (
    <Field label={label} note={note}>
      <div className="flex items-center gap-3">
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          style={{
            background: `linear-gradient(to right, #16a34a ${percentage}%, #e2e8f0 ${percentage}%)`,
          }}
          className="flex-1 min-w-0 h-2 rounded-full appearance-none cursor-pointer accent-green-600"
        />
        <span className="text-sm font-semibold text-slate-600 whitespace-nowrap tabular-nums shrink-0">
          {value}/{max}
        </span>
      </div>
    </Field>
  );
};

const ToggleRow = ({ label, sub, checked, onChange, campusOnly, isCampus }) => {
  const disabled = campusOnly && !isCampus;
  return (
    <div className={`flex items-center justify-between gap-3 py-3 border-b border-slate-50 last:border-0 ${disabled ? "opacity-40" : ""}`}>
      <div className="min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-sm text-slate-700 font-medium">{label}</span>
          {campusOnly && <Badge className="bg-green-100 text-green-700">Campus only</Badge>}
        </div>
        {sub && <p className="text-xs text-slate-400 mt-0.5">{sub}</p>}
      </div>
      <Toggle checked={!disabled && checked} onChange={disabled ? () => { } : onChange} />
    </div>
  );
};

// ─── Confirm Dialog ───────────────────────────────────────────────────────────

const ConfirmDialog = ({ open, title, body, onConfirm, onCancel, loading = false, danger = true }) => {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-3 sm:p-4">
      <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={onCancel} />
      <div className="relative z-10 bg-white rounded-2xl shadow-2xl p-5 sm:p-6 w-full max-w-sm max-h-[90vh] overflow-y-auto">
        <h3 className="font-bold text-slate-900 mb-2">{title}</h3>
        <p className="text-sm text-slate-500 mb-6">{body}</p>
        <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3">
          <button
            onClick={onCancel}
            disabled={loading}
            className="w-full sm:w-auto px-4 py-2 text-sm text-slate-600 bg-slate-100 rounded-xl hover:bg-slate-200 transition-colors font-medium disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            disabled={loading}
            className={`w-full sm:w-auto px-4 py-2 text-sm text-white rounded-xl font-medium transition-colors flex items-center justify-center gap-2 disabled:opacity-70
              ${danger ? "bg-rose-500 hover:bg-rose-600" : "bg-green-600 hover:bg-green-700"}`}
          >
            {loading && <span className="animate-spin text-xs">⏳</span>}
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
};

// ─── Difficulty Edit Modal ────────────────────────────────────────────────────

const DiffModal = ({ diff, levelNum, levelName, onSave, onClose, isSaving }) => {
  const isNonTechnical = levelName === "Non-technical";

  const [d, setD] = useState({
    ...diff,
    time: diff?._id ? diff?.timeLimit : diff?.time,
    // Technical fields
    mcq_count: diff?.mcqCount ?? diff?.mcq_count ?? 0,
    coding_count: diff?.codingCount ?? diff?.coding_count ?? 0,
    scenario_count: diff?.scenarioCount ?? diff?.scenario_count ?? 0,
    // Non-technical fields (check both camelCase and snake_case from API)
    objective_count: diff?.objectiveCount ?? diff?.objective_count ?? 0,
    aptitude_numerical_count: diff?.aptitudeNumericalCount ?? diff?.aptitude_numerical_count ?? 0,
    logical_reasoning_count: diff?.logicalReasoningCount ?? diff?.logical_reasoning_count ?? 0,
    scenario_case_count: diff?.scenarioCaseCount ?? diff?.scenario_case_count ?? 0,
    descriptive_count: diff?.descriptiveCount ?? diff?.descriptive_count ?? 0,
    // Common fields
    randomize: diff?._id ? diff?.randomizeQuestions : diff?.randomize,
    negativeMarking: diff?._id ? diff?.negativeMarking : diff?.negativeMarking,
    sectionTimer: diff?._id ? diff?.sectionTimer : diff?.sectionTimer,
    codingRound: diff?._id ? diff?.codingRound : diff?.codingRound,
  });
  const m = DIFF_META[d.label] || DIFF_META["Easy"];
  const set = (key, val) => setD(prev => ({ ...prev, [key]: val }));

  const totalQ = isNonTechnical
    ? (d.objective_count ?? 0) + (d.aptitude_numerical_count ?? 0) + (d.logical_reasoning_count ?? 0) + (d.scenario_case_count ?? 0) + (d.descriptive_count ?? 0)
    : (d.mcq_count ?? 0) + (d.coding_count ?? 0) + (d.scenario_count ?? 0);

  console.log("d", d);
  console.log("dif", diff);
  return (
    <div className="fixed inset-0 z-100 flex items-center justify-center p-3 sm:p-4">
      <div className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative z-10 w-full max-w-xl bg-white rounded-3xl shadow-2xl flex flex-col max-h-[75vh] sm:max-h-[90vh]">

        {/* Header */}
        <div className={`flex items-start sm:items-center justify-between gap-3 px-4 sm:px-6 py-4 sm:py-5 border-b border-slate-100 rounded-t-3xl ${m.bg}`}>
          <div className="flex items-center gap-3 min-w-0">
            <div className={`w-3 h-3 rounded-full shrink-0 ${m.dot}`} />
            <div className="min-w-0">
              <h2 className="font-bold text-slate-900 text-sm sm:text-base truncate">{diff?._id ? 'Edit' : 'Add'} {d.label} Difficulty</h2>
              <p className="text-xs text-slate-500 mt-0.5">{levelName} — Configure assessment rules</p>
            </div>
          </div>
          <button onClick={onClose} className="w-8 h-8 flex items-center justify-center rounded-xl hover:bg-white/80 text-slate-400 transition-colors shrink-0">✕</button>
        </div>

        {/* Body */}
        <div className="overflow-y-auto p-4 sm:p-6 space-y-5 sm:space-y-6 flex-1">
          {(!d._id && !d.id) && (
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Difficulty</label>
              <select value={d.label} onChange={e => set("label", e.target.value)} className="w-full rounded border border-slate-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-400">
                {["Easy", "Medium", "Hard"].map(opt => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
            </div>
          )}

          {isNonTechnical ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              <SliderField label="Objective Questions" min={0} max={60} step={1} value={d.objective_count} onChange={v => set("objective_count", v)} color="green" />
              <SliderField label="Aptitude Numerical" min={0} max={60} step={1} value={d.aptitude_numerical_count} onChange={v => set("aptitude_numerical_count", v)} color="blue" />
              <SliderField label="Logical Reasoning" min={0} max={60} step={1} value={d.logical_reasoning_count} onChange={v => set("logical_reasoning_count", v)} color="purple" />
              <SliderField label="Scenario Case" min={0} max={60} step={1} value={d.scenario_case_count} onChange={v => set("scenario_case_count", v)} color="amber" />
              <SliderField label="Descriptive" min={0} max={60} step={1} value={d.descriptive_count} onChange={v => set("descriptive_count", v)} color="rose" />
              <SliderField label="Time Limit" min={5} max={120} step={5} value={d.time} onChange={v => set("time", v)} unit=" min" color="sky" />
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              <SliderField label="MCQ Questions" min={0} max={60} step={1} value={d.mcq_count} onChange={v => set("mcq_count", v)} color="green" />
              <SliderField label="Coding Questions" min={0} max={60} step={1} value={d.coding_count} onChange={v => set("coding_count", v)} color="blue" />
              <SliderField label="Scenario Questions" min={0} max={60} step={1} value={d.scenario_count} onChange={v => set("scenario_count", v)} color="purple" />
              <SliderField label="Time Limit" min={5} max={120} step={5} value={d.time} onChange={v => set("time", v)} unit=" min" color="sky" />
            </div>
          )}

          <div className="bg-slate-50 rounded-2xl px-3 sm:px-4">
            <ToggleRow label="Randomize Questions" sub="Shuffle order for each candidate" checked={d.randomize} onChange={v => set("randomize", v)} />
            <ToggleRow label="Negative Marking" sub="−0.25 per wrong answer" checked={d.negativeMarking} onChange={v => set("negativeMarking", v)} />
            <ToggleRow label="Section-wise Timer" sub="Each topic gets its own countdown" checked={d.sectionTimer} onChange={v => set("sectionTimer", v)} />
            {!isNonTechnical && (
              <ToggleRow
                label="Include Coding Round"
                sub="Add a live coding problem at the end"
                checked={d.codingRound}
                onChange={v => set("codingRound", v)}
              />
            )}
          </div>

          {/* Summary */}
          <div className={`rounded-2xl border border-gray-200 ${m.ring} ${m.bg} p-3 sm:p-4`}>
            <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Summary</div>
            <div className="grid grid-cols-3 gap-2 sm:gap-3 text-center">
              {[["Questions", totalQ], ["Duration", `${diff?.time ?? diff?.timeLimit ?? d.time}m`], ["Difficulty", d.label]].map(([k, v]) => (
                <div key={k} className="bg-white/70 rounded-xl py-2 px-2 sm:px-3">
                  <div className={`text-base sm:text-lg font-bold ${m.text}`}>{v}</div>
                  <div className="text-[10px] sm:text-xs text-slate-400">{k}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-4 sm:px-6 py-3 sm:py-4 border-t border-slate-100 flex flex-col-reverse sm:flex-row gap-2 sm:gap-3 sm:justify-end">
          <button onClick={onClose} disabled={isSaving} className="w-full sm:w-auto px-5 py-2.5 rounded-xl text-sm text-slate-500 bg-slate-100 hover:bg-slate-200 font-medium transition-colors disabled:opacity-50">
            Discard
          </button>
          <button
            onClick={() => onSave({ ...d, questions: totalQ })}
            disabled={isSaving}
            className="w-full sm:w-auto px-6 py-2.5 rounded-xl text-sm text-white bg-green-600 hover:bg-green-700 font-semibold transition-colors shadow-md shadow-green-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isSaving && <span className="animate-spin text-xs">⏳</span>}
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
};


// ─── Level Edit / Add Modal ───────────────────────────────────────────────────

const LevelModal = ({ level, onSave, onClose, isNew, isSaving }) => {
  const [l, setL] = useState({
    ...level,
    estimated_duration: level?.estimated_duration ?? level?.duration ?? ""
  });
  const set = (k, v) => setL(p => ({ ...p, [k]: v }));

  return (
    <div className="fixed inset-0 z-100 flex items-center justify-center p-3 sm:p-4">
      <div className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative z-10 w-full max-w-md bg-white rounded-3xl shadow-2xl max-h-[90vh] flex flex-col">
        <div className="flex items-center justify-between gap-3 px-4 sm:px-6 py-4 sm:py-5 border-b border-slate-100">
          <h2 className="font-bold text-slate-900 truncate">{isNew ? "Add Assessment Level" : "Edit Assessment Level"}</h2>
          <button onClick={onClose} className="w-8 h-8 flex items-center justify-center rounded-xl hover:bg-slate-100 text-slate-400 shrink-0">✕</button>
        </div>
        <div className="p-4 sm:p-6 space-y-4 sm:space-y-5 overflow-y-auto flex-1">
          <Field label="Assessment Type">
            <select
              value={l.name}
              onChange={e => set("name", e.target.value)}
              className="w-full text-sm bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-green-400 text-slate-700"
            >
              <option value="">Select type</option>
              <option value="Technical">Technical</option>
              <option value="Non-technical">Non-technical</option>
            </select>
          </Field>
          <Field label="Description">
            <textarea
              value={l.description ?? ""}
              onChange={e => set("description", e.target.value)}
              rows={2}
              className="w-full text-sm bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-green-400 text-slate-700 resize-none"
            />
          </Field>
          <Field label="Estimated Duration">
            <input
              value={l.estimated_duration ?? ""}
              onChange={e => set("estimated_duration", e.target.value)}
              placeholder="e.g. 30 mins"
              className="w-full text-sm bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-green-400 text-slate-700"
            />
          </Field>
        </div>
        <div className="px-4 sm:px-6 py-3 sm:py-4 border-t border-slate-100 flex flex-col-reverse sm:flex-row gap-2 sm:gap-3 sm:justify-end">
          <button onClick={onClose} disabled={isSaving} className="w-full sm:w-auto px-5 py-2.5 rounded-xl text-sm text-slate-500 bg-slate-100 hover:bg-slate-200 font-medium transition-colors disabled:opacity-50">
            Cancel
          </button>
          <button
            onClick={() => { if (l.name.trim()) onSave(l); }}
            disabled={!l.name.trim() || isSaving}
            className="w-full sm:w-auto px-6 py-2.5 rounded-xl text-sm text-white bg-green-600 hover:bg-green-700 font-semibold transition-colors shadow-md shadow-green-200 disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {isSaving && <span className="animate-spin text-xs">⏳</span>}
            {isNew ? "Create Assessment" : "Save"}
          </button>
        </div>
      </div>
    </div>
  );
};

// ─── New Difficulty Modal (label picker → reuses DiffModal) ───────────────────

const NewDiffModal = ({ levelNum, levelName, existing, onSave, onClose, isSaving }) => {
  const available = ["Easy", "Medium", "Hard"].filter(l => !existing.includes(l));
  const [label] = useState(available[0] || "Easy");
  const isNonTechnical = levelName === "Non-technical";

  const blank = {
    label,
    time: 20,
    randomize: false,
    negativeMarking: false,
    sectionTimer: false,
    codingRound: false,
    ...(isNonTechnical ? {
      objective_count: 2,
      aptitude_numerical_count: 1,
      logical_reasoning_count: 1,
      scenario_case_count: 2,
      descriptive_count: 1,
    } : {
      mcq_count: 6,
      coding_count: 4,
      scenario_count: 0,
    }),
  };
  return (
    <DiffModal
      diff={blank}
      levelNum={levelNum}
      levelName={levelName}
      onSave={onSave}
      onClose={onClose}
      isSaving={isSaving}
    />
  );
};

// ─── Level Card ───────────────────────────────────────────────────────────────

const LevelCard = ({ level, onEditLevel, onToggleLevel, onEditDiff, onDeleteDiff, onAddDiff, onToggleDiff, onViewDiff, isLoading }) => {
  const c = LEVEL_COLORS[level.num] || LEVEL_COLORS[2];
  const totalQ = level?.difficulties?.reduce((s, d) => s + (d.questions || 0), 0) ?? 0;
  const maxTime = level?.difficulties?.reduce((m, d) => Math.max(m, (d.timeLimit ?? d.time_limit) || 0), 0) ?? 0;
  return (
    <div className={`rounded-3xl border border-gray-200 shadow-md bg-white ${c.ring} shadow-lg`}>

      {/* Header row */}
      <div
        className={`flex flex-wrap sm:flex-nowrap items-start sm:items-center gap-3 sm:gap-4 p-3 sm:p-5 select-none ${c.bg} rounded-3xl`}
      >
        {/* Icon */}
        <div
          className={`w-9 h-9 sm:w-12 sm:h-12 rounded-2xl flex items-center justify-center text-lg sm:text-2xl shrink-0 shadow-sm ${c.icon} shadow-md`}
        >
          {LEVEL_ICONS[level.num] || "📋"}
        </div>

        {/* Title + description */}
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <h3 className="font-bold text-green-900 text-sm sm:text-base break-words leading-snug">
              {level.name}
            </h3>
            <Badge
              className={
                (level?.isActive ?? level?.is_active)
                  ? "bg-green-100 text-green-600"
                  : "bg-red-100 text-red-600"
              }
            >
              {(level?.isActive ?? level?.is_active) ? "Active" : "Inactive"}
            </Badge>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 mt-0.5 break-words leading-snug">
            {level.description ?? level.desc}
          </p>
        </div>

        {/* Stats — hidden on mobile, shown md+ */}
        <div className="hidden md:flex items-center justify-center gap-5 text-center shrink-0">
          <div>
            <div className="font-bold text-green-800">{level?.difficulties?.length ?? 0}</div>
            <div className="text-xs text-slate-400">Difficulties</div>
          </div>
          {/* <div>
            <div className="font-bold text-green-800">{totalQ}</div>
            <div className="text-xs text-slate-400">Total Qs</div>
          </div> */}
          {/* <div>
            <div className="font-bold text-green-800">{maxTime}m</div>
            <div className="text-xs text-slate-400">Max Time</div>
          </div> */}
          <div>
            <div className="font-bold text-green-800">
              {level.estimated_duration ?? level.duration ?? level.total_duration ?? "—"}
            </div>
            <div className="text-xs text-slate-400">Duration</div>
          </div>
        </div>

        {/* Action buttons — full width on mobile, inline on sm+ */}
        <div
          className="flex items-center justify-end gap-2 shrink-0 w-full sm:w-auto sm:ml-auto pt-2 sm:pt-0 border-t sm:border-0 border-slate-100"
        >
          <button
            onClick={onEditLevel}
            className="w-8 h-8 cursor-pointer rounded-xl bg-white border border-slate-200 flex items-center justify-center text-slate-500 hover:text-green-600 hover:border-green-300 transition-all shrink-0"
          >
            <Pencil size={14} />
          </button>
          <button
            onClick={onToggleLevel}
            disabled={isLoading}
            className={`px-2 sm:px-3 h-8 cursor-pointer rounded-xl flex items-center justify-center transition-all
        ${!(level?.isActive ?? level?.is_active)
                ? "bg-green-100 text-green-600 border-green-300 hover:bg-green-200"
                : "bg-red-100 text-red-600 border-red-300 hover:bg-red-200"
              }
        ${isLoading ? "opacity-50 cursor-not-allowed" : ""}`}
          >
            {isLoading ? (
              <span className="animate-spin text-xs">⏳</span>
            ) : (
              <>
                {/* Short label on phone, full label on sm+ */}
                <span className="text-xs font-medium sm:hidden">
                  {(level?.isActive ?? level?.is_active) ? "Deactivate" : "Activate"}
                </span>
                <span className="text-xs font-medium hidden sm:inline">
                  {(level?.isActive ?? level?.is_active) ? "Deactivate" : "Activate"}
                </span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Difficulties table */}
      <div className="px-3 sm:px-5 pb-3 sm:pb-5 space-y-3 sm:space-y-4">
          <div className="flex items-center justify-between gap-2 mt-3 sm:mt-4 mb-2 sm:mb-3 flex-wrap">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Difficulty Configurations</span>
            <button
              onClick={onAddDiff}
              className="flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-green-600 bg-green-50 hover:bg-green-100 px-3 py-1.5 rounded-xl transition-colors whitespace-nowrap"
            >
              <span className="text-base leading-none">+</span> Add Difficulty
            </button>
          </div>

          {!level.difficulties?.length ? (
            <div className="py-8 sm:py-10 text-center text-sm text-slate-400 border-2 border-dashed border-slate-100 rounded-2xl px-3">
              No difficulty levels yet. Add one to get started.
            </div>
          ) : (
            <div className="overflow-x-auto border border-slate-100 rounded-2xl bg-white shadow-sm">
              <table className="w-full text-left border-collapse min-w-[640px]">
                <thead>
                  <tr className="border-b border-slate-100 bg-slate-50/75">
                    {["Difficulty", "Status", "Questions", "Time", "Rules & Flags", "Actions"].map(h => (
                      <th key={h} className={`py-3 px-3 sm:px-4 text-xs font-bold text-slate-500 uppercase tracking-wider whitespace-nowrap ${h === "Actions" ? "text-right" : ""}`}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100/50">
                  {level.difficulties.map(diff => (
                    <DiffRow
                      key={diff._id ?? diff.id}
                      diff={diff}
                      levelName={level.name}
                      onEditDiff={() => onEditDiff(diff)}
                      onToggle={() => onToggleDiff(level._id, diff._id ?? diff.id, diff.isActive ?? diff.is_active)}
                      onViewDiff={() => onViewDiff(diff, level.name)}
                    />
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
    </div>
  );
};

// ─── View Difficulty Modal ─────────────────────────────────────────────────────

const ViewDiffModal = ({ diff, levelName, onClose }) => {
  const m = DIFF_META[diff.label] || DIFF_META["Easy"];
  const isNonTechnical = levelName === "Non-technical";

  return (
    <div className="fixed inset-0 z-100 flex items-center justify-center p-3 sm:p-4">
      <div className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative z-10 w-full max-w-lg bg-white rounded-3xl shadow-2xl max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className={`flex items-start sm:items-center justify-between gap-3 px-4 sm:px-6 py-4 sm:py-5 border-b border-slate-100 rounded-t-3xl ${m.bg}`}>
          <div className="flex items-center gap-3 min-w-0">
            <div className={`w-3 h-3 rounded-full shrink-0 ${m.dot}`} />
            <div className="min-w-0">
              <h2 className="font-bold text-slate-900 text-sm sm:text-base truncate">{diff.label} Difficulty Details</h2>
              <p className="text-xs text-slate-500 mt-0.5">{levelName} Assessment</p>
            </div>
          </div>
          <button onClick={onClose} className="w-8 h-8 flex items-center justify-center rounded-xl hover:bg-white/80 text-slate-400 transition-colors shrink-0">✕</button>
        </div>

        {/* Body */}
        <div className="overflow-y-auto p-4 sm:p-6 space-y-4 sm:space-y-5 flex-1">
         

          {/* Question Breakdown */}
          <div className="py-3  border-slate-100">
            <h3 className="text-sm font-semibold text-slate-700 mb-3">Question Breakdown</h3>
            {isNonTechnical ? (
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-slate-50 rounded-xl p-3">
                  <div className="text-xs text-slate-500 mb-1">Objective</div>
                  <div className="text-lg font-bold text-slate-700">{diff.objectiveCount ?? diff.objective_count ?? 0}</div>
                </div>
                <div className="bg-slate-50 rounded-xl p-3">
                  <div className="text-xs text-slate-500 mb-1">Aptitude Numerical</div>
                  <div className="text-lg font-bold text-slate-700">{diff.aptitudeNumericalCount ?? diff.aptitude_numerical_count ?? 0}</div>
                </div>
                <div className="bg-slate-50 rounded-xl p-3">
                  <div className="text-xs text-slate-500 mb-1">Logical Reasoning</div>
                  <div className="text-lg font-bold text-slate-700">{diff.logicalReasoningCount ?? diff.logical_reasoning_count ?? 0}</div>
                </div>
                <div className="bg-slate-50 rounded-xl p-3">
                  <div className="text-xs text-slate-500 mb-1">Scenario Case</div>
                  <div className="text-lg font-bold text-slate-700">{diff.scenarioCaseCount ?? diff.scenario_case_count ?? 0}</div>
                </div>
                <div className="bg-slate-50 rounded-xl p-3 col-span-2">
                  <div className="text-xs text-slate-500 mb-1">Descriptive</div>
                  <div className="text-lg font-bold text-slate-700">{diff.descriptiveCount ?? diff.descriptive_count ?? 0}</div>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-slate-50 rounded-xl p-3">
                  <div className="text-xs text-slate-500 mb-1">MCQ</div>
                  <div className="text-lg font-bold text-slate-700">{diff.mcqCount ?? diff.mcq_count ?? 0}</div>
                </div>
                <div className="bg-slate-50 rounded-xl p-3">
                  <div className="text-xs text-slate-500 mb-1">Coding</div>
                  <div className="text-lg font-bold text-slate-700">{diff.codingCount ?? diff.coding_count ?? 0}</div>
                </div>
                <div className="bg-slate-50 rounded-xl p-3 col-span-2">
                  <div className="text-xs text-slate-500 mb-1">Scenario</div>
                  <div className="text-lg font-bold text-slate-700">{diff.scenarioCount ?? diff.scenario_count ?? 0}</div>
                </div>
              </div>
            )}
          </div>
           {/* Status */}
          <div className="flex items-center justify-between py-3 border-b border-slate-100">
            <span className="text-sm text-slate-500">Status</span>
            <Badge className={(diff?.isActive ?? diff?.is_active) ? "bg-green-100 text-green-600" : "bg-red-100 text-red-600"}>
              {(diff?.isActive ?? diff?.is_active) ? 'Active' : 'Inactive'}
            </Badge>
          </div>

          {/* Time Limit */}
          <div className="flex items-center justify-between py-3 border-b border-slate-100">
            <span className="text-sm text-slate-500">Time Limit</span>
            <span className="text-sm font-semibold text-slate-700">{diff.timeLimit ?? diff.time_limit} min</span>
          </div>

          {/* Total Questions */}
          <div className="flex items-center justify-between py-3 border-b border-slate-100">
            <span className="text-sm text-slate-500">Total Questions</span>
            <span className="text-sm font-semibold text-slate-700">{diff?.questions}</span>
          </div>

          {/* Settings */}
          <div className="py-3">
            <h3 className="text-sm font-semibold text-slate-700 mb-3">Settings</h3>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-500">Randomize Questions</span>
                <span className={`text-xs font-semibold ${(diff?.randomizeQuestions || diff?.randomize_questions) ? "text-green-600" : "text-slate-400"}`}>
                  {(diff?.randomizeQuestions || diff?.randomize_questions) ? "Enabled" : "Disabled"}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-500">Negative Marking</span>
                <span className={`text-xs font-semibold ${(diff?.negativeMarking || diff?.negative_marking) ? "text-rose-600" : "text-slate-400"}`}>
                  {(diff?.negativeMarking || diff?.negative_marking) ? "Enabled" : "Disabled"}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-500">Section-wise Timer</span>
                <span className={`text-xs font-semibold ${(diff?.sectionTimer || diff?.section_timer) ? "text-green-600" : "text-slate-400"}`}>
                  {(diff?.sectionTimer || diff?.section_timer) ? "Enabled" : "Disabled"}
                </span>
              </div>
              {!isNonTechnical && (
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-500">Coding Round</span>
                  <span className={`text-xs font-semibold ${(diff?.codingRound || diff?.coding_round) ? "text-green-600" : "text-slate-400"}`}>
                    {(diff?.codingRound || diff?.coding_round) ? "Enabled" : "Disabled"}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-4 sm:px-6 py-3 sm:py-4 border-t border-slate-100">
          <button
            onClick={onClose}
            className="w-full sm:w-auto px-6 py-2.5 rounded-xl text-sm text-slate-500 bg-slate-100 hover:bg-slate-200 font-medium transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

// ─── Main Component ───────────────────────────────────────────────────────────
const DiffRow = ({ diff, levelName, onEditDiff, onToggle, onViewDiff }) => {
  const m = DIFF_META[diff.label];
  const isNonTechnical = levelName === "Non-technical";
  console.log("dii", diff, m)
  return (
    <tr className="group hover:bg-slate-50/60 transition-colors duration-150 border-b border-slate-100 last:border-0">
      {/* Difficulty */}
      <td className="py-3 px-3 sm:px-4 align-middle">
        <div className="flex items-center gap-2.5">
          <div className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${m?.dot}`} />
          <Badge className={m.badge}>{diff.label}</Badge>
        </div>
      </td>

      {/* Status */}
      <td className="py-3 px-3 sm:px-4 align-middle text-sm font-semibold text-slate-700 tabular-nums">
        <Badge className={(diff?.isActive ?? diff?.is_active) ? "bg-green-100 text-green-600" : "bg-red-100 text-red-600"}>{(diff?.isActive ?? diff?.is_active) ? 'Active' : 'Inactive'}</Badge>
      </td>
      {/* Questions */}
      <td className="py-3 px-3 sm:px-4 align-middle text-sm font-semibold text-slate-700 tabular-nums whitespace-nowrap">
        {diff?.questions}
      </td>
      {/* Time Limit */}
      <td className="py-3 px-3 sm:px-4 align-middle text-sm font-semibold text-slate-700 tabular-nums whitespace-nowrap">
        {diff.timeLimit ?? diff.time_limit} min
      </td>

      {/* Rules & Flags */}
      <td className="py-3 px-3 sm:px-4 align-middle">
        <div className="flex flex-wrap gap-1.5">
          {(diff?.randomizeQuestions || diff?.randomize_questions) && <Badge className="bg-emerald-50 text-emerald-700 ring-1 ring-emerald-600/10">Randomize</Badge>}
          {(diff?.negativeMarking || diff?.negative_marking) && <Badge className="bg-rose-50 text-rose-700 ring-1 ring-rose-600/10">−ve Mark</Badge>}
          {(diff?.sectionTimer || diff?.section_timer) && <Badge className="bg-sky-50 text-sky-700 ring-1 ring-sky-600/10">Sec. Timer</Badge>}
          {!isNonTechnical && (diff?.codingRound || diff?.coding_round) && <Badge className="bg-green-50 text-green-700 ring-1 ring-green-600/10">Coding</Badge>}
          {!(diff?.randomizeQuestions || diff?.randomize_questions) && !(diff?.negativeMarking || diff?.negative_marking) && !(diff?.sectionTimer || diff?.section_timer) && (isNonTechnical || !(diff?.codingRound || diff?.coding_round)) && (
            <span className="text-xs text-slate-400 font-normal italic">Default settings</span>
          )}
        </div>
      </td>

      {/* Actions */}
      <td className="py-3 px-3 sm:px-4 align-middle text-right">
        <div className="flex items-center justify-end gap-2 opacity-100 transition-opacity duration-150">
          <button
            onClick={onViewDiff}
            className="px-3 py-1.5 text-xs cursor-pointer font-semibold rounded-xl bg-slate-50 text-slate-600 hover:bg-slate-100 transition-colors whitespace-nowrap"
          >
            View
          </button>
          <button
            onClick={onEditDiff}
            className="px-3 py-1.5 text-xs cursor-pointer font-semibold rounded-xl bg-green-50 text-green-600 hover:bg-green-100 transition-colors whitespace-nowrap"
          >
            Edit
          </button>
          <button
            onClick={onToggle}
            className={`px-3 py-1.5 text-xs cursor-pointer font-semibold rounded-xl ${(diff.isActive ?? diff.is_active) ? "bg-rose-50 text-rose-500 hover:bg-rose-100" : "bg-green-50 text-green-600 hover:bg-green-100"} transition-colors whitespace-nowrap`}
          >
            {(diff.isActive ?? diff.is_active) ? "Deactivate" : "Activate"}
          </button>
        </div>
      </td>
    </tr>
  );
};



export default function AssessmentManagement() {
  const [editLevelModal, setEditLevelModal] = useState(null);
  const [newLevelModal, setNewLevelModal] = useState(false);
  const [editDiffModal, setEditDiffModal] = useState(null);
  const [addDiffModal, setAddDiffModal] = useState(null);
  const [viewDiffModal, setViewDiffModal] = useState(null);
  const [confirmDel, setConfirmDel] = useState(null);

  const { data: apiData, error: fetchError, isLoading: isFetchingLevels, refetch } = useGetTestConfigQuery();

  const [addLevel, { isLoading: isAddingLevel }] = useAddTestConfigLevelMutation();
  const [editLevel, { isLoading: isEditingLevel }] = useEditTestConfigLevelMutation();
  const [deleteLevel, { isLoading: isDeletingLevel }] = useDeleteTestConfigLevelMutation();
  const [toggleLevelStatus, { isLoading: isTogglingLevel }] = useToggleLevelStatusMutation();
  const [togglingLevelId, setTogglingLevelId] = useState(null);

  const [addDiff, { isLoading: isAddingDiff }] = useAddDifficultyMutation();
  const [editDiff, { isLoading: isEditingDiff }] = useEditDifficultyMutation();
  // const [deleteDiff, { isLoading: isDeletingDiff }] = useDeleteDifficultyMutation();
  const [toggleDifficultyStatus, { isLoading: isTogglingDiff }] = useToggleDifficultyStatusMutation();

  const levels = apiData?.levels ?? [];

  useEffect(() => {
    if (fetchError) toast.error(fetchError?.data?.message || "Failed to load levels");
  }, [fetchError]);

  const handleSaveNewLevel = async (data) => {
    try {
      await addLevel({
        name: data.name,
        description: data.description,
        estimated_duration: data.estimated_duration,
      }).unwrap();
      toast.success("Assessment level created successfully.");
      setNewLevelModal(false);
      refetch();
    } catch (err) {
      toast.error(err?.data?.message || "Failed to create assessment level");
    }
  };

  const handleSaveEditLevel = async (data) => {
    try {
      await editLevel({ levelId: data._id, data }).unwrap();
      toast.success("Assessment level updated.");
      setEditLevelModal(null);
      refetch();
    } catch (err) {
      toast.error(err?.data?.message || "Failed to update assessment level");
    }
  };

  const handleToggleLevel = async (level) => {
    setTogglingLevelId(level._id);
    try {
      const isActive = level.isActive ?? level.is_active;
      await toggleLevelStatus({ levelId: level._id, is_active: !isActive }).unwrap();
      toast.success(`Assessment level ${isActive ? 'deactivated' : 'activated'} successfully.`);
      refetch();
    } catch (err) {
      toast.error(err?.data?.message || 'Failed to toggle assessment level status');
    } finally {
      setTogglingLevelId(null);
    }
  };

  const handleToggleDifficulty = async (levelId, diffId, isActive) => {
    try {
      await toggleDifficultyStatus({ levelId, diffId, is_active: !isActive }).unwrap();
      toast.success("Difficulty status updated.");
      refetch();
    } catch (err) {
      toast.error(err?.data?.message || "Failed to toggle difficulty status");
    }
  };

  const handleConfirmDeleteLevel = async () => {
    try {
      await deleteLevel({ levelId: confirmDel.levelId }).unwrap();
      toast.success("Assessment level deleted.");
      setConfirmDel(null);
      refetch();
    } catch (err) {
      console.log(err, 'error')
      toast.error(err?.data?.detail || "Failed to delete assessment level");
    }
  };

  // ─── Difficulty Handlers ─────────────────────────────────────────────────────

  const handleSaveNewDiff = async (data) => {
    try {
      const isNonTechnical = addDiffModal.name === "Non-technical";
      const total = isNonTechnical
        ? (data.objective_count ?? 0) + (data.aptitude_numerical_count ?? 0) + (data.logical_reasoning_count ?? 0) + (data.scenario_case_count ?? 0) + (data.descriptive_count ?? 0)
        : (data.mcq_count ?? 0) + (data.coding_count ?? 0) + (data.scenario_count ?? 0);

      await addDiff({
        levelId: addDiffModal._id,
        data: {
          label: data.label,
          questions: total,
          time_limit: data.time,
          randomize_questions: data.randomize,
          negative_marking: data.negativeMarking,
          section_timer: data.sectionTimer,
          ...(isNonTechnical ? {
            objective_count: data.objective_count,
            aptitude_numerical_count: data.aptitude_numerical_count,
            logical_reasoning_count: data.logical_reasoning_count,
            scenario_case_count: data.scenario_case_count,
            descriptive_count: data.descriptive_count,
          } : {
            mcq_count: data.mcq_count,
            coding_count: data.coding_count,
            scenario_count: data.scenario_count,
            coding_round: data.codingRound,
          }),
        },
      }).unwrap();
      toast.success("Difficulty added.");
      setAddDiffModal(null);
      refetch();
    } catch (err) {
      toast.error(err?.data?.message || "Failed to add difficulty");
    }
  };

  const handleSaveEditDiff = async (data) => {
    try {
      const isNonTechnical = editDiffModal.levelName === "Non-technical";
      const total = isNonTechnical
        ? (data.objective_count ?? 0) + (data.aptitude_numerical_count ?? 0) + (data.logical_reasoning_count ?? 0) + (data.scenario_case_count ?? 0) + (data.descriptive_count ?? 0)
        : (data.mcq_count ?? 0) + (data.coding_count ?? 0) + (data.scenario_count ?? 0);

      await editDiff({
        levelId: editDiffModal.levelId,
        diffId: data._id ?? data.id,
        data: {
          label: data.label,
          questions: total,
          time_limit: data.time,
          topics: data.topics,
          randomize_questions: data.randomize,
          negative_marking: data.negativeMarking,
          section_timer: data.sectionTimer,
          ...(isNonTechnical ? {
            objective_count: data.objective_count,
            aptitude_numerical_count: data.aptitude_numerical_count,
            logical_reasoning_count: data.logical_reasoning_count,
            scenario_case_count: data.scenario_case_count,
            descriptive_count: data.descriptive_count,
          } : {
            mcq_count: data.mcq_count,
            coding_count: data.coding_count,
            scenario_count: data.scenario_count,
            coding_round: data.codingRound,
          }),
        },
      }).unwrap();
      toast.success("Difficulty updated.");
      setEditDiffModal(null);
      refetch();
    } catch (err) {
      toast.error(err?.data?.message || "Failed to update difficulty");
    }
  };

  const handleConfirmDeleteDiff = async () => {
    try {
      await deleteDiff({
        levelId: confirmDel.levelId,
        diffId: confirmDel.diffId,
      }).unwrap();
      toast.success("Difficulty removed.");
      setConfirmDel(null);
      refetch();
    } catch (err) {
      toast.error(err?.data?.message || "Failed to delete difficulty");
    }
  };

  // ─── Confirm dispatch ────────────────────────────────────────────────────────

  const handleConfirm = () => {
    if (confirmDel?.type === "level") handleConfirmDeleteLevel();
    else if (confirmDel?.type === "diff") handleConfirmDeleteDiff();
  };

  const isConfirmLoading = isDeletingLevel;

  // ─── Render ──────────────────────────────────────────────────────────────────

  return (
    <div className="min-h-screen bg-[#f5f6fa] font-sans">

      {/* Page header */}
      <div className="bg-white border-b border-slate-100 sticky top-0 z-30">
        <div className="max-w-[98%] mx-auto px-3 sm:px-6 py-3 sm:py-4 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 justify-between">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center text-white font-bold text-base sm:text-lg shadow-md shadow-green-200 shrink-0">A</div>
            <div className="min-w-0">
              <h1 className="font-bold text-green-900 text-base sm:text-lg leading-tight truncate">Assessment Management</h1>
              <p className="text-xs text-gray-400 truncate">Configure levels, difficulties &amp; rules</p>
            </div>
          </div>

          <div className="flex items-center gap-3 flex-wrap">
            <div className="hidden sm:flex items-center gap-4 text-sm">
              <div className="text-center"><span className="font-bold text-slate-800">{levels.length}</span> <span className="text-slate-400 text-xs">Levels</span></div>
              <div className="w-px h-4 bg-slate-200" />
              <div className="text-center"><span className="font-bold text-slate-800">{levels.filter(l => l.isActive ?? l.is_active).length}</span> <span className="text-slate-400 text-xs">Active</span></div>
            </div>

            <button
              onClick={() => setNewLevelModal(true)}
              disabled={isAddingLevel}
              className={`flex items-center justify-center cursor-pointer gap-2 bg-green-600 hover:bg-green-700 active:scale-95 text-white text-sm font-semibold px-4 py-2.5 rounded-2xl shadow-md shadow-green-200 transition-all duration-200 w-full sm:w-auto ${isAddingLevel ? "opacity-50 cursor-not-allowed" : ""}`}
            >
              {isAddingLevel ? <span className="animate-spin text-base leading-none">⏳</span> : <span className="text-base leading-none">+</span>}
              Add Assessment
            </button>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="max-w-[99%] mx-auto px-3 sm:px-6 py-4 sm:py-8 space-y-3 sm:space-y-4">

        {/* Loading skeleton */}
        {isFetchingLevels && (
          <div className="py-20 text-center text-slate-400">
            <div className="text-4xl mb-3 animate-pulse">⏳</div>
            <div className="text-sm">Loading levels…</div>
          </div>
        )}

        {/* Empty state */}
        {!isFetchingLevels && levels.length === 0 && (
          <div className="py-16 sm:py-20 text-center px-3">
            <div className="text-4xl sm:text-5xl mb-4">📋</div>
            <div className="font-semibold text-slate-600 mb-2">No assessment levels yet</div>
            <div className="text-sm text-slate-400 mb-6">Create your first assessment level to start configuring assessments.</div>
            <button onClick={() => setNewLevelModal(true)} className="bg-green-600 text-white text-sm font-semibold px-6 py-3 rounded-2xl hover:bg-green-700 transition-colors shadow-md shadow-green-200">
              + Add First Assessment
            </button>
          </div>
        )}

        {/* Level cards */}
        {!isFetchingLevels && levels.map(level => (
          <LevelCard
            key={level._id}
            level={level}
            onEditLevel={() => setEditLevelModal(level)}
            onToggleLevel={() => handleToggleLevel(level)}
            isLoading={togglingLevelId === level._id}
            onToggleDiff={handleToggleDifficulty}
            onEditDiff={(diff) => setEditDiffModal({ levelId: level._id, levelNum: level.num, levelName: level.name, diff })}
            onViewDiff={(diff, levelName) => setViewDiffModal({ diff, levelName })}
            onAddDiff={() => {
              const existingLabels = level.difficulties?.map(d => d.label) || [];
              const available = ["Easy", "Medium", "Hard"].filter(x => !existingLabels.includes(x));
              if (available.length === 0) {
                toast("All 3 difficulty levels already added.", { icon: "⚠️" });
                return;
              }
              setAddDiffModal(level);
              setEditLevelModal(null);
            }}
          />
        ))}
      </div>

      {/* ── Modals ── */}

      {newLevelModal && (
        <LevelModal
          level={{ name: "", description: "", duration: "" }}
          onSave={handleSaveNewLevel}
          onClose={() => setNewLevelModal(false)}
          isNew
          isSaving={isAddingLevel}
        />
      )}

      {editLevelModal && (
        <LevelModal
          level={editLevelModal}
          onSave={handleSaveEditLevel}
          onClose={() => setEditLevelModal(null)}
          isNew={false}
          isSaving={isEditingLevel}
        />
      )}

      {addDiffModal && (
        <NewDiffModal
          levelNum={addDiffModal.num}
          levelName={addDiffModal.name}
          existing={addDiffModal.difficulties?.map(d => d.label) || []}
          onSave={handleSaveNewDiff}
          onClose={() => setAddDiffModal(null)}
          isSaving={isAddingDiff}
        />
      )}

      {editDiffModal && (
        <DiffModal
          diff={editDiffModal.diff}
          levelNum={editDiffModal.levelNum}
          levelName={editDiffModal.levelName}
          onSave={handleSaveEditDiff}
          onClose={() => setEditDiffModal(null)}
          isSaving={isEditingDiff}
        />
      )}

      {viewDiffModal && (
        <ViewDiffModal
          diff={viewDiffModal.diff}
          levelName={viewDiffModal.levelName}
          onClose={() => setViewDiffModal(null)}
        />
      )}

      {/* Confirm delete dialog */}
      <ConfirmDialog
        open={!!confirmDel}
        title={confirmDel?.type === "level" ? "Delete Assessment Level?" : "Delete Difficulty?"}
        body={
          confirmDel?.type === "level"
            ? "This will permanently remove the assessment level and all its difficulty configurations."
            : "This will permanently remove this difficulty configuration."
        }
        onConfirm={handleConfirm}
        onCancel={() => setConfirmDel(null)}
        loading={isConfirmLoading}
      />
    </div>
  );
}