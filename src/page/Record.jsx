import { useRef, useCallback, useState, useEffect } from 'react';

export function useMediaStream() {
  const mediaStreamRef = useRef(null);

  const getMediaStream = useCallback(async (constraints = { audio: true, video: true }) => {
    if (mediaStreamRef.current) return mediaStreamRef.current;
    try {
      const s = await navigator.mediaDevices.getUserMedia(constraints);
      mediaStreamRef.current = s;
      return s;
    } catch (err) {
      throw err;
    }
  }, []);

  const stopAllTracks = useCallback(() => {
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((t) => t.stop());
      mediaStreamRef.current = null;
    }
  }, []);

  return { mediaStreamRef, getMediaStream, stopAllTracks };
}

// File: hooks/useMicTest.js
// import {  useState, useCallback, useEffect } from 'react';

export function useMicTest({ mediaStreamRef, canvasRef }) {
  const audioContextRef = useRef(null);
  const analyserRef = useRef(null);
  const sourceRef = useRef(null);
  const rafRef = useRef(null);
  const micLevelRef = useRef(0);
  const [micTestActive, setMicTestActive] = useState(false);
  const [micTestPassed, setMicTestPassed] = useState(false);

  const PASS_RMS_THRESHOLD = 0; // tweak
  const PASS_SECONDS_REQUIRED = 0.01;
  const micTimerRef = useRef(null);

  const drawWaveform = useCallback(() => {
    const canvas = canvasRef.current;
    const analyser = analyserRef.current;
    if (!canvas || !analyser) return;
    const ctx = canvas.getContext('2d');
    const bufferLength = analyser.fftSize;
    const dataArray = new Uint8Array(bufferLength);

    const draw = () => {
      if (!analyserRef.current) return;
      analyserRef.current.getByteTimeDomainData(dataArray);

      ctx.fillStyle = 'rgba(255,255,255,0.02)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.lineWidth = 2;
      ctx.strokeStyle = '#0ea5e9';
      ctx.beginPath();

      const sliceWidth = canvas.width / bufferLength;
      let x = 0;
      let sum = 0;

      for (let i = 0; i < bufferLength; i++) {
        const v = dataArray[i] / 128.0 - 1.0;
        sum += Math.abs(v);
        const y = (v * canvas.height) / 2 + canvas.height / 2;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
        x += sliceWidth;
      }
      ctx.lineTo(canvas.width, canvas.height / 2);
      ctx.stroke();

      micLevelRef.current = sum / bufferLength;
      rafRef.current = requestAnimationFrame(draw);
    };

    rafRef.current = requestAnimationFrame(draw);
  }, [canvasRef]);

  const start = useCallback(async () => {
    if (!mediaStreamRef.current) {
      throw new Error('No media stream');
    }

    if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
      // already started
    } else {
      audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)();
      analyserRef.current = audioContextRef.current.createAnalyser();
      analyserRef.current.fftSize = 2048;
      sourceRef.current = audioContextRef.current.createMediaStreamSource(mediaStreamRef.current);
      sourceRef.current.connect(analyserRef.current);
    }

    setMicTestActive(true);
    drawWaveform();

    // Run mic-level check
    let passStart = null;
    micTimerRef.current = setInterval(() => {
      const lvl = micLevelRef.current;
      if (lvl > PASS_RMS_THRESHOLD) {
        if (!passStart) passStart = performance.now();
        const held = (performance.now() - passStart) / 1000;
        if (held >= PASS_SECONDS_REQUIRED) {
          setMicTestPassed(true);
          stop();
          clearInterval(micTimerRef.current);
          micTimerRef.current = null;
        }
      } else {
        passStart = null;
      }
    }, 150);
  }, [drawWaveform, mediaStreamRef]);

  const stop = useCallback(() => {
    setMicTestActive(false);
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }

    if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
      audioContextRef.current.close().catch(() => { });
      audioContextRef.current = null;
      analyserRef.current = null;
      sourceRef.current = null;
    }

    if (micTimerRef.current) {
      clearInterval(micTimerRef.current);
      micTimerRef.current = null;
    }

    // clear canvas
    const c = canvasRef.current;
    if (c) {
      const ctx = c.getContext('2d');
      ctx.clearRect(0, 0, c.width, c.height);
    }
  }, [canvasRef]);

  useEffect(() => {
    return () => {
      stop();
    };
  }, [stop]);

  return {
    micTestActive,
    micTestPassed,
    micLevelRef,
    startMicTest: start,
    stopMicTest: stop,
  };
}


export function useSpeechToText() {
  const recognitionRef = useRef(null);
  const [listening, setListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [interim, setInterim] = useState('');
  const recordingRef = useRef(false);
  const finalTranscriptRef = useRef(''); // source of truth, immune to stale closures

  const resetTranscript = useCallback(() => {
    finalTranscriptRef.current = '';
    setTranscript('');
    setInterim('');
  }, []);

  const start = useCallback(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      throw new Error('SpeechRecognition not supported');
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;
    recognition.continuous = true;

    recognition.onstart = () => setListening(true);

    recognition.onresult = (event) => {
      let interimText = '';
      for (let i = event.resultIndex; i < event.results.length; ++i) {
        const res = event.results[i];
        if (res.isFinal) {
          finalTranscriptRef.current =
            (finalTranscriptRef.current ? finalTranscriptRef.current + ' ' : '') +
            res[0].transcript.trim();
        } else {
          interimText += res[0].transcript;
        }
      }
      setTranscript(finalTranscriptRef.current);
      setInterim(interimText);
    };

    recognition.onerror = (e) => {
      console.warn('Speech recognition error:', e);
    };

    recognition.onend = () => {
      setListening(false);
      if (recordingRef.current) {
        setTimeout(() => {
          try {
            if (recognitionRef.current) recognitionRef.current.start();
          } catch (e) { }
        }, 200);
      }
    };

    recognitionRef.current = recognition;
    recognition.start();
    recordingRef.current = true;
  }, []); // no longer depends on `transcript` — no more stale closures

  const stop = useCallback(() => {
    recordingRef.current = false;
    if (recognitionRef.current) {
      try {
        recognitionRef.current.onend = () => { };
        recognitionRef.current.stop();
      } catch (e) { }
      recognitionRef.current = null;
    }
    setListening(false);
  }, []);

  useEffect(() => {
    return () => stop();
  }, [stop]);

  return {
    listening,
    transcript,
    interim,
    startRecognition: start,
    stopRecognition: stop,
    setTranscript,
    resetTranscript, // new
  };
}

