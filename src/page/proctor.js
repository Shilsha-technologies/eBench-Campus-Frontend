// Camera + focus proctoring for the communication test (talks to /candidate/violations etc.).
// Face/eye detection uses MediaPipe Face Landmarker, loaded at runtime from the CDN below.
// To self-host, download the model and wasm files and change MODEL / CDN.
const CDN = 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.35';
const MODEL = 'https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task';

// Milliseconds a condition must persist before it is reported. Tune during the pilot.
export const RULES = { no_face: 5000, multiple_faces: 2000, head_turned: 4000,
  eyes_off_screen: 4000, eyes_closed: 4000, camera_blocked: 15000 };
const LIMITS = { yaw: 30, pitch: 20, gaze: 0.45, blink: 0.55, dark: 12 };

export class Sustained {
  constructor(hold, clearAfter = 1000, cooldown = 10000, repeat = 20000) {
    Object.assign(this, { hold, clearAfter, cooldown, repeat, since: null, lastTrue: 0, fired: null, cleared: true });
  }
  update(active, now) {
    if (!active) {
      if (this.since !== null && now - this.lastTrue > this.clearAfter) { this.since = null; this.cleared = true; }
      return false;
    }
    if (this.since === null) this.since = now;
    this.lastTrue = now;
    const wait = this.cleared ? this.cooldown : this.repeat;
    if (now - this.since < this.hold || (this.fired !== null && now - this.fired < wait)) return false;
    this.fired = now; this.cleared = false;
    return true;
  }
}

const newRules = () => Object.fromEntries(Object.entries(RULES).map(([k, v]) => [k, new Sustained(v)]));

const MAX_STRIKES = 3;
// Only these count, in one shared counter.
const COUNTED = ['tab_switch', 'fullscreen_exit', 'multiple_faces'];
const CHEATING = '3 violations detected. Your test was auto-submitted for cheating.';

export class CalibrationError extends Error {}
export class ModelLoadError extends Error {}

