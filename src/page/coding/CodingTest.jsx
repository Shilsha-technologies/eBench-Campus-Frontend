import React, { useState, useEffect, useCallback, useMemo } from "react";
import {
    useStartTestQuery,
    useSubmitScenarioAnswerMutation,
    useSubmitMcqAnswersMutation,
    useSubmitCodingMutation,
    useSubmitTestMutation,
    useRunCodingMutation,
    useLazyRunCodingStatusQuery,
    useReportViolationMutation,
} from "../../redux/services/userApi";
import { useNavigate } from "react-router-dom";
import PageLoader from "../../libs/PageLoader";
import Loader from "../../libs/Loader";

// ─── Helpers ──────────────────────────────────────────────────────────────────

const pad = (n) => String(n).padStart(2, "0");
const fmt = (s) => `${pad(Math.floor(s / 60))}:${pad(s % 60)}`;
const STORAGE_KEY = "ebench_exam_v2";

// ─── Default boilerplate per language ─────────────────────────────────────────

const DEFAULT_TEMPLATES = {
    python: `def solve():
    # Read input from stdin
    # Write your solution here
    pass

if __name__ == "__main__":
    solve()
`,
    javascript: `function solve(input) {
  // Write your solution here

}

const input = require('fs').readFileSync('/dev/stdin', 'utf8');
`,
    java: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Write your solution here

    }
}
`,
    cpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    // Write your solution here

    return 0;
}
`,
};

function resolveTemplate(q, lang) {
    if (q?.templateCode && typeof q.templateCode === "object") {
        return q.templateCode[lang] ?? DEFAULT_TEMPLATES[lang];
    }
    if (q?.templateCode && typeof q.templateCode === "string" && lang === "python") {
        return q.templateCode;
    }
    return DEFAULT_TEMPLATES[lang];
}

export function buildSectionsFromApiResponse(apiData = {}, durations = {}) {
    const flow = apiData?.candidate?.flow || "technical";
    const isNonTechnical = flow === "non_technical";

    if (isNonTechnical) {
        return buildNonTechnicalSections(apiData, durations);
    }

    // Technical flow (existing logic)
    const {
        mcq_questions = [],
        scenario_questions = [],
        coding_questions = [],
    } = apiData;

    const sections = [];

    if (mcq_questions.length > 0) {
        sections.push({
            id: "mcq",
            name: "MCQ",
            type: "mcq",
            color: "#3b82f6",
            minutes: durations.mcq ?? 20,
            questions: mcq_questions.map((q) => ({
                id: q.id,
                text: q.question,
                options: [
                    { label: "A", text: q.option_a },
                    { label: "B", text: q.option_b },
                    { label: "C", text: q.option_c },
                    { label: "D", text: q.option_d },
                ],
            })),
        });
    }

    if (scenario_questions.length > 0) {
        sections.push({
            id: "scenario",
            name: "Scenario",
            type: "scenario",
            color: "#8b5cf6",
            minutes: durations.scenario ?? 20,
            questions: scenario_questions.map((q) => ({
                id: q.id,
                text: q.question,
                options: [
                    { label: "A", text: q.option_a },
                    { label: "B", text: q.option_b },
                    { label: "C", text: q.option_c },
                    { label: "D", text: q.option_d },
                ],
            })),
        });
    }

    if (coding_questions.length > 0) {
        sections.push({
            id: "coding",
            name: "Coding",
            type: "code",
            color: "#f59e0b",
            minutes: durations.coding ?? 30,
            questions: coding_questions.map((q) => ({
                id: q.id,
                title: q.title,
                description: q.description,
                templateCode: q.template_code,
                testCases: q.test_cases ?? [],
            })),
        });
    }

    return sections;
}

function buildNonTechnicalSections(apiData = {}, durations = {}) {
    const {
        objective_questions = [],
        aptitude_numerical_questions = [],
        logical_reasoning_questions = [],
        scenario_case_questions = [],
        descriptive_questions = [],
    } = apiData;

    const sections = [];
    const timeAllocation = apiData?.time_allocation || {};

    if (objective_questions.length > 0) {
        sections.push({
            id: "objective",
            name: "Objective",
            type: "objective",
            color: "#3b82f6",
            minutes: durations.objective ?? timeAllocation.objective_minutes ?? timeAllocation.total_minutes ?? 20,
            questions: objective_questions.map((q) => ({
                id: q.id,
                questionType: q.question_type,
                topic: q.topic,
                text: q.question,
                context: q.context,
                options: q.options
                    ? (Array.isArray(q.options)
                        ? q.options.map((opt, i) => ({ label: String.fromCharCode(65 + i), text: opt }))
                        : Object.entries(q.options).map(([key, text]) => ({ label: key, text })))
                    : [],
                isRanking: q.question_type === "ranking",
            })),
        });
    }

    if (aptitude_numerical_questions.length > 0) {
        sections.push({
            id: "aptitude",
            name: "Aptitude",
            type: "aptitude",
            color: "#10b981",
            minutes: durations.aptitude ?? timeAllocation.aptitude_numerical_minutes ?? timeAllocation.total_minutes ?? 20,
            questions: aptitude_numerical_questions.map((q) => ({
                id: q.id,
                questionType: q.question_type,
                topic: q.topic,
                text: q.question,
                context: q.context,
                options: q.options ? Object.entries(q.options).map(([key, text]) => ({ label: key, text })) : [],
            })),
        });
    }

    if (logical_reasoning_questions.length > 0) {
        sections.push({
            id: "logical",
            name: "Logical Reasoning",
            type: "logical",
            color: "#8b5cf6",
            minutes: durations.logical ?? timeAllocation.logical_reasoning_minutes ?? timeAllocation.total_minutes ?? 20,
            questions: logical_reasoning_questions.map((q) => ({
                id: q.id,
                questionType: q.question_type,
                topic: q.topic,
                text: q.question,
                context: q.context,
                options: q.options ? Object.entries(q.options).map(([key, text]) => ({ label: key, text })) : [],
            })),
        });
    }

    if (scenario_case_questions.length > 0) {
        sections.push({
            id: "scenario_case",
            name: "Business Case",
            type: "scenario_case",
            color: "#f59e0b",
            minutes: durations.scenario_case ?? timeAllocation.scenario_case_minutes ?? timeAllocation.total_minutes ?? 20,
            questions: scenario_case_questions.map((q) => ({
                id: q.id,
                questionType: q.question_type,
                topic: q.topic,
                text: q.question,
                context: q.context,
            })),
        });
    }

    if (descriptive_questions.length > 0) {
        sections.push({
            id: "descriptive",
            name: "Descriptive",
            type: "descriptive",
            color: "#ec4899",
            minutes: durations.descriptive ?? timeAllocation.descriptive_minutes ?? timeAllocation.total_minutes ?? 20,
            questions: descriptive_questions.map((q) => ({
                id: q.id,
                questionType: q.question_type,
                topic: q.topic,
                text: q.question,
                context: q.context,
            })),
        });
    }

    return sections;
}

// ─── Build initial exam state ─────────────────────────────────────────────────

function buildInitialState(sections, isNonTechnical = false) {
    const saved = (() => {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            return raw ? JSON.parse(raw) : null;
        } catch (_) { return null; }
    })();

    if (saved && saved.sectionTime?.length === sections.length) return saved;

    return {
        currentSection: 0,
        currentQ: 0,
        answers: Object.fromEntries(sections.map((s) => [s.id, {}])),
        code: {},
        sectionStatus: sections.map((_, i) => (i === 0 ? "active" : "locked")),
        sectionTime: sections.map((s) => s.minutes * 60),
        overallTime: sections.reduce((a, s) => a + s.minutes, 0) * 60,
        violations: 0,
        darkMode: true,
    };
}

// ─── ExamPortal ───────────────────────────────────────────────────────────────