// File: hooks/useRecorder.js
// import { useRef, useState, useCallback } from 'react';

export function useRecorder({ mediaStreamRef, onRecordingStop }) {
  const recorderRef = useRef(null);
  const recordedChunksRef = useRef([]);
  const [recording, setRecording] = useState(false);
  const [paused, setPaused] = useState(false); // ✅ NEW
  const [videoURL, setVideoURL] = useState(null);
  const [recordedBlob, setRecordedBlob] = useState(null);

  const startRecording = async () => {
    const stream = mediaStreamRef.current;
    if (!stream) throw new Error("No media stream");

    recordedChunksRef.current = [];

    const mimeType = ["video/webm;codecs=vp9,opus", "video/webm", "video/mp4"]
      .find((t) => MediaRecorder.isTypeSupported(t));
    const recorder = new MediaRecorder(stream, mimeType ? { mimeType } : undefined);

    recorder.ondataavailable = (event) => {
      if (event.data && event.data.size > 0) {
        recordedChunksRef.current.push(event.data);
      }
    };

    recorder.onstop = () => {
      // The server rejects types with ";codecs=..."
      const blob = new Blob(recordedChunksRef.current, {
        type: recorder.mimeType.split(";")[0] || "video/webm",
      });

      setRecordedBlob(blob);
      const url = URL.createObjectURL(blob);
      setVideoURL(url);

      if (onRecordingStop) onRecordingStop(blob, url);
    };

    recorderRef.current = recorder;
    recorder.start(200);
    setRecording(true);
    setPaused(false); // ✅ reset
  };

  const stopRecording = () => {
    if (recorderRef.current && recorderRef.current.state !== "inactive") {
      recorderRef.current.stop();
    }
    setRecording(false);
    setPaused(false);
  };

  // ✅ NEW: Pause
  const pauseRecording = () => {
    if (recorderRef.current && recorderRef.current.state === "recording") {
      recorderRef.current.pause();
      setPaused(true);
    }
  };

  // ✅ NEW: Resume
  const resumeRecording = () => {
    if (recorderRef.current && recorderRef.current.state === "paused") {
      recorderRef.current.resume();
      setPaused(false);
    }
  };

  return {
    recording,
    paused, // ✅ expose
    startRecording,
    stopRecording,
    pauseRecording,   // ✅ expose
    resumeRecording,  // ✅ expose
    videoURL,
    setVideoURL,
    recordedBlob,
  };
}

// File: RecordInterviewPage.jsx
// Redesigned UI. Hooks (useMediaStream, useMicTest, useSpeechToText, useRecorder) are unchanged —
// move them to their own file and import them below (don't forget `import { useRef, useState, useCallback, useEffect } from 'react'` there).
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import Header from './Header';
import { useUploadTestMutation, usePreTestVerificationMutation } from '../redux/services/userApi';
import { base as apiBase } from '../redux/services/api';
import { createProctor, CalibrationError } from './proctor';
// import { useMediaStream, useMicTest, useSpeechToText, useRecorder } from '../hooks/useInterview';
// File: RecordInterviewPage.jsx
const MAX_SECONDS = 120;
const WARN_SECONDS = 10;
const WARNINGS = {
  tab_switch: 'Warning: do not switch tabs or windows.',
  fullscreen_exit: 'Warning: stay in fullscreen.',
  no_face: 'Warning: your face is not visible.',
  multiple_faces: 'Warning: more than one face detected.',
  head_turned: 'Warning: keep your head facing the screen.',
  eyes_off_screen: 'Warning: keep your eyes on the screen.',
  eyes_closed: 'Warning: keep your eyes open.',
  camera_blocked: 'Warning: your camera is blocked or too dark.',
};
const RED_TOAST = {
  duration: 7000,
  style: { background: '#dc2626', color: '#fff', fontWeight: 600 },
  iconTheme: { primary: '#fff', secondary: '#dc2626' },
};
const STEPS = ['Instructions', 'Device check', 'Photo verification', 'Record', 'Review'];

// One red toast per violation type. If the tab is hidden, show it when the candidate returns.
const pending = {};
const showWarning = (type, message) => {
  const waiting = type in pending;
  pending[type] = message;
  const show = () => {
    if (document.hidden) return;
    document.removeEventListener('visibilitychange', show);
    toast.error(pending[type], { ...RED_TOAST, id: type });
    delete pending[type];
  };
  if (!document.hidden) show();
  else if (!waiting) document.addEventListener('visibilitychange', show);
};

const fmt = (s) => {
  const t = Math.max(0, Math.ceil(s));
  return `${String(Math.floor(t / 60)).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`;
};

/* ---------- small presentational pieces ---------- */