export function createProctor({ apiBase, onWarning, onAutoSubmit, onDetect, onStatus = () => {} }) {
  const video = Object.assign(document.createElement('video'), { muted: true, playsInline: true });
  const canvas = document.createElement('canvas');
  const probe = Object.assign(document.createElement('canvas'), { width: 32, height: 24 });
  let rules = newRules();
  let landmarker, loop, heartbeat, fsTimer, stream, base = null;
  let running = false, closed = false, faceSuspended = false, listening = false;
  let strikes = 0, strikeKey = 'proctor-strikes';
  const limitHit = () => strikes >= MAX_STRIKES;
  let lastTab = -1e9, queue = Promise.resolve();

  const request = (path, options = {}) => fetch(apiBase + path, { credentials: 'include', ...options });

  function autoSubmit(reason) {
    if (closed) return;
    closed = true;
    stop(); // heartbeat keeps running until finish(), i.e. after the upload
    onAutoSubmit?.(reason);
  }

  async function status() {
    const res = await request('/candidate/proctoring/status');
    if (!res.ok) throw new Error(`Proctoring status failed (${res.status})`);
    return (await res.json()).data;
  }

  function screenshot() {
    return new Promise((resolve) => {
      try {
        if (!video.videoWidth) return resolve(null);
        canvas.width = 480;
        canvas.height = Math.round((480 * video.videoHeight) / video.videoWidth);
        canvas.getContext('2d').drawImage(video, 0, 0, canvas.width, canvas.height);
        canvas.toBlob(resolve, 'image/jpeg', 0.7);
      } catch { resolve(null); }
    });
  }

  async function withRetry(send) {
    for (let attempt = 0; attempt < 5; attempt++) {
      try {
        const res = await send();
        if (res.status < 500) return res;
      } catch { /* offline: retry */ }
      await new Promise((r) => setTimeout(r, 1000 * 2 ** attempt));
    }
    return null;
  }

  function report(type, detail) {
    if (closed || limitHit()) return;
    const n = COUNTED.includes(type) ? ++strikes : 0; // 0 = warning only
    try { sessionStorage.setItem(strikeKey, String(strikes)); } catch { /* storage blocked */ }
    onDetect?.(type, n); // warn at once, even if the server call is slow or fails
    const image = screenshot(); // captured at the moment of the violation
    const body = JSON.stringify({ violation_type: type, detail, client_event_id: crypto.randomUUID() });
    queue = queue.then(async () => {
      const res = await withRetry(() => request('/candidate/violations', {
        method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json' }, body }));
      if (!res) return;
      if (res.status === 409) {
        const s = await status().catch(() => null);
        if (s?.auto_submitted) autoSubmit(s.auto_submit_reason || '');
        return;
      }
      if (res.status === 401 || res.status === 404) { finish(); return; } // session is gone
      if (!res.ok) return;
      const { data } = await res.json();
      const blob = await image;
      if (data.event_id && blob) {
        await withRetry(() => {
          const form = new FormData();
          form.append('file', blob, 'violation.jpg');
          return request(`/candidate/violations/${data.event_id}/screenshot`, { method: 'POST', body: form });
        });
      }
      if (data.auto_submitted) autoSubmit(CHEATING);
    }).catch((error) => console.error('Proctoring event failed', error))
      .then(() => { if (limitHit()) autoSubmit(CHEATING); });
  }

  const onVisibility = () => {
    if (document.hidden) { lastTab = performance.now(); report('tab_switch', 'Tab or window hidden'); }
  };
  const onFullscreen = () => {
    clearTimeout(fsTimer);
    if (document.fullscreenElement) return;
    // One action (e.g. Alt+Tab) must not count twice.
    fsTimer = setTimeout(() => {
      if (!document.hidden && performance.now() - lastTab > 1500) report('fullscreen_exit', 'Left fullscreen');
    }, 800);
  };

  function measure() {
    const result = landmarker.detectForVideo(video, performance.now());
    const count = result.faceLandmarks.length;
    if (count !== 1) return { count };
    const score = Object.fromEntries(result.faceBlendshapes[0].categories.map((c) => [c.categoryName, c.score]));
    const m = result.facialTransformationMatrixes[0].data; // column-major 4x4
    const deg = 180 / Math.PI;
    return {
      count,
      yaw: Math.atan2(m[8], m[10]) * deg,
      pitch: Math.asin(Math.max(-1, Math.min(1, -m[9]))) * deg,
      gx: (score.eyeLookOutLeft + score.eyeLookInRight - score.eyeLookInLeft - score.eyeLookOutRight) / 2,
      gy: (score.eyeLookUpLeft + score.eyeLookUpRight - score.eyeLookDownLeft - score.eyeLookDownRight) / 2,
      closed: score.eyeBlinkLeft > LIMITS.blink && score.eyeBlinkRight > LIMITS.blink,
    };
  }

  function cameraBlocked() {
    const track = stream.getVideoTracks()[0];
    if (!track || track.readyState === 'ended' || track.muted || !track.enabled) return true;
    const ctx = probe.getContext('2d', { willReadFrequently: true });
    ctx.drawImage(video, 0, 0, 32, 24);
    const px = ctx.getImageData(0, 0, 32, 24).data;
    let sum = 0;
    for (let i = 0; i < px.length; i += 4) sum += (px[i] + px[i + 1] + px[i + 2]) / 3;
    return sum / (px.length / 4) < LIMITS.dark;
  }

  function tick() {
    if (!running || faceSuspended || document.hidden) return;
    try {
      const now = performance.now();
      const check = (type, active) => { if (rules[type].update(active, now)) report(type); };
      const blocked = cameraBlocked();
      check('camera_blocked', blocked);
      if (blocked || video.readyState < 2) return;
      const f = measure();
      const one = f.count === 1;
      check('no_face', f.count === 0);
      check('multiple_faces', f.count > 1);
      check('head_turned', one && (Math.abs(f.yaw - base.yaw) > LIMITS.yaw || Math.abs(f.pitch - base.pitch) > LIMITS.pitch));
      check('eyes_closed', one && f.closed);
      check('eyes_off_screen', one && !f.closed &&
        (Math.abs(f.gx - base.gx) > LIMITS.gaze || Math.abs(f.gy - base.gy) > LIMITS.gaze));
    } catch (error) { console.error('Face check failed', error); }
  }

  async function calibrate() {
    onStatus('Look at the centre of the screen…');
    const samples = [], end = performance.now() + 30000;
    while (samples.length < 15) {
      if (performance.now() > end) throw new CalibrationError('We could not see your face. Check the lighting and camera angle, then try again.');
      const f = measure();
      if (f.count === 1 && !f.closed) samples.push(f);
      await new Promise((r) => setTimeout(r, 200));
    }
    const median = (k) => samples.map((s) => s[k]).sort((a, b) => a - b)[7];
    base = { yaw: median('yaw'), pitch: median('pitch'), gx: median('gx'), gy: median('gy') };
  }

  async function loadModel() {
    if (landmarker) return;
    try {
      const { FaceLandmarker, FilesetResolver } = await import(/* @vite-ignore */ `${CDN}/vision_bundle.mjs`);
      const files = await FilesetResolver.forVisionTasks(`${CDN}/wasm`);
      landmarker = await FaceLandmarker.createFromOptions(files, {
        baseOptions: { modelAssetPath: MODEL }, runningMode: 'VIDEO', numFaces: 3,
        outputFaceBlendshapes: true, outputFacialTransformationMatrixes: true,
      });
    } catch (error) {
      throw new ModelLoadError(error?.message || 'Could not load the face detection model');
    }
  }

  // Start (or restart after a retake) monitoring for this camera stream.
  // Returns { autoSubmitted } and throws CalibrationError / ModelLoadError.
  async function start(cameraStream) {
    stream = cameraStream;
    video.srcObject = stream;
    await video.play();
    const state = await status();
    if (state.auto_submitted) { autoSubmit(state.auto_submit_reason || ''); return { autoSubmitted: true }; }
    closed = false; faceSuspended = false; rules = newRules();
    strikeKey = `proctor-strikes-${state.session_id}`;
    let saved = 0;
    try { saved = Number(sessionStorage.getItem(strikeKey)) || 0; } catch { /* storage blocked */ }
    strikes = Math.max(strikes, saved, state.tab_switch_count + state.fullscreen_exit_count);
    if (limitHit()) { autoSubmit(CHEATING); return { autoSubmitted: true }; }
    if (state.face_checks_enabled) {
      onStatus('Loading camera checks…');
      await loadModel();
      await calibrate();
    }
    await request('/candidate/proctoring/consent', { method: 'POST' });
    if (!heartbeat) {
      const beat = () => request('/candidate/proctoring/heartbeat', { method: 'POST' }).catch(() => {});
      beat();
      heartbeat = setInterval(beat, 30000);
    }
    if (!listening) {
      document.addEventListener('visibilitychange', onVisibility);
      document.addEventListener('fullscreenchange', onFullscreen);
      listening = true;
    }
    running = true;
    clearInterval(loop);
    if (state.face_checks_enabled) loop = setInterval(tick, 200);
    return { autoSubmitted: false };
  }

  // Pause the camera rules (e.g. while recording is paused). Tab rules stay on.
  function suspendFace(flag) { faceSuspended = flag; if (!flag) rules = newRules(); }

  // Stop detecting. The heartbeat continues until finish() so the review/upload time is covered.
  function stop() {
    running = false;
    clearInterval(loop);
    clearTimeout(fsTimer);
    if (listening) {
      document.removeEventListener('visibilitychange', onVisibility);
      document.removeEventListener('fullscreenchange', onFullscreen);
      listening = false;
    }
  }
  // Wait for pending events and screenshots. Call BEFORE uploading the recording.
  const flush = (ms = 8000) => Promise.race([queue, new Promise((r) => setTimeout(r, ms))]);
  // Call after upload or when leaving the page. Does not stop the camera stream.
  function finish() {
    stop();
    clearInterval(heartbeat); heartbeat = null;
    landmarker?.close(); landmarker = null;
  }

  return { start, stop, suspendFace, flush, finish };
}