export default function ExamPortal({
    candidate = { name: "Candidate", rollNo: "—", examTitle: "Campus Assessment" },
    durations = {},
    onSubmit,
}) {
    const { data: apiResponse, isLoading, error } = useStartTestQuery();
    const effectiveData = apiResponse;
    const flow = effectiveData?.candidate?.flow || "technical";
    const isNonTechnical = flow === "non_technical";
    const apiDurations = isNonTechnical
        ? { total: effectiveData?.time_allocation?.total_minutes }
        : {
            mcq: effectiveData?.time_allocation?.mcq_minutes,
            scenario: effectiveData?.time_allocation?.scenario_minutes,
            coding: effectiveData?.time_allocation?.coding_minutes,
        };
    const mergedDurations = { ...apiDurations, ...durations };
    const sections = useMemo(
        () => buildSectionsFromApiResponse(effectiveData, mergedDurations),
        [effectiveData, mergedDurations]
    );

    const [state, setState] = useState(null);
    const [modal, setModal] = useState(null);
    const [toast, setToast] = useState(null);
    const [lastSaved, setLastSaved] = useState(null);
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [submitMcq] = useSubmitMcqAnswersMutation();
    const [submitScenario] = useSubmitScenarioAnswerMutation();
    const [submitCoding] = useSubmitCodingMutation();
    const [finalSubmit] = useSubmitTestMutation();
    const [reportViolation] = useReportViolationMutation();
    const navigate = useNavigate();
    const [isSubmitting, setIsSubmitting] = useState(false);

    const persist = useCallback((s) => {
        try { localStorage.setItem(STORAGE_KEY, JSON.stringify(s)); } catch (_) { }
        setLastSaved(new Date());
    }, []);

    useEffect(() => {
        if (!sections) return;
        if (state && state.sectionTime?.length === sections.length) return;
        setState(buildInitialState(sections, isNonTechnical));
    }, [sections, isNonTechnical]);

    const {
        currentSection = 0,
        currentQ = 0,
        answers = {},
        code = {},
        sectionStatus = [],
        sectionTime = [],
        overallTime = 0,
        violations = 0,
        darkMode = true,
    } = state || {};

    const sec = sections?.[currentSection];

    // ── Section timer ────────────────────────────────────────────────────────
    useEffect(() => {
        if (!state) return;
        if (state.sectionStatus[state.currentSection] !== "active") return;

        const interval = setInterval(() => {
            setState((prev) => {
                if (!prev) return prev;
                const curSecTime = prev.sectionTime[prev.currentSection];

                if (curSecTime <= 1) {
                    const newSectionTime = [...prev.sectionTime];
                    newSectionTime[prev.currentSection] = 0;
                    const newStatus = [...prev.sectionStatus];
                    newStatus[prev.currentSection] = "done";
                    const nextIdx = prev.currentSection + 1;
                    const newOverall = Math.max(prev.overallTime - 1, 0);

                    if (nextIdx >= sections.length) {
                        setModal("submitted");
                        return {
                            ...prev,
                            sectionTime: newSectionTime,
                            sectionStatus: newStatus,
                            overallTime: newOverall,
                        };
                    }

                    newStatus[nextIdx] = "active";
                    showToast(`Time up — moved to ${sections[nextIdx].name}`, "warn");

                    return {
                        ...prev,
                        sectionTime: newSectionTime,
                        sectionStatus: newStatus,
                        currentSection: nextIdx,
                        currentQ: 0,
                        overallTime: newOverall,
                    };
                }

                const newSectionTime = [...prev.sectionTime];
                newSectionTime[prev.currentSection] = curSecTime - 1;

                return {
                    ...prev,
                    sectionTime: newSectionTime,
                    overallTime: Math.max(prev.overallTime - 1, 0),
                };
            });
        }, 1000);

        return () => clearInterval(interval);
    }, [state?.currentSection, state?.sectionStatus[state?.currentSection], sections]);

    // ── Actions ──────────────────────────────────────────────────────────────

    const selectOption = useCallback(({ opt, q }) => {
        setState((prev) => ({
            ...prev,
            answers: { ...prev.answers, [sec.id]: { ...prev.answers[sec.id], [q?.id]: opt?.label } },
        }));
    }, [sec?.id]);

    const handleCodeChange = (field, val) => {
        setState((prev) => {
            const qIdx = prev.currentQ;
            const codingSection = sections.find((s) => s.id === "coding");
            const qId = codingSection?.questions[qIdx]?.id;
            const existing = prev.code[qIdx] || { language: "python", sources: {}, results: null, running: false };
            const updated = {
                ...existing,
                question_id: existing.question_id || qId,
            };

            if (field === "language") {
                return { ...prev, code: { ...prev.code, [qIdx]: { ...updated, language: val } } };
            }
            if (field === "source") {
                return {
                    ...prev,
                    code: {
                        ...prev.code,
                        [qIdx]: { ...updated, sources: { ...updated.sources, [updated.language]: val } },
                    },
                };
            }
            if (field === "results") {
                return { ...prev, code: { ...prev.code, [qIdx]: { ...updated, results: val, running: false } } };
            }
            if (field === "running") {
                return { ...prev, code: { ...prev.code, [qIdx]: { ...updated, running: val } } };
            }
            return prev;
        });
    };

    const goToQ = (idx) => {
        setState((prev) => ({ ...prev, currentQ: idx }));
        setSidebarOpen(false);
    };
    const prevQ = () => currentQ > 0 && goToQ(currentQ - 1);
    const nextQ = () => currentQ < sec.questions.length - 1 && goToQ(currentQ + 1);

    const clickSection = (si) => {
        const st = sectionStatus[si];
        if (st === "locked") showToast("Complete the current section first.", "warn");
        if (st === "done") showToast("Completed sections cannot be revisited.", "danger");
    };

    const showToast = (msg, type) => {
        setToast({ msg, type });
        setTimeout(() => setToast(null), 2500);
    };

    const totalAnswered = () => {
        let t = 0;
        sections?.forEach((s) => {
            if (s.type === "code") {
                t += Object.keys(state?.code || {}).length;
            } else {
                t += Object.keys(state?.answers[s.id] || {}).length;
            }
        });
        return t;
    };

    const totalQ = sections.reduce((a, s) => a + s.questions.length, 0);

    const st = state?.sectionTime[state?.currentSection];
    const timerCls = st < 120 ? "crit" : st < 300 ? "warn" : "";
    const otCls = state?.overallTime < 300 ? "crit" : state?.overallTime < 600 ? "warn" : "";

    // ── Theme ────────────────────────────────────────────────────────────────
    const T = useMemo(() => (
        state?.darkMode
            ? { appBg: "#0a0f1e", navBg: "#0f1523", sidebarBg: "#141c2e", cardBg: "#1a2238", border: "#2a3555", text1: "#e8eaf0", text2: "#8b95b0", text3: "#4a5568", codeBg: "#0d1526", accentDim: "#1e3a6e" }
            : { appBg: "#f0f4f8", navBg: "#ffffff", sidebarBg: "#f5f7fa", cardBg: "#ffffff", border: "#dde2ee", text1: "#1a202c", text2: "#4a5568", text3: "#718096", codeBg: "#1e293b", accentDim: "#dbeafe" }
    ), [state?.darkMode]);

    const accent = "#3b82f6";

    const btn = (v) => {
        const base = { padding: "7px 16px", borderRadius: 8, fontSize: 12, fontWeight: 500, cursor: "pointer", border: "none" };
        return {
            primary: { ...base, background: accent, color: "#fff" },
            outline: { ...base, background: "transparent", border: `1px solid ${T.border}`, color: T.text2 },
            success: { ...base, background: "#052010", border: "1px solid #0a4020", color: "#22c55e" },
            danger: { ...base, background: "#300", border: "1px solid #600", color: "#fc8181" },
            warn: { ...base, background: "#3a2000", border: "1px solid #7a4500", color: "#f59e0b" },
        }[v] || base;
    };

    const handleNext = () => {
        if (currentQ < sec.questions.length - 1) {
            goToQ(currentQ + 1);
        } else {
            setModal("nextSection");
        }
    };

    // Violation tracking
    useEffect(() => {
        const onHide = () => {
            if (document.hidden) {
                setState((prev) => {
                    const next = { ...prev, violations: prev.violations + 1 };
                    persist(next);
                    return next;
                });
                showToast("⚠ Tab switch detected — violation recorded!", "danger");
            }
        };
        document.addEventListener("visibilitychange", onHide);
        return () => document.removeEventListener("visibilitychange", onHide);
    }, [showToast, persist]);

    useEffect(() => {
        persist(state);
        if (state == null) return;
        if (state.violations >= 3) {
            const handleViolation = async () => {
                await reportViolation({ violation_type: "tab_switch" });
                navigate("/cheating");
            };
            handleViolation();
        }
    }, [state]);

    const advanceSection = useCallback(() => {
        setState((prev) => {
            const next = { ...prev, sectionStatus: [...prev.sectionStatus] };
            next.sectionStatus[prev.currentSection] = "done";
            const nextIdx = prev.currentSection + 1;
            if (nextIdx >= sections.length) {
                setModal("submitted");
                return next;
            }
            next.sectionStatus[nextIdx] = "active";
            next.currentSection = nextIdx;
            next.currentQ = 0;
            persist(next);
            return next;
        });
        setModal(null);
        setSidebarOpen(false);
    }, [sections, persist]);

    if (isLoading) return <PageLoader />;

    if (!effectiveData) {
        return (
            <div className="flex flex-col items-center justify-center h-screen" style={{ background: T.appBg, color: T.text1 }}>
                <h2 className="mb-2 text-lg font-medium">⚠️ Unable to Load Exam Data</h2>
                <p className="text-sm">Please check your network connection or contact support.</p>
            </div>
        );
    }

    // ── Render ───────────────────────────────────────────────────────────────
    return (
        <div
            className="flex flex-col h-screen h-[100dvh] text-sm overflow-hidden relative box-border"
            style={{ background: T.appBg, color: T.text1, fontFamily: "system-ui,sans-serif" }}
        >
            {/* Topbar */}
            <div
                className="px-2.5 sm:px-4 h-12 sm:h-[52px] flex items-center justify-between shrink-0 gap-2"
                style={{ background: T.navBg, borderBottom: `1px solid ${T.border}` }}
            >
                {/* Left */}
                <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                    <button
                        onClick={() => setSidebarOpen((p) => !p)}
                        className="lg:hidden w-8 h-8 flex items-center justify-center rounded-md border text-base shrink-0"
                        style={{ borderColor: T.border, color: T.text1 }}
                        aria-label="Toggle sections"
                    >
                        ☰
                    </button>

                    <div className="text-[13px] sm:text-[15px] font-medium whitespace-nowrap">
                        e<span style={{ color: accent }}>Bench</span>
                        <span className="hidden sm:inline font-normal" style={{ color: T.text2 }}> Campus</span>
                    </div>

                    <div className="hidden sm:block w-px h-5" style={{ background: T.border }} />
                    <div
                        className="hidden sm:block text-xs whitespace-nowrap overflow-hidden text-ellipsis"
                        style={{ color: T.text2 }}
                    >
                        {candidate.name} &nbsp;|&nbsp; {candidate.rollNo} &nbsp;|&nbsp; {candidate.examTitle}
                    </div>
                </div>

                {/* Right */}
                <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
                    <div
                        className="rounded-md px-1.5 sm:px-2.5 py-1 text-[10px] sm:text-[11px] whitespace-nowrap"
                        style={{ background: "#2a1515", border: "1px solid #5a2020", color: "#fc8181" }}
                    >
                        <span className="hidden sm:inline">Violations: </span>
                        {state?.violations}
                    </div>

                    <div className="hidden md:block">
                        <TimerPill label="Section" value={fmt(st)} cls={timerCls} T={T} />
                    </div>
                    <div className="hidden lg:block">
                        <TimerPill label="Overall" value={fmt(state?.overallTime)} cls={otCls} T={T} dim />
                    </div>
                    <div className="md:hidden">
                        <TimerPill label="" value={fmt(st)} cls={timerCls} T={T} />
                    </div>

                    <button
                        className="px-2 sm:px-4 py-1.5 rounded-lg text-xs font-medium border"
                        style={{ borderColor: T.border, color: T.text2, background: "transparent" }}
                        onClick={() => setState((p) => ({ ...p, darkMode: !p.darkMode }))}
                    >
                        {state?.darkMode ? "☀" : "🌙"}
                    </button>
                </div>
            </div>

            {/* Body */}
            <div className="flex flex-1 overflow-hidden relative">

                {/* Backdrop for mobile/tablet drawer */}
                {sidebarOpen && (
                    <div
                        onClick={() => setSidebarOpen(false)}
                        className="lg:hidden fixed inset-0 bg-black/60 z-50"
                    />
                )}

                {/* Sidebar */}
                <div
                    className={[
                        "w-[220px] flex flex-col shrink-0",
                        "max-lg:fixed max-lg:top-0 max-lg:left-0 max-lg:bottom-0 max-lg:z-[60]",
                        "max-lg:transition-transform max-lg:duration-200",
                        sidebarOpen ? "max-lg:translate-x-0 max-lg:shadow-2xl" : "max-lg:-translate-x-full",
                    ].join(" ")}
                    style={{ background: T.sidebarBg, borderRight: `1px solid ${T.border}` }}
                >
                    <div
                        className="px-3 py-2.5 text-[10px] uppercase tracking-wide"
                        style={{ borderBottom: `1px solid ${T.border}`, color: T.text2 }}
                    >
                        Sections
                    </div>

                    <div className="flex-1 overflow-y-auto p-2">
                        {sections.map((s, si) => {
                            const isActive = si === state?.currentSection;
                            const isDone = state?.sectionStatus[si] === "done";
                            const isLocked = state?.sectionStatus[si] === "locked";
                            return (
                                <div key={s.id} className="rounded-lg mb-1 overflow-hidden">
                                    <div
                                        onClick={() => clickSection(si)}
                                        className="px-2.5 py-2 flex items-center gap-2 text-xs"
                                        style={{
                                            cursor: isLocked ? "default" : "pointer",
                                            background: isActive ? T.accentDim : isDone ? (state?.darkMode ? "#0a2010" : "#f0fdf4") : "transparent",
                                            opacity: isLocked ? 0.5 : 1,
                                        }}
                                    >
                                        <div className="w-2 h-2 rounded-full shrink-0" style={{ background: s.color }} />
                                        <div className="flex-1 font-medium">{s.name}</div>
                                        <span
                                            className="text-[10px] px-1.5 py-0.5 rounded"
                                            style={{
                                                background: isActive ? accent : isDone ? (state?.darkMode ? "#0a3020" : "#dcfce7") : T.border,
                                                color: isActive ? "#fff" : isDone ? "#22c55e" : T.text3,
                                            }}
                                        >
                                            {isActive ? "Active" : isDone ? "Done" : isLocked ? "🔒" : "🔒"}
                                        </span>
                                    </div>

                                    {isActive && (
                                        <div className="px-2.5 pb-2 pt-1 grid grid-cols-6 gap-1">
                                            {s.questions.map((pi, qi) => {
                                                const isAns = s.type !== "code" && s.type !== "scenario_case" && s.type !== "descriptive"
                                                    ? state?.answers[s.id]?.[pi?.id] !== undefined
                                                    : (s.type === "code"
                                                        ? state?.code[qi] !== undefined
                                                        : state?.answers[s.id]?.[pi?.id] !== undefined);
                                                const isCur = qi === state?.currentQ;
                                                return (
                                                    <div
                                                        key={qi}
                                                        onClick={() => goToQ(qi)}
                                                        className="w-5 h-5 rounded text-[9px] cursor-pointer flex items-center justify-center"
                                                        style={{
                                                            border: `1px solid ${isCur ? "#f59e0b" : isAns ? accent : T.border}`,
                                                            background: isAns ? accent : T.cardBg,
                                                            color: isAns ? "#fff" : isCur ? "#f59e0b" : T.text2,
                                                        }}
                                                    >
                                                        {qi + 1}
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>

                    <div className="px-3 py-2.5" style={{ borderTop: `1px solid ${T.border}` }}>
                        <div className="flex justify-between text-[11px] mb-1.5" style={{ color: T.text2 }}>
                            <span>Overall Progress</span>
                            <span>{Math.round((totalAnswered() / totalQ) * 100)}%</span>
                        </div>
                        <div className="rounded h-1.5" style={{ background: T.border }}>
                            <div
                                className="rounded h-1.5 transition-[width] duration-300"
                                style={{ width: `${Math.round((totalAnswered() / totalQ) * 100)}%`, background: accent }}
                            />
                        </div>
                        <div className="flex justify-between text-[11px] mt-1.5" style={{ color: T.text2 }}>
                            <span>{totalAnswered()} answered</span>
                            <span>{totalQ} total</span>
                        </div>
                    </div>
                </div>

                {/* Main */}
                <div className="flex-1 flex flex-col overflow-hidden min-w-0">
                    {state?.sectionStatus[state?.currentSection] === "done" ? (
                        <CompletedSection sec={sec} T={T} />
                    ) : (
                        <>
                            {/* Section banner */}
                            <div
                                className="px-3 sm:px-5 py-1.5 sm:py-2 flex items-center justify-between shrink-0"
                                style={{ background: T.navBg, borderBottom: `1px solid ${T.border}` }}
                            >
                                <div className="flex items-center gap-2.5 min-w-0">
                                    <div className="w-1 h-6 sm:h-7 rounded-sm shrink-0" style={{ background: sec?.color }} />
                                    <div className="min-w-0">
                                        <div className="text-[13px] sm:text-sm font-medium truncate">{sec?.name}</div>
                                        <div className="text-[11px]" style={{ color: T.text2 }}>
                                            Q{state?.currentQ + 1} of {sec?.questions?.length}
                                        </div>
                                    </div>
                                </div>
                                <span
                                    className="font-mono text-[15px] sm:text-lg font-medium shrink-0"
                                    style={{
                                        color: timerCls === "crit" ? "#ef4444" : timerCls === "warn" ? "#f59e0b" : T.text1,
                                        animation: timerCls === "crit" ? "pulse 1s infinite" : "none",
                                    }}
                                >
                                    {fmt(st)}
                                </span>
                            </div>

                            {/* Question area */}
                            <div className="flex-1 overflow-y-auto p-3 sm:px-5 sm:py-4">
                                {sec?.type === "mcq" && (
                                    <MCQQuestion sec={sec} currentQ={currentQ} answers={answers} onSelect={selectOption} T={T} accent={accent} />
                                )}
                                {sec?.type === "scenario" && (
                                    <ScenarioQuestion
                                        sec={sec}
                                        currentQ={currentQ}
                                        answers={answers}
                                        onAnswer={(q, text) => {
                                            setState((prev) => ({
                                                ...prev,
                                                answers: {
                                                    ...prev.answers,
                                                    [sec.id]: { ...(prev.answers[sec.id] || {}), [q.id]: text },
                                                },
                                            }));
                                        }}
                                        T={T}
                                        accent={accent}
                                    />
                                )}
                                {sec?.type === "code" && (
                                    <CodeQuestion sec={sec} currentQ={currentQ} code={code} onChange={handleCodeChange} T={T} lastSaved={lastSaved} />
                                )}
                                {sec?.type === "objective" && (
                                    <ObjectiveQuestion sec={sec} currentQ={currentQ} answers={answers} onSelect={selectOption} T={T} accent={accent} />
                                )}
                                {sec?.type === "aptitude" && (
                                    <AptitudeQuestion sec={sec} currentQ={currentQ} answers={answers} onSelect={selectOption} T={T} accent={accent} />
                                )}
                                {sec?.type === "logical" && (
                                    <LogicalQuestion sec={sec} currentQ={currentQ} answers={answers} onSelect={selectOption} T={T} accent={accent} />
                                )}
                                {sec?.type === "scenario_case" && (
                                    <ScenarioCaseQuestion
                                        sec={sec}
                                        currentQ={currentQ}
                                        answers={answers}
                                        onAnswer={(q, text) => {
                                            setState((prev) => ({
                                                ...prev,
                                                answers: {
                                                    ...prev.answers,
                                                    [sec.id]: { ...(prev.answers[sec.id] || {}), [q.id]: text },
                                                },
                                            }));
                                        }}
                                        T={T}
                                        accent={accent}
                                    />
                                )}
                                {sec?.type === "descriptive" && (
                                    <DescriptiveQuestion
                                        sec={sec}
                                        currentQ={currentQ}
                                        answers={answers}
                                        onAnswer={(q, text) => {
                                            setState((prev) => ({
                                                ...prev,
                                                answers: {
                                                    ...prev.answers,
                                                    [sec.id]: { ...(prev.answers[sec.id] || {}), [q.id]: text },
                                                },
                                            }));
                                        }}
                                        T={T}
                                        accent={accent}
                                    />
                                )}
                            </div>

                            {/* Footer */}
                            <div
                                className="flex flex-wrap gap-1.5 sm:gap-2.5 px-3 sm:px-5 py-2 sm:py-2.5 shrink-0"
                                style={{ borderTop: `1px solid ${T.border}`, background: T.navBg }}
                            >
                                <button style={btn("outline")} onClick={prevQ}>← Prev</button>
                                <button className="hidden sm:inline-flex" style={btn("warn")} onClick={() => showToast("Marked for review", "warn")}>
                                    🔖 Mark
                                </button>
                                <div className="flex-1" />
                                <button style={btn("outline")} onClick={nextQ}>Next →</button>
                                <button
                                    style={btn(currentSection === sections.length - 1 ? "danger" : "success")}
                                    onClick={() => setModal(currentSection === sections.length - 1 ? "submit" : "nextSection")}
                                >
                                    {currentSection === sections.length - 1 ? "Submit" : "Next Section →"}
                                </button>
                            </div>
                        </>
                    )}
                </div>
            </div>

            {/* Toast */}
            {toast && <Toast msg={toast.msg} type={toast.type} />}

            {/* Modals */}
            {modal === "nextSection" && (
                <Modal
                    icon="⏩"
                    title={`Move to ${sections[currentSection + 1]?.name}?`}
                    body="All answers are saved. You cannot return to this section."
                    confirm="Next Section →"
                    confirmStyle={btn("primary")}
                    onConfirm={advanceSection}
                    onCancel={() => setModal(null)}
                />
            )}
            {modal === "submit" && (
                <Modal
                    icon="📋"
                    title="Submit Test?"
                    body={`You've answered ${totalAnswered()} of ${totalQ} questions. This cannot be undone.`}
                    confirm="Submit Test"
                    confirmStyle={btn("danger")}
                    onCancel={() => setModal(null)}
                    loading={isSubmitting}
                    onConfirm={async () => {
                        if (isSubmitting) return;
                        setIsSubmitting(true);
                        persist(state);
                        try {
                            if (isNonTechnical) {
                                // Non-technical flow: single submit API with all answers
                                const nonTechAnswers = {};
                                // Collect all answers from all sections
                                sections.forEach((section) => {
                                    const sectionAnswers = answers[section.id] || {};
                                    Object.entries(sectionAnswers).forEach(([qid, value]) => {
                                        nonTechAnswers[qid] = value;
                                    });
                                });
                                await finalSubmit({ answers: nonTechAnswers }).unwrap();
                            } else {
                                // Technical flow: multiple API calls
                                const mcqPayload = {
                                    answers: Object.entries(answers.mcq || {}).map(([qid, selected]) => ({
                                        question_id: qid,
                                        selected_option: selected,
                                    })),
                                };
                                const scenarioPayload = {
                                    answers: Object.entries(answers.scenario || {}).map(([qid, text]) => ({
                                        question_id: qid,
                                        candidate_answer: text,
                                    })),
                                };
                                const codingPayload = {
                                    submissions: Object.entries(code).map(([idx, val]) => ({
                                        question_id: val.question_id || sections.find((s) => s.id === "coding")?.questions[idx]?.id,
                                        language: val.language,
                                        submitted_code: val.sources?.[val.language] || "",
                                    })),
                                };
                                await Promise.all([
                                    submitMcq(mcqPayload).unwrap(),
                                    submitScenario(scenarioPayload).unwrap(),
                                    submitCoding(codingPayload).unwrap(),
                                ]);
                                await finalSubmit().unwrap();
                            }
                            showToast("✅ Test submitted successfully", "success");
                            setModal("submitted");
                            setTimeout(() => {
                                localStorage.clear();
                                window.location.href = `${import.meta.env.BASE_URL}test-success`;
                            }, 1500);
                        } catch (err) {
                            const message = err?.data?.detail || "Failed to submit test. Please try again";
                            showToast(message, "danger");
                        } finally {
                            setIsSubmitting(false);
                        }
                    }}
                />
            )}
            {modal === "submitted" && (
                <Modal
                    icon="🎉"
                    title="Test Submitted!"
                    body={`All responses saved. ${totalAnswered()}/${totalQ} questions answered.`}
                    confirm={null}
                    onCancel={null}
                    onConfirm={null}
                />
            )}

            <style>{`
                * { box-sizing: border-box; }
                @keyframes pulse { 0%,100% { opacity: 1 } 50% { opacity: .4 } }
                @keyframes slideIn { from { opacity: 0; transform: translateY(-8px) } to { opacity: 1; transform: translateY(0) } }
            `}</style>
        </div>
    );
}

// ─── Sub-components ───────────────────────────────────────────────────────────

const TimerPill = React.memo(function TimerPill({ label, value, cls, T, dim }) {
    const color = cls === "crit" ? "#ef4444" : cls === "warn" ? "#f59e0b" : T.text1;
    return (
        <div
            className="rounded-lg px-3 py-1.5 flex items-center gap-2"
            style={{ background: T.cardBg, border: `1px solid ${dim ? "#1e3a6e" : T.border}` }}
        >
            {label && (
                <span className="text-[10px] uppercase tracking-wide" style={{ color: T.text2 }}>
                    {label}
                </span>
            )}
            <span
                className="font-mono text-sm font-medium"
                style={{ color, animation: cls === "crit" ? "pulse 1s infinite" : "none" }}
            >
                {value}
            </span>
        </div>
    );
});

const MCQQuestion = React.memo(function MCQQuestion({ sec, currentQ, answers, onSelect, T, accent }) {
    const q = sec.questions[currentQ];
    if (!q) return null;
    const selected = answers[sec.id]?.[q.id];
    const badgeColor = sec.type === "scenario"
        ? { bg: "#2d1b69", color: "#a78bfa" }
        : { bg: "#1e3a6e", color: accent };

    return (
        <>
            <div className="flex justify-between mb-3">
                <div className="text-xs" style={{ color: T.text2 }}>
                    Question <span style={{ color: accent, fontWeight: 500 }}>{currentQ + 1}</span> / {sec.questions.length}
                </div>
                <div
                    className="text-[10px] px-2 py-0.5 rounded-full"
                    style={{ background: badgeColor.bg, color: badgeColor.color }}
                >
                    {sec.type === "scenario" ? "Scenario" : "MCQ"}
                </div>
            </div>

            <div
                className="rounded-xl p-3.5 mb-4 text-sm leading-relaxed"
                style={{ background: T.cardBg, border: `1px solid ${T.border}`, color: T.text1 }}
            >
                {q.text}
            </div>

            <div className="flex flex-col gap-2">
                {q.options.map((opt, i) => (
                    <button
                        key={i}
                        onClick={() => onSelect({ opt, q })}
                        className="w-full rounded-lg px-3.5 py-2.5 text-left flex items-center gap-2.5 text-[13px] wrap-break-word"
                        style={{
                            background: selected === opt?.label ? T.accentDim : T.cardBg,
                            border: `1px solid ${selected === opt?.label ? accent : T.border}`,
                            color: T.text1,
                            cursor: "pointer",
                        }}
                    >
                        <div
                            className="w-6 h-6 rounded-md shrink-0 flex items-center justify-center text-[11px] font-medium"
                            style={{
                                background: selected === opt?.label ? accent : "transparent",
                                border: `1px solid ${selected === opt?.label ? accent : T.border}`,
                                color: selected === opt?.label ? "#fff" : T.text2,
                            }}
                        >
                            {opt?.label}
                        </div>
                        {opt?.text}
                    </button>
                ))}
            </div>
        </>
    );
});

const CodeQuestion = React.memo(function CodeQuestion({ sec, currentQ, code, onChange, T, lastSaved }) {
    const [runCoding, { isLoading: isLoadingRunCoding }] = useRunCodingMutation();
    const [triggerRunStatus, { isLoading: isLoadingRunStatus }] = useLazyRunCodingStatusQuery();

    const q = sec.questions[currentQ];
    if (!q) return null;

    const rawEntry = code[currentQ] || { language: "python", sources: {}, results: null, running: false };
    const entry = { ...rawEntry, question_id: rawEntry.question_id || q.id };
    const lang = entry.language || "python";
    const source = entry.sources?.[lang] ?? resolveTemplate(q, lang);

    const handleLangChange = (e) => onChange("language", e.target.value);
    const [isRunningTest, setIsRunningTest] = React.useState(false);
    const runningState = isRunningTest || isLoadingRunCoding || isLoadingRunStatus;

    const [viewMode, setViewMode] = React.useState("testcase");
    const [activeCase, setActiveCase] = React.useState(0);

    React.useEffect(() => {
        setViewMode("testcase");
        setActiveCase(0);
    }, [currentQ]);

    const caseCount = viewMode === "result" && entry.results ? entry.results.length : q.testCases.length;
    React.useEffect(() => {
        if (activeCase >= caseCount) setActiveCase(0);
    }, [caseCount, activeCase]);

    const handleRun = async () => {
        setIsRunningTest(true);
        onChange("running", true);
        onChange("results", null);

        try {
            const submitRes = await runCoding({
                submissions: [{
                    question_id: q.id,
                    language: lang,
                    submitted_code: source,
                    test_cases: q.testCases.map((tc) => ({
                        input: tc.input,
                        expected_output: tc.expected_output,
                    })),
                }],
            }).unwrap();

            const submission_id = submitRes?.results?.submission_id;
            if (!submission_id) throw new Error("No submission_id returned");

            const MAX_POLLS = 20;
            for (let i = 0; i < MAX_POLLS; i++) {
                await new Promise((r) => setTimeout(r, 1500));
                const statusRes = await triggerRunStatus({ submission_id }).unwrap();

                if (statusRes.status === "completed") {
                    const normalized = (statusRes.test_results || []).map((r) => ({
                        input: r.input,
                        expected_output: r.expected_output,
                        actual_output: r.actual_output,
                        passed: r.status === "pass",
                        error_message: r.error_message,
                        runtime_ms: r.runtime_ms ?? null,
                    }));
                    onChange("results", normalized);
                    setViewMode("result");
                    setActiveCase(0);
                    return;
                }

                if (statusRes.status === "error") {
                    throw new Error(statusRes.error_message || "Execution failed");
                }
            }
            throw new Error("Timed out waiting for result");
        } catch (err) {
            // console.error("Run failed:", err);
            onChange("results", q.testCases.map((tc) => ({
                input: tc.input,
                expected_output: tc.expected_output,
                actual_output: `Error: ${err.message}`,
                passed: false,
                runtime_ms: 0,
            })));
            setViewMode("result");
            setActiveCase(0);
        } finally {
            onChange("running", false);
            setIsRunningTest(false);
        }
    };

    const passedCount = entry.results ? entry.results.filter((r) => r.passed).length : 0;
    const allPassed = entry.results && passedCount === entry.results.length;

    const activeData = viewMode === "result" && entry.results
        ? entry.results[activeCase]
        : q.testCases[activeCase];

    return (
        <>
            <div className="flex justify-between mb-3">
                <div className="text-xs" style={{ color: T.text2 }}>
                    Problem <span style={{ color: "#f59e0b", fontWeight: 500 }}>{currentQ + 1}</span> / {sec.questions.length}
                </div>
                <div className="text-[10px] px-2 py-0.5 rounded-full" style={{ background: "#3a2000", color: "#f59e0b" }}>
                    Coding
                </div>
            </div>

            {/* Problem statement */}
            <div
                className="rounded-xl p-3.5 mb-3"
                style={{ background: T.cardBg, border: `1px solid ${T.border}` }}
            >
                <div className="font-medium mb-1.5 text-sm">{q.title}</div>
                <div className="text-[13px] leading-relaxed break-words" style={{ color: T.text2 }}>
                    {q.description}
                </div>
            </div>

            {/* Editor toolbar */}
            <div className="flex flex-wrap gap-2 mb-2 items-center">
                <select
                    value={lang}
                    onChange={handleLangChange}
                    className="rounded-md px-2 py-1 text-[11px]"
                    style={{ background: T.cardBg, border: `1px solid ${T.border}`, color: T.text1 }}
                >
                    <option value="python">Python</option>
                    <option value="javascript">JavaScript</option>
                    <option value="java">Java</option>
                    <option value="cpp">C++</option>
                </select>

                <button
                    onClick={handleRun}
                    disabled={runningState}
                    className="px-3.5 py-1.5 rounded-md text-[11px] font-medium"
                    style={{
                        background: runningState ? T.border : "#22c55e",
                        color: runningState ? T.text2 : "#06210f",
                        border: "none",
                        cursor: runningState ? "default" : "pointer",
                    }}
                >
                    {runningState ? "Running..." : "▶ Run"}
                </button>

                {lastSaved && (
                    <div className="text-[10px] flex items-center gap-1 ml-auto" style={{ color: T.text2 }}>
                        <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                        Saved {lastSaved.toLocaleTimeString()}
                    </div>
                )}
            </div>

            {/* Code editor */}
            <textarea
                key={lang}
                value={source}
                onChange={(e) => onChange("source", e.target.value)}
                spellCheck={false}
                className="rounded-xl font-mono text-[13px] p-3.5 h-[180px] sm:h-[240px] w-full resize-y outline-none leading-relaxed mb-3"
                style={{
                    background: T.codeBg,
                    border: `1px solid ${T.border}`,
                    color: "#e2e8f0",
                }}
            />

            {/* Testcase / Result panel */}
            <div className="rounded-xl overflow-hidden" style={{ background: T.codeBg, border: `1px solid ${T.border}` }}>
                {/* Mode toggle */}
                <div className="flex border-b" style={{ borderColor: T.border }}>
                    <button
                        onClick={() => { setViewMode("testcase"); setActiveCase(0); }}
                        className="px-4 py-2.5 text-xs font-medium"
                        style={{
                            border: "none",
                            cursor: "pointer",
                            background: "transparent",
                            color: viewMode === "testcase" ? T.text1 : T.text2,
                            borderBottom: viewMode === "testcase" ? "2px solid #22c55e" : "2px solid transparent",
                        }}
                    >
                        Testcase
                    </button>
                    <button
                        onClick={() => entry.results && (setViewMode("result"), setActiveCase(0))}
                        disabled={!entry.results || runningState}
                        className="px-4 py-2.5 text-xs font-medium"
                        style={{
                            border: "none",
                            cursor: entry.results && !runningState ? "pointer" : "default",
                            background: "transparent",
                            color: !entry.results ? T.text3 : viewMode === "result" ? T.text1 : T.text2,
                            borderBottom: viewMode === "result" ? "2px solid #22c55e" : "2px solid transparent",
                        }}
                    >
                        Test Result{entry.results ? ` · ${passedCount}/${entry.results.length}` : ""}
                    </button>

                    {runningState && (
                        <div className="ml-auto flex items-center gap-1.5 pr-3.5 text-[11px]" style={{ color: T.text2 }}>
                            <div className="w-1.5 h-1.5 rounded-full bg-amber-500" style={{ animation: "pulse 1s infinite" }} />
                            Running…
                        </div>
                    )}
                    {!entry.running && entry.results && (
                        <div
                            className="ml-auto flex items-center gap-1.5 pr-3.5 text-xs font-medium"
                            style={{ color: allPassed ? "#22c55e" : "#fc8181" }}
                        >
                            {allPassed ? "✓ Accepted" : "✗ Wrong Answer"}
                        </div>
                    )}
                </div>

                <div className="p-3.5">
                    {/* Case tabs */}
                    <div className="flex gap-2 flex-wrap mb-3">
                        {(viewMode === "result" && entry.results ? entry.results : q.testCases).map((c, i) => {
                            const isCur = i === activeCase;
                            const statusColor =
                                viewMode === "result" && entry.results
                                    ? (entry.results[i].passed ? "#22c55e" : "#fc8181")
                                    : null;
                            return (
                                <button
                                    key={i}
                                    onClick={() => setActiveCase(i)}
                                    className="flex items-center gap-1.5 px-3 py-1 rounded-md text-[11px] font-medium"
                                    style={{
                                        cursor: "pointer",
                                        background: isCur ? T.cardBg : "transparent",
                                        border: `1px solid ${isCur ? (statusColor || "#f59e0b") : T.border}`,
                                        color: isCur ? T.text1 : T.text2,
                                    }}
                                >
                                    {statusColor && (
                                        <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: statusColor }} />
                                    )}
                                    Case {i + 1}
                                </button>
                            );
                        })}
                    </div>

                    {/* Selected case detail */}
                    {activeData && (
                        <div className="flex flex-col gap-2.5">
                            <div>
                                <div className="text-[10px] uppercase tracking-wide mb-1" style={{ color: T.text2 }}>
                                    Input
                                </div>
                                <pre
                                    className="font-mono text-xs whitespace-pre-wrap break-words m-0 rounded-lg px-2.5 py-2 overflow-x-auto max-w-full"
                                    style={{ color: "#93c5fd", background: T.cardBg, border: `1px solid ${T.border}` }}
                                >
                                    {activeData.input}
                                </pre>
                            </div>

                            <div>
                                <div className="text-[10px] uppercase tracking-wide mb-1" style={{ color: T.text2 }}>
                                    Expected Output
                                </div>
                                <pre
                                    className="font-mono text-xs whitespace-pre-wrap break-words m-0 rounded-lg px-2.5 py-2 overflow-x-auto max-w-full"
                                    style={{ color: "#4ade80", background: T.cardBg, border: `1px solid ${T.border}` }}
                                >
                                    {activeData.expected_output}
                                </pre>
                            </div>

                            {viewMode === "result" && (
                                <div>
                                    <div className="flex items-center justify-between mb-1">
                                        <div className="text-[10px] uppercase tracking-wide" style={{ color: T.text2 }}>
                                            Actual Output
                                        </div>
                                        {activeData.runtime_ms != null && (
                                            <div className="text-[10px]" style={{ color: T.text2 }}>
                                                {activeData.runtime_ms} ms
                                            </div>
                                        )}
                                    </div>
                                    <pre
                                        className="font-mono text-xs whitespace-pre-wrap break-words m-0 rounded-lg px-2.5 py-2 overflow-x-auto max-w-full"
                                        style={{
                                            background: T.cardBg,
                                            border: `1px solid ${activeData.passed ? "#0a4020" : "#5a2020"}`,
                                            color: activeData.passed ? "#4ade80" : "#fc8181",
                                        }}
                                    >
                                        {activeData.actual_output}
                                    </pre>
                                    {activeData.error_message && (
                                        <pre className="font-mono text-[11px] whitespace-pre-wrap break-words mt-1.5 m-0" style={{ color: "#fc8181" }}>
                                            {activeData.error_message}
                                        </pre>
                                    )}
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </>
    );
});

const ScenarioQuestion = React.memo(function ScenarioQuestion({ sec, currentQ, answers, onAnswer, T, accent }) {
    const [isSpeaking, setIsSpeaking] = React.useState(false);
    const q = sec.questions[currentQ];
    if (!q) return null;
    const answer = answers[sec.id]?.[q.id] ?? "";
    const badgeColor = { bg: "#2d1b69", color: "#a78bfa" };

    React.useEffect(() => {
        return () => {
            if (window.speechSynthesis) {
                window.speechSynthesis.cancel();
            }
        };
    }, [currentQ]);

    const speakQuestion = () => {
        if (!window.speechSynthesis) {
            alert("Text-to-speech is not supported in your browser.");
            return;
        }

        // Cancel any ongoing speech
        window.speechSynthesis.cancel();

        const utterance = new SpeechSynthesisUtterance(q.text);
        utterance.lang = 'en-US';
        utterance.rate = 0.9;
        utterance.pitch = 1;

        utterance.onstart = () => setIsSpeaking(true);
        utterance.onend = () => setIsSpeaking(false);
        utterance.onerror = () => setIsSpeaking(false);

        window.speechSynthesis.speak(utterance);
    };

    const stopSpeaking = () => {
        window.speechSynthesis.cancel();
        setIsSpeaking(false);
    };

    return (
        <>
            <div className="flex justify-between mb-3">
                <div className="text-xs" style={{ color: T.text2 }}>
                    Question <span style={{ color: accent, fontWeight: 500 }}>{currentQ + 1}</span> / {sec.questions.length}
                </div>
                <div className="flex items-center gap-2">
                    <div className="text-[10px] px-2 py-0.5 rounded-full" style={{ background: badgeColor.bg, color: badgeColor.color }}>
                        Scenario
                    </div>
                    <button
                        onClick={isSpeaking ? stopSpeaking : speakQuestion}
                        className="p-1.5 rounded-md border transition-all duration-200 hover:opacity-80"
                        style={{ borderColor: T.border, background: T.cardBg, color: T.text1 }}
                        title={isSpeaking ? "Stop reading" : "Read question aloud"}
                    >
                        {isSpeaking ? (
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <rect x="6" y="4" width="4" height="16"></rect>
                                <rect x="14" y="4" width="4" height="16"></rect>
                            </svg>
                        ) : (
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
                                <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path>
                            </svg>
                        )}
                    </button>
                </div>
            </div>

            <div
                className="rounded-xl p-3.5 mb-4 text-sm leading-relaxed"
                style={{ background: T.cardBg, border: `1px solid ${T.border}`, color: T.text1 }}
            >
                {q.text}
            </div>

            <textarea
                value={answer}
                onChange={(e) => onAnswer(q, e.target.value)}
                placeholder="Type your answer here..."
                rows={6}
                className="w-full resize-y p-2.5 rounded-md text-sm leading-normal"
                style={{ border: `1px solid ${T.border}`, background: T.cardBg, color: T.text1 }}
            />
        </>
    );
});

// ─── Non-Technical Question Components ───────────────────────────────────────

const ObjectiveQuestion = React.memo(function ObjectiveQuestion({ sec, currentQ, answers, onSelect, T, accent }) {
    const q = sec.questions[currentQ];
    if (!q) return null;
    const selected = answers[sec.id]?.[q.id];
    const isRanking = q.isRanking;

    return (
        <>
            <div className="flex justify-between mb-3">
                <div className="text-xs" style={{ color: T.text2 }}>
                    Question <span style={{ color: accent, fontWeight: 500 }}>{currentQ + 1}</span> / {sec.questions.length}
                </div>
                <div className="flex items-center gap-2">
                    {q.topic && (
                        <div className="text-[10px] px-2 py-0.5 rounded-full" style={{ background: "#1e3a6e", color: accent }}>
                            {q.topic}
                        </div>
                    )}
                    <div className="text-[10px] px-2 py-0.5 rounded-full" style={{ background: "#1e3a6e", color: accent }}>
                        {isRanking ? "Ranking" : "Objective"}
                    </div>
                </div>
            </div>

            {q.context && (
                <div
                    className="rounded-xl p-3 mb-3 text-xs leading-relaxed"
                    style={{ background: "#0f1a2e", border: `1px solid ${T.border}`, color: T.text2 }}
                >
                    {q.context}
                </div>
            )}

            <div
                className="rounded-xl p-3.5 mb-4 text-sm leading-relaxed"
                style={{ background: T.cardBg, border: `1px solid ${T.border}`, color: T.text1 }}
            >
                {q.text}
            </div>

            {isRanking ? (
                <div className="text-xs mb-3" style={{ color: T.text2 }}>
                    Drag to reorder options from top to bottom (most preferred to least)
                </div>
            ) : null}

            <div className="flex flex-col gap-2">
                {q.options.map((opt, i) => (
                    <button
                        key={i}
                        onClick={() => onSelect({ opt, q })}
                        className="w-full rounded-lg px-3.5 py-2.5 text-left flex items-center gap-2.5 text-[13px] wrap-break-word"
                        style={{
                            background: selected === opt?.label ? T.accentDim : T.cardBg,
                            border: `1px solid ${selected === opt?.label ? accent : T.border}`,
                            color: T.text1,
                            cursor: "pointer",
                        }}
                    >
                        <div
                            className="w-6 h-6 rounded-md shrink-0 flex items-center justify-center text-[11px] font-medium"
                            style={{
                                background: selected === opt?.label ? accent : "transparent",
                                border: `1px solid ${selected === opt?.label ? accent : T.border}`,
                                color: selected === opt?.label ? "#fff" : T.text2,
                            }}
                        >
                            {opt?.label}
                        </div>
                        {opt?.text}
                    </button>
                ))}
            </div>
        </>
    );
});

const AptitudeQuestion = React.memo(function AptitudeQuestion({ sec, currentQ, answers, onSelect, T, accent }) {
    const q = sec.questions[currentQ];
    if (!q) return null;
    const selected = answers[sec.id]?.[q.id];

    return (
        <>
            <div className="flex justify-between mb-3">
                <div className="text-xs" style={{ color: T.text2 }}>
                    Question <span style={{ color: "#10b981", fontWeight: 500 }}>{currentQ + 1}</span> / {sec.questions.length}
                </div>
                <div className="flex items-center gap-2">
                    {q.topic && (
                        <div className="text-[10px] px-2 py-0.5 rounded-full" style={{ background: "#0a2e1e", color: "#10b981" }}>
                            {q.topic}
                        </div>
                    )}
                    <div className="text-[10px] px-2 py-0.5 rounded-full" style={{ background: "#0a2e1e", color: "#10b981" }}>
                        {q.questionType}
                    </div>
                </div>
            </div>

            {q.context && (
                <div
                    className="rounded-xl p-3 mb-3 text-xs leading-relaxed"
                    style={{ background: "#0f1a2e", border: `1px solid ${T.border}`, color: T.text2 }}
                >
                    {q.context}
                </div>
            )}

            <div
                className="rounded-xl p-3.5 mb-4 text-sm leading-relaxed"
                style={{ background: T.cardBg, border: `1px solid ${T.border}`, color: T.text1 }}
            >
                {q.text}
            </div>

            <div className="flex flex-col gap-2">
                {q.options.map((opt, i) => (
                    <button
                        key={i}
                        onClick={() => onSelect({ opt, q })}
                        className="w-full rounded-lg px-3.5 py-2.5 text-left flex items-center gap-2.5 text-[13px] wrap-break-word"
                        style={{
                            background: selected === opt?.label ? "#0a2e1e" : T.cardBg,
                            border: `1px solid ${selected === opt?.label ? "#10b981" : T.border}`,
                            color: T.text1,
                            cursor: "pointer",
                        }}
                    >
                        <div
                            className="w-6 h-6 rounded-md shrink-0 flex items-center justify-center text-[11px] font-medium"
                            style={{
                                background: selected === opt?.label ? "#10b981" : "transparent",
                                border: `1px solid ${selected === opt?.label ? "#10b981" : T.border}`,
                                color: selected === opt?.label ? "#fff" : T.text2,
                            }}
                        >
                            {opt?.label}
                        </div>
                        {opt?.text}
                    </button>
                ))}
            </div>
        </>
    );
});

const LogicalQuestion = React.memo(function LogicalQuestion({ sec, currentQ, answers, onSelect, T, accent }) {
    const q = sec.questions[currentQ];
    if (!q) return null;
    const selected = answers[sec.id]?.[q.id];

    return (
        <>
            <div className="flex justify-between mb-3">
                <div className="text-xs" style={{ color: T.text2 }}>
                    Question <span style={{ color: "#8b5cf6", fontWeight: 500 }}>{currentQ + 1}</span> / {sec.questions.length}
                </div>
                <div className="flex items-center gap-2">
                    {q.topic && (
                        <div className="text-[10px] px-2 py-0.5 rounded-full" style={{ background: "#2d1b69", color: "#a78bfa" }}>
                            {q.topic}
                        </div>
                    )}
                    <div className="text-[10px] px-2 py-0.5 rounded-full" style={{ background: "#2d1b69", color: "#a78bfa" }}>
                        {q.questionType}
                    </div>
                </div>
            </div>

            {q.context && (
                <div
                    className="rounded-xl p-3 mb-3 text-xs leading-relaxed"
                    style={{ background: "#0f1a2e", border: `1px solid ${T.border}`, color: T.text2 }}
                >
                    {q.context}
                </div>
            )}

            <div
                className="rounded-xl p-3.5 mb-4 text-sm leading-relaxed"
                style={{ background: T.cardBg, border: `1px solid ${T.border}`, color: T.text1 }}
            >
                {q.text}
            </div>

            <div className="flex flex-col gap-2">
                {q.options.map((opt, i) => (
                    <button
                        key={i}
                        onClick={() => onSelect({ opt, q })}
                        className="w-full rounded-lg px-3.5 py-2.5 text-left flex items-center gap-2.5 text-[13px] wrap-break-word"
                        style={{
                            background: selected === opt?.label ? "#2d1b69" : T.cardBg,
                            border: `1px solid ${selected === opt?.label ? "#8b5cf6" : T.border}`,
                            color: T.text1,
                            cursor: "pointer",
                        }}
                    >
                        <div
                            className="w-6 h-6 rounded-md shrink-0 flex items-center justify-center text-[11px] font-medium"
                            style={{
                                background: selected === opt?.label ? "#8b5cf6" : "transparent",
                                border: `1px solid ${selected === opt?.label ? "#8b5cf6" : T.border}`,
                                color: selected === opt?.label ? "#fff" : T.text2,
                            }}
                        >
                            {opt?.label}
                        </div>
                        {opt?.text}
                    </button>
                ))}
            </div>
        </>
    );
});

const ScenarioCaseQuestion = React.memo(function ScenarioCaseQuestion({ sec, currentQ, answers, onAnswer, T, accent }) {
    const [isSpeaking, setIsSpeaking] = React.useState(false);
    const q = sec.questions[currentQ];
    if (!q) return null;
    const answer = answers[sec.id]?.[q.id] ?? "";

    React.useEffect(() => {
        return () => {
            if (window.speechSynthesis) {
                window.speechSynthesis.cancel();
            }
        };
    }, [currentQ]);

    const speakQuestion = () => {
        if (!window.speechSynthesis) {
            alert("Text-to-speech is not supported in your browser.");
            return;
        }
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(q.text);
        utterance.lang = 'en-US';
        utterance.rate = 0.9;
        utterance.pitch = 1;
        utterance.onstart = () => setIsSpeaking(true);
        utterance.onend = () => setIsSpeaking(false);
        utterance.onerror = () => setIsSpeaking(false);
        window.speechSynthesis.speak(utterance);
    };

    const stopSpeaking = () => {
        window.speechSynthesis.cancel();
        setIsSpeaking(false);
    };

    return (
        <>
            <div className="flex justify-between mb-3">
                <div className="text-xs" style={{ color: T.text2 }}>
                    Question <span style={{ color: "#f59e0b", fontWeight: 500 }}>{currentQ + 1}</span> / {sec.questions.length}
                </div>
                <div className="flex items-center gap-2">
                    {q.topic && (
                        <div className="text-[10px] px-2 py-0.5 rounded-full" style={{ background: "#3a2000", color: "#f59e0b" }}>
                            {q.topic}
                        </div>
                    )}
                    <div className="text-[10px] px-2 py-0.5 rounded-full" style={{ background: "#3a2000", color: "#f59e0b" }}>
                        Business Case
                    </div>
                    <button
                        onClick={isSpeaking ? stopSpeaking : speakQuestion}
                        className="p-1.5 rounded-md border transition-all duration-200 hover:opacity-80"
                        style={{ borderColor: T.border, background: T.cardBg, color: T.text1 }}
                        title={isSpeaking ? "Stop reading" : "Read question aloud"}
                    >
                        {isSpeaking ? (
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <rect x="6" y="4" width="4" height="16"></rect>
                                <rect x="14" y="4" width="4" height="16"></rect>
                            </svg>
                        ) : (
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
                                <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path>
                            </svg>
                        )}
                    </button>
                </div>
            </div>

            {q.context && (
                <div
                    className="rounded-xl p-3 mb-3 text-xs leading-relaxed"
                    style={{ background: "#0f1a2e", border: `1px solid ${T.border}`, color: T.text2 }}
                >
                    {q.context}
                </div>
            )}

            <div
                className="rounded-xl p-3.5 mb-4 text-sm leading-relaxed"
                style={{ background: T.cardBg, border: `1px solid ${T.border}`, color: T.text1 }}
            >
                {q.text}
            </div>

            <textarea
                value={answer}
                onChange={(e) => onAnswer(q, e.target.value)}
                placeholder="Type your answer here..."
                rows={8}
                className="w-full resize-y p-2.5 rounded-md text-sm leading-normal"
                style={{ border: `1px solid ${T.border}`, background: T.cardBg, color: T.text1 }}
            />
        </>
    );
});

const DescriptiveQuestion = React.memo(function DescriptiveQuestion({ sec, currentQ, answers, onAnswer, T, accent }) {
    const [isSpeaking, setIsSpeaking] = React.useState(false);
    const q = sec.questions[currentQ];
    if (!q) return null;
    const answer = answers[sec.id]?.[q.id] ?? "";

    React.useEffect(() => {
        return () => {
            if (window.speechSynthesis) {
                window.speechSynthesis.cancel();
            }
        };
    }, [currentQ]);

    const speakQuestion = () => {
        if (!window.speechSynthesis) {
            alert("Text-to-speech is not supported in your browser.");
            return;
        }
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(q.text);
        utterance.lang = 'en-US';
        utterance.rate = 0.9;
        utterance.pitch = 1;
        utterance.onstart = () => setIsSpeaking(true);
        utterance.onend = () => setIsSpeaking(false);
        utterance.onerror = () => setIsSpeaking(false);
        window.speechSynthesis.speak(utterance);
    };

    const stopSpeaking = () => {
        window.speechSynthesis.cancel();
        setIsSpeaking(false);
    };

    return (
        <>
            <div className="flex justify-between mb-3">
                <div className="text-xs" style={{ color: T.text2 }}>
                    Question <span style={{ color: "#ec4899", fontWeight: 500 }}>{currentQ + 1}</span> / {sec.questions.length}
                </div>
                <div className="flex items-center gap-2">
                    {q.topic && (
                        <div className="text-[10px] px-2 py-0.5 rounded-full" style={{ background: "#3a0a1e", color: "#ec4899" }}>
                            {q.topic}
                        </div>
                    )}
                    <div className="text-[10px] px-2 py-0.5 rounded-full" style={{ background: "#3a0a1e", color: "#ec4899" }}>
                        {q.questionType}
                    </div>
                    <button
                        onClick={isSpeaking ? stopSpeaking : speakQuestion}
                        className="p-1.5 rounded-md border transition-all duration-200 hover:opacity-80"
                        style={{ borderColor: T.border, background: T.cardBg, color: T.text1 }}
                        title={isSpeaking ? "Stop reading" : "Read question aloud"}
                    >
                        {isSpeaking ? (
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <rect x="6" y="4" width="4" height="16"></rect>
                                <rect x="14" y="4" width="4" height="16"></rect>
                            </svg>
                        ) : (
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
                                <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path>
                            </svg>
                        )}
                    </button>
                </div>
            </div>

            {q.context && (
                <div
                    className="rounded-xl p-3 mb-3 text-xs leading-relaxed"
                    style={{ background: "#0f1a2e", border: `1px solid ${T.border}`, color: T.text2 }}
                >
                    {q.context}
                </div>
            )}

            <div
                className="rounded-xl p-3.5 mb-4 text-sm leading-relaxed"
                style={{ background: T.cardBg, border: `1px solid ${T.border}`, color: T.text1 }}
            >
                {q.text}
            </div>

            <textarea
                value={answer}
                onChange={(e) => onAnswer(q, e.target.value)}
                placeholder="Type your answer here..."
                rows={6}
                className="w-full resize-y p-2.5 rounded-md text-sm leading-normal"
                style={{ border: `1px solid ${T.border}`, background: T.cardBg, color: T.text1 }}
            />
        </>
    );
});

function CompletedSection({ sec, T }) {
    return (
        <div className="flex-1 flex flex-col items-center justify-center gap-2.5 px-4 text-center" style={{ color: T.text2 }}>
            <div className="text-5xl text-green-500">✓</div>
            <div className="text-base font-medium" style={{ color: T.text1 }}>{sec.name} — Completed</div>
            <div className="text-[13px]">Your answers have been saved</div>
        </div>
    );
}

function Modal({ icon, title, body, confirm, confirmStyle, onCancel, onConfirm, loading = false }) {
    return (
        <div className="absolute inset-0 bg-black/75 flex items-center justify-center z-[100]">
            <div
                className="rounded-2xl p-5 sm:p-7 w-[calc(100vw-32px)] sm:w-[360px] max-w-[360px] text-center"
                style={{
                    background: "#1a2238",
                    border: "1px solid #2a3555",
                    animation: "slideIn .2s ease",
                }}
            >
                <div className="text-4xl mb-3.5">{loading ? "⏳" : icon}</div>
                <div className="text-base font-medium mb-2">{loading ? "Submitting Test..." : title}</div>
                <div
                    className="text-[13px] leading-relaxed mb-5"
                    style={{
                        color: "#8b95b0",
                        minHeight: loading ? 80 : "auto",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 10,
                    }}
                >
                    {body}
                </div>
                <div className="flex gap-3 justify-center">
                    {onCancel && (
                        <button
                            disabled={loading}
                            className="px-4.5 py-2 rounded-lg text-xs font-medium bg-transparent"
                            style={{
                                cursor: loading ? "not-allowed" : "pointer",
                                border: "1px solid #2a3555",
                                color: "#8b95b0",
                                opacity: loading ? 0.5 : 1,
                            }}
                            onClick={onCancel}
                        >
                            Stay Here
                        </button>
                    )}
                    {confirm && onConfirm && (
                        <button
                            disabled={loading}
                            className="flex items-center justify-center gap-2"
                            style={{
                                ...confirmStyle,
                                cursor: loading ? "not-allowed" : "pointer",
                                opacity: loading ? 0.7 : 1,
                            }}
                            onClick={onConfirm}
                        >
                            {loading && <Loader size={12} />}
                            {loading ? "Submitting..." : confirm}
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}

function Toast({ msg, type }) {
    const c = {
        success: { bg: "#052010", border: "#0a4020", color: "#4ade80" },
        warn: { bg: "#3a2000", border: "#7a4500", color: "#f59e0b" },
        danger: { bg: "#300", border: "#600", color: "#fc8181" },
        info: { bg: "#0a1a3a", border: "#1e3a6e", color: "#93c5fd" },
    }[type] || {};
    return (
        <div
            className="absolute top-[60px] right-4 px-3.5 py-2 rounded-lg text-xs z-[200] max-w-[calc(100vw-32px)] break-words"
            style={{
                background: c.bg,
                border: `1px solid ${c.border}`,
                color: c.color,
                animation: "slideIn .2s ease",
            }}
        >
            {msg}
        </div>
    );
}