function Stepper({ current }) {
  return (
    <ol className="flex items-center w-full" aria-label="Progress">
      {STEPS.map((label, i) => {
        const done = i < current;
        const active = i === current;
        return (
          <li key={label} className={`flex items-center ${i < STEPS.length - 1 ? 'flex-1' : ''}`}>
            <div className="flex items-center gap-2" aria-current={active ? 'step' : undefined}>
              <span
                className={`grid place-items-center w-7 h-7 rounded-full text-xs font-semibold transition-colors ${
                  done ? 'bg-indigo-600 text-white' : active ? 'bg-indigo-50 text-indigo-700 ring-2 ring-indigo-600' : 'bg-slate-100 text-slate-400'
                }`}
              >
                {done ? '✓' : i + 1}
              </span>
              <span className={`hidden sm:block text-sm ${active ? 'font-semibold text-slate-900' : done ? 'text-slate-700' : 'text-slate-400'}`}>
                {label}
              </span>
            </div>
            {i < STEPS.length - 1 && <div className={`mx-3 h-px flex-1 ${done ? 'bg-indigo-600' : 'bg-slate-200'}`} />}
          </li>
        );
      })}
    </ol>
  );
}

function Card({ children, className = '' }) {
  return <div className={`bg-white rounded-2xl border border-slate-200 shadow-sm ${className}`}>{children}</div>;
}

function PrimaryButton({ className = '', ...props }) {
  return (
    <button
      {...props}
      className={`px-5 py-3 rounded-xl bg-indigo-600 text-white text-sm font-semibold transition-colors hover:bg-indigo-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
    />
  );
}

function SecondaryButton({ className = '', ...props }) {
  return (
    <button
      {...props}
      className={`px-5 py-3 rounded-xl bg-white text-slate-700 text-sm font-semibold border border-slate-300 transition-colors hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
    />
  );
}

/* ---------- page ---------- */

export default function RecordInterviewPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const candidateId = location?.state?.data ?? null;

  const { mediaStreamRef, getMediaStream, stopAllTracks } = useMediaStream();
  const canvasRef = useRef(null);
  const localVideoRef = useRef(null);
  const reviewVideoRef = useRef(null);
  const snapshotCanvasRef = useRef(null);
  const tourButtonRef = useRef(null);
  const [capturedImage, setCapturedImage] = useState(null);
  const [snapshotCaptured, setSnapshotCaptured] = useState(false);
  const [isCapturing, setIsCapturing] = useState(false);

  // Attach the live stream whenever a preview <video> mounts. The device-check and record steps use
  // different <video> elements, so a plain ref + effect can run before the new element exists.
  const setLocalVideo = useCallback((node) => {
    localVideoRef.current = node;
    const s = mediaStreamRef.current;
    if (node && s && node.srcObject !== s) {
      node.srcObject = s;
      node.play?.().catch(() => {});
    }
  }, [mediaStreamRef]);

  const [uploadTest, { isLoading }] = useUploadTestMutation();
  const [preTestVerification, { isLoading: isVerifying }] = usePreTestVerificationMutation();
  const { micTestActive, micTestPassed, micLevelRef, startMicTest, stopMicTest } = useMicTest({ mediaStreamRef, canvasRef });
  const { transcript, interim, startRecognition, stopRecognition, setTranscript, resetTranscript } = useSpeechToText();

  const [step, setStep] = useState(0); // 0 instructions, 1 device check, 2 photo verification, 3 record, 4 review
  const [cameraState, setCameraState] = useState('idle'); // idle | loading | live | error
  const [deviceError, setDeviceError] = useState('');
  const [devices, setDevices] = useState({ cams: [], mics: [] });
  const [camId, setCamId] = useState('');
  const [micId, setMicId] = useState('');
  const [level, setLevel] = useState(0);

  const [elapsed, setElapsed] = useState(0);
  const [recordedSeconds, setRecordedSeconds] = useState(0);
  const [confirmRetake, setConfirmRetake] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [proctorMessage, setProctorMessage] = useState('');
  const [violationCount, setViolationCount] = useState(0);
  const [proctorStarting, setProctorStarting] = useState(false);
  const [showTourGuide, setShowTourGuide] = useState(false);

  const elapsedRef = useRef(0);
  const startedAtRef = useRef(null); // performance.now() of current running segment
  const bankedRef = useRef(0); // seconds accumulated before the current segment (pauses)
  const tickRef = useRef(null);
  const stopFlowRef = useRef(() => {});
  const submittingRef = useRef(false);
  const proctorRef = useRef(null);
  const autoSubmittedRef = useRef(false);
  const reasonRef = useRef('');
  const autoSubmitRef = useRef(() => {});
  const lastBlobRef = useRef(null);
  const blobWaiterRef = useRef(null);
  const begunRef = useRef(false);
  const [lockedReason, setLockedReason] = useState(null); // set when the server auto-submits

  const onRecordingStop = (blob) => {
    lastBlobRef.current = blob;
    blobWaiterRef.current?.(blob);
    if (autoSubmittedRef.current) return;
    if (blob && blob.size > 0) toast.success('Recording saved. Review it before submitting.');
    else toast.error('No video data was captured. Please record again.');
  };

  const { recording, paused, startRecording, stopRecording, pauseRecording, resumeRecording, videoURL, recordedBlob, setVideoURL } =
    useRecorder({ mediaStreamRef, onRecordingStop });

  const remaining = MAX_SECONDS - elapsed;
  const status = !recording ? 'Ready' : paused ? 'Paused' : 'Recording';

  /* ----- devices ----- */
  const refreshDevices = useCallback(async () => {
    try {
      const list = await navigator.mediaDevices.enumerateDevices();
      setDevices({ cams: list.filter((d) => d.kind === 'videoinput'), mics: list.filter((d) => d.kind === 'audioinput') });
    } catch { /* ignore */ }
  }, []);

  const explainError = (e) => {
    switch (e?.name) {
      case 'NotAllowedError':
      case 'SecurityError':
        return 'Camera or microphone access was blocked. Click the lock icon in the address bar, allow both, then try again.';
      case 'NotFoundError':
      case 'OverconstrainedError':
        return 'We could not find that camera or microphone. Plug it in or choose another device.';
      case 'NotReadableError':
        return 'Another app is using your camera or microphone. Close it and try again.';
      default:
        return 'Something went wrong while opening your devices. Reload the page and try again.';
    }
  };

  const attachStream = useCallback(
    async (constraints) => {
      setCameraState('loading');
      setDeviceError('');
      try {
        const s = await getMediaStream(constraints);
        if (localVideoRef.current) {
          localVideoRef.current.srcObject = s;
          localVideoRef.current.play?.().catch(() => {});
        }
        setCameraState('live');
        await refreshDevices();
        const vt = s.getVideoTracks()[0]?.getSettings?.().deviceId;
        const at = s.getAudioTracks()[0]?.getSettings?.().deviceId;
        if (vt) setCamId(vt);
        if (at) setMicId(at);
      } catch (e) {
        setCameraState('error');
        setDeviceError(explainError(e));
      }
    },
    [getMediaStream, refreshDevices]
  );

  const switchDevice = async (nextCam, nextMic) => {
    stopMicTest();
    stopAllTracks();
    await attachStream({
      video: nextCam ? { deviceId: { exact: nextCam } } : true,
      audio: nextMic ? { deviceId: { exact: nextMic } } : true,
    });
  };

  // Show tour guide on first visit
  useEffect(() => {
    const hasSeenTour = localStorage.getItem('recordTourSeen');
    if (!hasSeenTour) {
      setShowTourGuide(true);
    }
  }, []);

  const dismissTourGuide = () => {
    setShowTourGuide(false);
    localStorage.setItem('recordTourSeen', 'true');
  };

  // open devices when entering the check, snapshot, or record step (stream is released after recording)
  useEffect(() => {
    if ((step === 1 || step === 2 || step === 3) && !mediaStreamRef.current) attachStream();
    else if (step === 1 || step === 2 || step === 3) setCameraState('live');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step]);

  // live mic meter (the hook keeps the level in a ref, so poll it into state)
  useEffect(() => {
    if (!micTestActive) { setLevel(0); return undefined; }
    const id = setInterval(() => setLevel(Math.min(100, Math.round(micLevelRef.current * 300))), 100);
    return () => clearInterval(id);
  }, [micTestActive, micLevelRef]);

  const startMic = async () => {
    try {
      if (!mediaStreamRef.current) await attachStream();
      await startMicTest();
    } catch {
      setDeviceError('We could not start the microphone test. Check that your microphone is allowed and not muted.');
    }
  };

  const captureSnapshot = () => {
    const video = localVideoRef.current;
    const canvas = snapshotCanvasRef.current;
    if (!video || !canvas) return;

    setIsCapturing(true);

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    canvas.toBlob(async (blob) => {
      if (blob) {
        if (!begunRef.current) {
          const res = await fetch(`${apiBase}/candidate/begin_test`, { method: 'POST', credentials: 'include' }).catch(() => null);
          begunRef.current = Boolean(res?.ok);
        }
        const formData = new FormData();
        formData.append('file', blob, 'snapshot.png');
        try {
          const result = await preTestVerification(formData);
          if (result?.error) {
            toast.error(result?.error?.data?.detail ?? 'Photo verification failed. Please try again.');
            if(result?.error?.status=="401"){
              navigate('/unauthorized')
            }
          } else {
            setCapturedImage(URL.createObjectURL(blob));
            setSnapshotCaptured(true);
            toast.success('Photo verified successfully!');
          }
        } catch (err) {
          // toast.error('Photo verification failed. Please try again.');
        } finally {
          setIsCapturing(false);
        }
      } else {
        setIsCapturing(false);
      }
    }, 'image/png');
  };

  /* ----- timer: derived from real elapsed time, not decrements ----- */
  const clearTick = () => { if (tickRef.current) { clearInterval(tickRef.current); tickRef.current = null; } };

  const runTick = () => {
    clearTick();
    startedAtRef.current = performance.now();
    tickRef.current = setInterval(() => {
      const e = bankedRef.current + (performance.now() - startedAtRef.current) / 1000;
      elapsedRef.current = Math.min(e, MAX_SECONDS);
      setElapsed(elapsedRef.current);
      if (e >= MAX_SECONDS) stopFlowRef.current(true);
    }, 200);
  };

  const bankElapsed = () => {
    if (startedAtRef.current != null) {
      bankedRef.current += (performance.now() - startedAtRef.current) / 1000;
      startedAtRef.current = null;
    }
  };

  // Face / tab monitoring. Returns false when recording must not start.
  const startProctoring = async () => {
    if (!proctorRef.current) {
      proctorRef.current = createProctor({
        apiBase,
        onStatus: setProctorMessage,
        onDetect: (type, n) => {
          if (n) setViolationCount((c) => Math.max(c, n));
          showWarning(type, n ? `${WARNINGS[type]} (${Math.min(n, 3)}/3)` : WARNINGS[type]);
        },
        onAutoSubmit: (reason) => autoSubmitRef.current(reason),
      });
    }
    setProctorStarting(true);
    try {
      const { autoSubmitted } = await proctorRef.current.start(mediaStreamRef.current);
      return !autoSubmitted;
    } catch (e) {
      if (e instanceof CalibrationError) {
        toast.error(e.message);
        return false;
      }
      if (e?.name === 'ModelLoadError') {
        // Camera checks unavailable (e.g. blocked network): do not block the test.
        console.error('Face detection unavailable', e);
        toast('Camera checks are unavailable. Tab switching is still monitored.', { icon: 'ℹ️' });
        return true;
      }
      throw e;
    } finally {
      setProctorStarting(false);
      setProctorMessage('');
    }
  };

  const exitFullscreen = () => { if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); };

  // The server closed the test (3 violations): lock the UI and UPLOAD the recording.
  autoSubmitRef.current = async (reason) => {
    if (autoSubmittedRef.current) return;
    autoSubmittedRef.current = true;
    reasonRef.current = reason;
    toast.error('3rd violation: your test is being submitted.', RED_TOAST);
    setLockedReason(reason || 'Violation limit reached');
    setConfirmRetake(false);
    if (submittingRef.current) return; // a manual upload is already running
    const hasRecording = recording || lastBlobRef.current;
    const ready = lastBlobRef.current
      ? Promise.resolve(lastBlobRef.current)
      : new Promise((resolve) => { blobWaiterRef.current = resolve; });
    clearTick();
    proctorRef.current?.stop();
    stopRecording();
    stopRecognition();
    stopMicTest();
    stopAllTracks();
    exitFullscreen();
    if (!hasRecording) {
      proctorRef.current?.finish();
      navigate('/cheating', { replace: true, state: { reason } });
      return;
    }
    setStep(4);
    uploadVideo(await ready);
  };

  // After a refresh, ask the server where this session stands.
  useEffect(() => {
    fetch(`${apiBase}/candidate/proctoring/status`, { credentials: 'include' })
      .then((r) => (r.ok ? r.json() : null))
      .then((res) => {
        const d = res?.data;
        if (!d) return;
        setViolationCount(Math.max(d.tab_switch_count + d.fullscreen_exit_count, d.face_violation_count));
        if (d.auto_submitted) navigate('/cheating', { replace: true, state: { reason: d.auto_submit_reason } });
      })
      .catch(() => {});
  }, [navigate]);

  const startRecordingFlow = async () => {
    // Must run directly in the click, before any await. iPhone Safari has no page fullscreen.
    document.documentElement.requestFullscreen?.().catch(() => {});
    lastBlobRef.current = null;
    try {
      if (!mediaStreamRef.current) await attachStream();
      setTranscript(''); resetTranscript();
      bankedRef.current = 0; elapsedRef.current = 0; setElapsed(0);
      if (!(await startProctoring())) return;
      await startRecording();
      startRecognition();
      runTick();
    } catch {
      toast.error('Recording is not supported in this browser. Please use Google Chrome.');
    }
  };

  const goToRecording = () => {
    if (!snapshotCaptured) {
      toast.error('Please capture your photo first before proceeding.');
      return;
    }
    setIsCapturing(false);
    goTo(3);
  };

  const stopRecordingFlow = (auto = false) => {
    bankElapsed();
    clearTick();
    proctorRef.current?.stop(); // before leaving fullscreen
    exitFullscreen();
    setRecordedSeconds(Math.round(Math.min(bankedRef.current, MAX_SECONDS)));
    stopRecording();
    stopRecognition();
    stopMicTest();
    stopAllTracks();
    if (auto) toast('Time is up — your recording was stopped automatically.', { icon: '⏱️' });
    setStep(4);
  };
  stopFlowRef.current = stopRecordingFlow;

  const handlePause = () => { bankElapsed(); clearTick(); pauseRecording(); stopRecognition(); proctorRef.current?.suspendFace(true); };
  const handleResume = () => { resumeRecording(); startRecognition(); runTick(); proctorRef.current?.suspendFace(false); };

  /* ----- retake / upload ----- */
  const doRetake = () => {
    if (videoURL) URL.revokeObjectURL(videoURL);
    setVideoURL(null);
    setTranscript(''); resetTranscript();
    bankedRef.current = 0; elapsedRef.current = 0; setElapsed(0); setRecordedSeconds(0);
    setConfirmRetake(false);
    setStep(3);
  };

  const uploadVideo = async (arg) => {
    const blob = arg instanceof Blob ? arg : lastBlobRef.current;
    if (!blob || submittingRef.current) return;
    submittingRef.current = true;
    const file = new File([blob], blob.type === 'video/mp4' ? 'interview.mp4' : 'interview.webm', { type: blob.type });
    const formData = new FormData();
    formData.append('file', file);
    formData.append('candidate_session', candidateId);
    try {
      await proctorRef.current?.flush(); // save pending violation screenshots first
      const result = await uploadTest(formData);
      if (result?.error) {
        toast.error(result?.error?.data?.detail ?? 'Upload failed. Please try again.');
        submittingRef.current = false;
        return;
      }
      setSubmitted(true);
      proctorRef.current?.finish();
      toast.success('Video uploaded successfully!');
      setTimeout(() => navigate(autoSubmittedRef.current ? '/cheating' : '/test-success',
        { replace: true, state: { reason: reasonRef.current } }), 1500);
    } catch (err) {
      submittingRef.current = false;
      toast.error(err?.data?.detail ?? 'Something went wrong. Please try again.');
    }
  };

  // cleanup
  useEffect(() => () => { clearTick(); stopAllTracks(); stopMicTest(); stopRecognition(); proctorRef.current?.finish(); },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []);

  const goTo = (n) => { if (n !== 1 && n !== 2 && n !== 3) stopMicTest(); setStep(n); };
  const hasTranscript = Boolean(transcript?.trim());

  /* ---------- steps ---------- */

  const Instructions = (
    <Card className="p-6 sm:p-10">
      <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">Communication Skill Test</h1>
      <p className="mt-2 text-slate-600 max-w-xl">
        You will record a 2-minute video introducing yourself. It takes about five minutes, including a quick camera and microphone check.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl bg-slate-50 p-5">
          <h2 className="font-semibold text-slate-900">What to say</h2>
          <ul className="mt-3 space-y-2 text-sm text-slate-700 list-disc pl-5">
            <li>Your name and a short greeting</li>
            <li>Your educational background</li>
            <li>Your interests and key skills</li>
            <li>Your career goals</li>
          </ul>
        </div>
        <div className="rounded-xl bg-slate-50 p-5">
          <h2 className="font-semibold text-slate-900">Before you start</h2>
          <ul className="mt-3 space-y-2 text-sm text-slate-700 list-disc pl-5">
            <li>Sit in a quiet, well-lit room, with light in front of you</li>
            <li>Place the camera at eye level and keep your face visible</li>
            <li>Use a headset or external microphone if you have one</li>
            <li>Use Google Chrome</li>
            <li>Capture a photo of yourself before starting the test</li>
          </ul>
        </div>
      </div>

      <div className="mt-4 rounded-xl border border-indigo-100 bg-indigo-50 p-4 text-sm text-indigo-900">
        The recording stops automatically at 2:00. You can pause, and you can review and retake before you submit.
      </div>

      <div className="mt-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-900">
        <strong>⚠️ Important:</strong> Do not switch browser tabs during recording. Tab switching will be tracked, and 3 violations will result in automatic disqualification.
        <br />During recording your camera is monitored: keep your face visible, stay alone in the frame and look at the screen. Your face and eyes are analysed on your device, and a photo is saved for review when a violation occurs. By continuing you consent to this.
      </div>

      <div className="mt-8 flex justify-end">
        <PrimaryButton ref={tourButtonRef} onClick={() => goTo(1)} className="w-full sm:w-auto">Check my camera and microphone</PrimaryButton>
      </div>
    </Card>
  );

  const deviceReady = cameraState === 'live' && micTestPassed;

  const DeviceCheck = (
    <div className="grid gap-6 lg:grid-cols-5">
      <Card className="lg:col-span-3 p-4 sm:p-6">
        <div className="relative aspect-video rounded-xl overflow-hidden bg-slate-900">
          <video ref={setLocalVideo} autoPlay muted playsInline className="w-full h-full object-cover" />
          {cameraState !== 'live' && (
            <div className="absolute inset-0 grid place-items-center p-6 text-center text-slate-200 text-sm">
              {cameraState === 'loading' && 'Opening your camera…'}
              {cameraState === 'idle' && 'Waiting for camera access…'}
              {cameraState === 'error' && (
                <div className="max-w-sm">
                  <p>{deviceError}</p>
                  <button onClick={() => attachStream()} className="mt-4 px-4 py-2 rounded-lg bg-white text-slate-900 font-semibold text-sm">
                    Try again
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </Card>

      <Card className="lg:col-span-2 p-5 sm:p-6 flex flex-col">
        <h2 className="text-lg font-semibold text-slate-900">Device check</h2>

        <label className="mt-4 text-sm font-medium text-slate-700" htmlFor="cam">Camera</label>
        <select
          id="cam" value={camId} disabled={!devices.cams.length}
          onChange={(e) => { setCamId(e.target.value); switchDevice(e.target.value, micId); }}
          className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
        >
          {devices.cams.map((d, i) => <option key={d.deviceId} value={d.deviceId}>{d.label || `Camera ${i + 1}`}</option>)}
        </select>

        <label className="mt-4 text-sm font-medium text-slate-700" htmlFor="mic">Microphone</label>
        <select
          id="mic" value={micId} disabled={!devices.mics.length}
          onChange={(e) => { setMicId(e.target.value); switchDevice(camId, e.target.value); }}
          className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
        >
          {devices.mics.map((d, i) => <option key={d.deviceId} value={d.deviceId}>{d.label || `Microphone ${i + 1}`}</option>)}
        </select>

        <div className="mt-5">
          <div className="flex items-center justify-between text-sm">
            <span className="font-medium text-slate-700">Microphone level</span>
            <span
              className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                micTestPassed ? 'bg-emerald-100 text-emerald-700' : micTestActive ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-600'
              }`}
            >
              {micTestPassed ? 'Working' : micTestActive ? 'Listening…' : 'Not tested'}
            </span>
          </div>
          <div className="mt-2 h-2 rounded-full bg-slate-100 overflow-hidden">
            <div className="h-full bg-indigo-600 transition-[width] duration-100" style={{ width: `${micTestPassed && !micTestActive ? 100 : level}%` }} />
          </div>
          <canvas ref={canvasRef} width={400} height={64} className="mt-3 w-full rounded-lg bg-slate-50" />
          <p className="mt-2 text-xs text-slate-500">Press the test button and say a few words, such as your name.</p>
        </div>

        {deviceError && cameraState !== 'error' && <p className="mt-3 text-sm text-red-600">{deviceError}</p>}

        <div className="mt-auto pt-6 space-y-3">
          {!micTestPassed && (
            <SecondaryButton
              className="w-full"
              disabled={cameraState !== 'live'}
              onClick={() => (micTestActive ? stopMicTest() : startMic())}
            >
              {micTestActive ? 'Stop microphone test' : 'Test microphone'}
            </SecondaryButton>
          )}
          <PrimaryButton className="w-full" disabled={!deviceReady} onClick={() => goTo(2)}>
            Continue to Test
          </PrimaryButton>
          {!deviceReady && <p className="text-xs text-center text-slate-500">Camera on and a passed microphone test are required to continue.</p>}
        </div>
      </Card>
    </div>
  );

  const PhotoVerification = (
    <div className="grid gap-6 lg:grid-cols-5">
      <Card className="lg:col-span-3 p-4 sm:p-6">
        <div className="relative aspect-video rounded-xl overflow-hidden bg-slate-900">
          <video ref={setLocalVideo} autoPlay muted playsInline className="w-full h-full object-cover" />
          {cameraState !== 'live' && (
            <div className="absolute inset-0 grid place-items-center p-6 text-center text-slate-200 text-sm">
              {cameraState === 'loading' && 'Opening your camera…'}
              {cameraState === 'idle' && 'Waiting for camera access…'}
              {cameraState === 'error' && (
                <div className="max-w-sm">
                  <p>{deviceError}</p>
                  <button onClick={() => attachStream()} className="mt-4 px-4 py-2 rounded-lg bg-white text-slate-900 font-semibold text-sm">
                    Try again
                  </button>
                </div>
              )}
            </div>
          )}
          {capturedImage && (
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
              <img src={capturedImage} alt="Captured" className="w-full h-full object-contain" />
            </div>
          )}
        </div>
        <canvas ref={snapshotCanvasRef} className="hidden" />
      </Card>

      <Card className="lg:col-span-2 p-5 sm:p-6 flex flex-col">
        <h2 className="text-lg font-semibold text-slate-900">Photo Verification</h2>
        <p className="mt-2 text-sm text-slate-600">
          Please take a photo of yourself before starting the test. Make sure your face is clearly visible.
        </p>

        <div className="mt-auto pt-6 space-y-3">
          {!snapshotCaptured ? (
            <PrimaryButton
              className="w-full"
              disabled={cameraState !== 'live' || isCapturing}
              onClick={captureSnapshot}
            >
              {isCapturing ? (
                <span className="flex justify-center items-center">
                  <svg className="animate-spin h-4 w-4 mr-2 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Capturing...
                </span>
              ) : 'Capture Photo'}
            </PrimaryButton>
          ) : (
            <>
              <div className="rounded-lg bg-green-50 border border-green-200 p-4 text-sm text-green-800">
                ✓ Photo verified successfully
              </div>
              <PrimaryButton className="w-full" onClick={goToRecording}>
                Continue to Test
              </PrimaryButton>
              <SecondaryButton
                className="w-full"
                onClick={() => {
                  setCapturedImage(null);
                  setSnapshotCaptured(false);
                  setIsCapturing(false);
                }}
              >
                Retake photo
              </SecondaryButton>
            </>
          )}
          <SecondaryButton className="w-full" onClick={() => goTo(1)}>
            Back to device check
          </SecondaryButton>
        </div>
      </Card>
    </div>
  );

  const warn = recording && !paused && remaining <= WARN_SECONDS;

  const Record = (
    <div className="space-y-4">
      {/* compact status + timer bar */}
      <Card className="px-4 py-3 sm:px-5">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <span className="flex items-center gap-2 text-sm font-medium text-slate-700">
            <span
              className={`w-2.5 h-2.5 rounded-full ${
                recording && !paused ? 'bg-red-500 motion-safe:animate-pulse' : paused ? 'bg-amber-500' : 'bg-slate-300'
              }`}
            />
            {status}
          </span>

          <span
            role="timer"
            className={`px-2.5 py-0.5 rounded-lg text-sm font-semibold tabular-nums ${
              warn ? 'bg-amber-100 text-amber-800' : 'bg-slate-100 text-slate-800'
            }`}
          >
            {fmt(remaining)} <span className="font-normal text-slate-500">left</span>
          </span>

          <div className="flex-1 min-w-[120px] h-1.5 rounded-full bg-slate-100 overflow-hidden" aria-hidden="true">
            <div
              className={`h-full transition-[width] duration-200 ease-linear ${warn ? 'bg-amber-500' : 'bg-indigo-600'}`}
              style={{ width: `${(elapsed / MAX_SECONDS) * 100}%` }}
            />
          </div>

          {violationCount > 0 && (
            <span className={`px-2.5 py-0.5 rounded-lg text-xs font-semibold tabular-nums ${
              violationCount >= 2 ? 'bg-red-100 text-red-800' : 'bg-amber-100 text-amber-800'
            }`}>
              Violations: {violationCount}/3
            </span>
          )}

          {warn && <span className="text-xs sm:text-sm font-medium text-amber-700" role="status">Under 10 seconds left — wrap up.</span>}
        </div>
      </Card>

      <div className="grid gap-4 lg:grid-cols-12">
        {/* VIDEO — main focus */}
        <Card className="lg:col-span-7 p-3 sm:p-4">
          <div className="relative aspect-video rounded-xl overflow-hidden bg-slate-900">
            <video ref={setLocalVideo} autoPlay muted playsInline className="w-full h-full object-cover" />
            {cameraState !== 'live' && (
              <div className="absolute inset-0 grid place-items-center p-6 text-center text-slate-200 text-sm">
                {cameraState === 'error' ? deviceError : 'Opening your camera…'}
              </div>
            )}
            {recording && paused && (
              <div className="absolute inset-0 grid place-items-center bg-black/50 text-white text-lg font-semibold">Paused</div>
            )}
          </div>

          <div className="mt-3 flex flex-col sm:flex-row gap-3">
            {!recording ? (
              <>
                <PrimaryButton className="flex-1" disabled={cameraState !== 'live' || proctorStarting} onClick={startRecordingFlow}>
                  {proctorStarting ? (proctorMessage || 'Preparing camera checks…') : 'Start recording'}
                </PrimaryButton>
                <SecondaryButton onClick={() => goTo(2)}>Back to photo verification</SecondaryButton>
              </>
            ) : (
              <>
                <button
                  onClick={() => stopRecordingFlow(false)}
                  className="flex-1 px-5 py-3 rounded-xl bg-red-600 text-white text-sm font-semibold hover:bg-red-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
                >
                  Stop and review
                </button>
                <SecondaryButton onClick={paused ? handleResume : handlePause}>
                  {paused ? 'Resume' : 'Pause'}
                </SecondaryButton>
              </>
            )}
          </div>
        </Card>

        {/* TRANSCRIPT — second focus */}
        <Card className="lg:col-span-5 p-4 sm:p-5 flex flex-col">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-semibold text-slate-900">Live transcript</h3>
            <span className="text-xs text-slate-500">Gray text is still being processed</span>
          </div>

          <div className="mt-3 flex-1 min-h-[220px] lg:min-h-[320px] max-h-[60vh] overflow-auto rounded-xl bg-slate-50 p-4 text-base leading-relaxed text-slate-800">
            {transcript || interim ? (
              <p className="whitespace-pre-wrap">{transcript}<span className="text-slate-400"> {interim}</span></p>
            ) : (
              <p className="text-slate-400">Your words will appear here as you speak.</p>
            )}
          </div>

          <p className="mt-3 text-xs sm:text-sm text-slate-500">
            Cover: your name, education, interests and career goals.
          </p>
        </Card>
      </div>
    </div>
  );

  const Review = (
    <div className="grid gap-6 lg:grid-cols-5">
      <Card className="lg:col-span-3 p-4 sm:p-6">
        <div className="aspect-video rounded-xl overflow-hidden bg-slate-900">
          {videoURL ? (
            <video ref={reviewVideoRef} src={videoURL} controls playsInline className="w-full h-full object-contain" />
          ) : (
            <div className="h-full grid place-items-center text-slate-300 text-sm">Preparing your recording…</div>
          )}
        </div>
        <dl className="mt-4 grid grid-cols-3 gap-3 text-sm">
          <div className="rounded-lg bg-slate-50 p-3"><dt className="text-slate-500">Length</dt><dd className="font-semibold text-slate-900 tabular-nums">{fmt(recordedSeconds)}</dd></div>
          <div className="rounded-lg bg-slate-50 p-3"><dt className="text-slate-500">Size</dt><dd className="font-semibold text-slate-900">{recordedBlob ? `${(recordedBlob.size / 1048576).toFixed(1)} MB` : '—'}</dd></div>
          <div className="rounded-lg bg-slate-50 p-3"><dt className="text-slate-500">Status</dt><dd className="font-semibold text-slate-900">{submitted ? 'Submitted' : isLoading ? 'Uploading' : 'Ready to submit'}</dd></div>
        </dl>
      </Card>

      <div className="lg:col-span-2 space-y-4">
        <Card className="p-5 sm:p-6">
          <h3 className="font-semibold text-slate-900">Transcript</h3>
          {hasTranscript ? (
            <div className="mt-3 max-h-56 overflow-auto rounded-lg bg-slate-50 p-4 text-sm text-slate-800 whitespace-pre-wrap">{transcript}</div>
          ) : (
            <div className="mt-3 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
              No speech was detected in this recording. Play the video to check that your voice can be heard. If it can't, retake the recording.
            </div>
          )}
        </Card>

        <Card className="p-5 sm:p-6 space-y-3">
          <PrimaryButton className="w-full flex items-center justify-center gap-2" disabled={!videoURL || isLoading || submitted} onClick={uploadVideo}>
            {isLoading ? (
              <>
                <span className="w-4 h-4 rounded-full border-2 border-white/40 border-t-white motion-safe:animate-spin" />
                Uploading… keep this page open
              </>
            ) : submitted ? 'Submitted' : 'Submit video'}
          </PrimaryButton>
          {isLoading && (
            <div className="h-1.5 rounded-full bg-slate-100 overflow-hidden">
              <div className="h-full w-1/3 bg-indigo-600 rounded-full motion-safe:animate-[pulse_1.2s_ease-in-out_infinite]" />
            </div>
          )}
          <SecondaryButton className="w-full" disabled={isLoading || submitted || Boolean(lockedReason)} onClick={() => setConfirmRetake(true)}>
            Retake recording
          </SecondaryButton>
        </Card>
      </div>
    </div>
  );

  return (
    <>
      <Header />
      <main className="min-h-screen bg-slate-50 pt-24 pb-10 px-3 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <div className="mb-6 rounded-2xl bg-white border border-slate-200 px-4 sm:px-6 py-4">
            <Stepper current={step} />
          </div>

          <AnimatePresence mode="wait">
            <motion.div key={step} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }}>
              {step === 0 && Instructions}
              {step === 1 && DeviceCheck}
              {step === 2 && PhotoVerification}
              {step === 3 && Record}
              {step === 4 && Review}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      {confirmRetake && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-slate-900/50 p-4" role="dialog" aria-modal="true" aria-labelledby="retake-title">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <h2 id="retake-title" className="text-lg font-semibold text-slate-900">Discard this recording?</h2>
            <p className="mt-2 text-sm text-slate-600">Your current video and transcript will be deleted and the timer will reset to 02:00. This can't be undone.</p>
            <div className="mt-6 flex flex-col-reverse sm:flex-row sm:justify-end gap-3">
              <SecondaryButton onClick={() => setConfirmRetake(false)}>Keep recording</SecondaryButton>
              <button onClick={doRetake} className="px-5 py-3 rounded-xl bg-red-600 text-white text-sm font-semibold hover:bg-red-700">Discard and retake</button>
            </div>
          </div>
        </div>
      )}

      {showTourGuide && step === 0 && (
        <div className="fixed inset-0 z-50 bg-black/40 p-4">
          <div className="relative h-full max-w-6xl mx-auto">
            {/* Arrow pointing to button */}
            <div className="absolute bottom-24 right-4 sm:right-0 sm:bottom-28 transform translate-y-4">
              <svg className="w-8 h-8 text-indigo-600" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 4l-8 8h5v8h6v-8h5z" />
              </svg>
            </div>

            {/* Tour guide tooltip */}
            <div className="absolute bottom-32 right-4 sm:right-0 sm:bottom-36 max-w-xs sm:max-w-sm">
              <div className="bg-white rounded-2xl shadow-2xl p-5 border-2 border-indigo-500">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center shrink-0">
                    <span className="text-xl">👋</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-slate-900 text-lg">Welcome!</h3>
                    <p className="mt-2 text-sm text-slate-600">
                      Let's get started by checking your camera and microphone. Click the button below to begin.
                    </p>
                    <button
                      onClick={dismissTourGuide}
                      className="mt-4 w-full px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-semibold hover:bg-indigo-700 transition-colors"
                    >
                      Got it, let's start!
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}