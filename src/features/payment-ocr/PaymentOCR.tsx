import React, { useState, useCallback, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useAuth } from "./AuthContext";
import {
  ArrowLeft,
  CreditCard,
  FileText,
  Upload,
  Search,
  AlertCircle,
  Clock,
  Barcode,
  Banknote,
  Building2,
  Calendar,
  MapPin,
  Eye,
  EyeOff,
  Copy,
  Download,
  ArrowRight,
  Sparkles,
  Loader2,
  Wifi,
  WifiOff,
  CheckCircle,
  XCircle,
  RotateCcw,
  LogOut,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";

const API_BASE = "/api/payment-ocr";
// WebSocket: use proxied path in dev (via Vite proxy with ws: true), direct in prod
const WS_BASE = import.meta.env.DEV ? "" : import.meta.env.VITE_WS_BASE_URL;

const MAX_FILES = 10;

type ItemStatus = "queued" | "processing" | "done" | "error";

type OcrItem = {
  uploadId: string;
  backendItemId: string | null;
  file: File;
  previewUrl: string;
  status: ItemStatus;
  progress: number;
  result: any | null;
  error: string | null;
};

type JobStatus = "pending" | "queued" | "processing" | "completed" | "failed";

type JobData = {
  jobId: string;
  status: JobStatus;
  total: number;
  completed: number;
  failed: number;
  progressPercent: number;
  items: Array<{
    id: string;
    filename: string;
    status: string;
    progress: number;
    error: string | null;
    result?: any;
  }>;
  createdAt: string;
  startedAt: string | null;
  completedAt: string | null;
};

// Backend sends snake_case (job_id, progress_percent, created_at...).
// Normalize to the camelCase shape the UI expects.
const normalizeJob = (raw: any): JobData => ({
  jobId: raw.jobId ?? raw.job_id,
  status: raw.status,
  total: raw.total ?? 0,
  completed: raw.completed ?? 0,
  failed: raw.failed ?? 0,
  progressPercent: raw.progressPercent ?? raw.progress_percent ?? 0,
  items: raw.items ?? [],
  createdAt: raw.createdAt ?? raw.created_at ?? "",
  startedAt: raw.startedAt ?? raw.started_at ?? null,
  completedAt: raw.completedAt ?? raw.completed_at ?? null,
});

// ─── IndexedDB persistence (files can't go in localStorage) ──────────────
const DB_NAME = "payment-ocr";
const STORE = "state";
const DB_KEY = "current";

function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      req.result.createObjectStore(STORE);
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function idbSave(state: unknown): Promise<void> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, "readwrite");
    tx.objectStore(STORE).put(state, DB_KEY);
    tx.oncomplete = () => { db.close(); resolve(); };
    tx.onerror = () => { db.close(); reject(tx.error); };
  });
}

async function idbLoad(): Promise<any | null> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, "readonly");
    const req = tx.objectStore(STORE).get(DB_KEY);
    req.onsuccess = () => { db.close(); resolve(req.result ?? null); };
    req.onerror = () => { db.close(); reject(req.error); };
  });
}

async function idbClear(): Promise<void> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, "readwrite");
    tx.objectStore(STORE).delete(DB_KEY);
    tx.oncomplete = () => { db.close(); resolve(); };
    tx.onerror = () => { db.close(); reject(tx.error); };
  });
}

const generateBatchId = () => {
  const ts = Date.now().toString(36);
  const rand = Math.random().toString(36).slice(2, 8);
  return `BATCH-${ts}-${rand}`;
};

const generateUploadId = () => {
  const ts = Date.now().toString(36);
  const rand = Math.random().toString(36).slice(2, 8);
  return `UP-${ts}-${rand}`;
};

const statusLabel = (s: ItemStatus) => {
  switch (s) {
    case "queued": return "Queued";
    case "processing": return "Processing";
    case "done": return "Done";
    case "error": return "Error";
    default: return s;
  }
};

const statusVariant = (s: ItemStatus) => {
  switch (s) {
    case "done": return "default";
    case "error": return "destructive";
    case "processing": return "secondary";
    default: return "outline";
  }
};

const jobStatusLabel = (s: JobStatus) => {
  switch (s) {
    case "pending": return "Pending";
    case "queued": return "Queued";
    case "processing": return "Processing";
    case "completed": return "Completed";
    case "failed": return "Failed";
    default: return s;
  }
};

const PaymentOCR: React.FC = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [items, setItems] = useState<OcrItem[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [showSensitive, setShowSensitive] = useState(false);
  const [activeTab, setActiveTab] = useState<string>("queue");
  const [jobData, setJobData] = useState<JobData | null>(null);
  const [wsConnected, setWsConnected] = useState(false);
  const [wsError, setWsError] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);
  const [credits, setCredits] = useState<number | null>(null);
  const submittingRef = useRef(false);
  const abortRef = useRef<AbortController | null>(null);
  const wsRef = useRef<WebSocket | null>(null);
  const pollIntervalRef = useRef<ReturnType<typeof setInterval>>();
  const heartbeatIntervalRef = useRef<ReturnType<typeof setInterval>>();
  const reconnectTimeoutRef = useRef<ReturnType<typeof setTimeout>>();
  const reconnectAttempts = useRef(0);
  const jobStatusRef = useRef<JobStatus | null>(null);

  const doneItems = items.filter((i) => i.status === "done");
  const processingItems = items.filter((i) => i.status === "processing");
  const queuedItems = items.filter((i) => i.status === "queued");
  const errorItems = items.filter((i) => i.status === "error");
  const total = items.length;
  const completedCount = doneItems.length + errorItems.length;

  // Keep a ref mirror of job status for use inside WebSocket handlers,
  // whose closures capture stale state from connection time.
  useEffect(() => {
    jobStatusRef.current = jobData?.status ?? null;
  }, [jobData?.status]);

  const cleanup = useCallback(() => {
    if (wsRef.current) {
      wsRef.current.onclose = null;
      wsRef.current.close();
      wsRef.current = null;
    }
    if (pollIntervalRef.current) {
      clearInterval(pollIntervalRef.current);
      pollIntervalRef.current = null;
    }
    if (heartbeatIntervalRef.current) {
      clearInterval(heartbeatIntervalRef.current);
      heartbeatIntervalRef.current = null;
    }
    if (reconnectTimeoutRef.current) {
      clearTimeout(reconnectTimeoutRef.current);
      reconnectTimeoutRef.current = null;
    }
    setWsConnected(false);
  }, []);

  const connectWebSocket = useCallback((jobId: string) => {
    if (wsRef.current?.readyState === WebSocket.OPEN || wsRef.current?.readyState === WebSocket.CONNECTING) return;

    // In dev: use proxied path /api/payment-ocr/ws/... (via Vite proxy with ws: true)
    // In prod: use direct wss:// URL from VITE_WS_BASE_URL
    const wsUrl = WS_BASE
      ? `${WS_BASE}/ws/${jobId}`
      : `${API_BASE}/ws/${jobId}`;
    console.log("[WS] Connecting to", wsUrl);
    
    const ws = new WebSocket(wsUrl);
    wsRef.current = ws;

    ws.onopen = () => {
      console.log("[WS] Connected");
      setWsConnected(true);
      setWsError(null);
      reconnectAttempts.current = 0;
      // Polling intentionally keeps running as a safety net: Render's
      // proxy often drops idle WebSockets after ~100s, and polling
      // through the HTTP proxy always recovers progress + results.
      // Start heartbeat
      wsRef.current = ws;
      heartbeatIntervalRef.current = setInterval(() => {
        if (ws.readyState === WebSocket.OPEN) {
          ws.send(JSON.stringify({ type: "ping" }));
        }
      }, 15000);
    };

    ws.onmessage = (event) => {
      try {
        const data: JobData = normalizeJob(JSON.parse(event.data));
        setJobData(data);
        updateItemsFromJob(data);
        if (data.status === "completed" || data.status === "failed") {
          setIsProcessing(false);
          cleanup();
          fetchCredits(); // Refresh credits after job completes
        }
      } catch (e) {
        console.error("[WS] Parse error:", e);
      }
    };

    ws.onerror = (err) => {
      console.error("[WS] Error:", err);
      setWsError("WebSocket connection failed");
    };

    ws.onclose = (event) => {
      console.log("[WS] Closed:", event.code, event.reason);
      setWsConnected(false);
      wsRef.current = null;
      if (heartbeatIntervalRef.current) {
        clearInterval(heartbeatIntervalRef.current);
        heartbeatIntervalRef.current = null;
      }
      
      // Use the ref, not the `jobData` closure: this handler was created
      // before the first job update arrived, so `jobData` here is stale
      // (usually null) and the old check silently skipped reconnection.
      if (jobStatusRef.current !== "completed" && jobStatusRef.current !== "failed") {
        scheduleReconnect(jobId);
      }
    };
  }, [jobData?.status]);

  const scheduleReconnect = useCallback((jobId: string) => {
    if (reconnectAttempts.current >= 5) {
      setWsError("Max reconnection attempts reached. Using HTTP polling.");
      startPolling(jobId);
      return;
    }
    
    const delay = Math.min(1000 * Math.pow(2, reconnectAttempts.current), 30000);
    reconnectAttempts.current++;
    console.log(`[WS] Reconnecting in ${delay}ms (attempt ${reconnectAttempts.current})`);
    
    reconnectTimeoutRef.current = setTimeout(() => {
      connectWebSocket(jobId);
    }, delay);
  }, [connectWebSocket]);

  const startPolling = useCallback((jobId: string) => {
    if (pollIntervalRef.current) return;
    
    const poll = async () => {
      try {
        const res = await fetch(`${API_BASE}/jobs/${jobId}`, {
          credentials: 'include',
        });
        if (res.ok) {
          const data: JobData = normalizeJob(await res.json());
          setJobData(data);
          updateItemsFromJob(data);
          
          if (data.status === "completed" || data.status === "failed") {
            setIsProcessing(false);
            cleanup();
            fetchCredits(); // Refresh credits after job completes
          }
        } else if (res.status === 404) {
          // Backend jobs are in-memory: a Render restart loses them.
          setWsError("Job not found on server (it may have restarted). Please retry.");
          setIsProcessing(false);
          cleanup();
          setItems((prev) => prev.map((i) =>
            i.status === "processing"
              ? { ...i, status: "error", error: "Job lost on server (restart). Please retry." }
              : i
          ));
        }
      } catch (e) {
        console.error("[Poll] Error:", e);
      }
    };
    
    poll();
    pollIntervalRef.current = setInterval(poll, 2000);
  }, []);

  const updateItemsFromJob = useCallback((job: JobData) => {
    setItems((prev) => prev.map((item) => {
      // Match by backend id first; fall back to filename so results still
      // map even if the id scheme ever mismatches between server and client.
      const jobItem =
        job.items.find((ji) => ji.id === item.backendItemId) ??
        job.items.find((ji) => ji.filename === item.file.name);
      if (!jobItem) return item;

      const newStatus: ItemStatus =
        jobItem.status === "done" ? "done" :
        jobItem.status === "error" ? "error" :
        jobItem.status === "processing" ? "processing" : "queued";

      return {
        ...item,
        status: newStatus,
        progress: jobItem.progress,
        result: jobItem.result ?? item.result,
        error: jobItem.error ?? item.error,
      };
    }));
  }, []);

  const handleFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []).slice(0, MAX_FILES);
    if (files.length === 0) return;
    const next: OcrItem[] = files.map((file) => ({
      uploadId: generateUploadId(),
      backendItemId: null,
      file,
      previewUrl: URL.createObjectURL(file),
      status: "queued",
      progress: 0,
      result: null,
      error: null,
    }));
    setItems((prev) => [...prev, ...next]);
    setActiveTab("queue");
    e.target.value = "";
  }, []);

  const removeItem = useCallback((uploadId: string) => {
    setItems((prev) => {
      const target = prev.find((i) => i.uploadId === uploadId);
      if (target?.previewUrl) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((i) => i.uploadId !== uploadId);
    });
  }, []);

  const clearAll = useCallback(() => {
    items.forEach((i) => {
      if (i.previewUrl) URL.revokeObjectURL(i.previewUrl);
    });
    setItems([]);
    setIsProcessing(false);
    setJobData(null);
    cleanup();
    abortRef.current = null;
    idbClear().catch((e) => console.error("[IDB] Clear failed:", e));
  }, [items, cleanup]);

  const createJob = useCallback(async () => {
    const queue = items.filter((i) => i.status === "queued");
    if (queue.length === 0) return;

    const formData = new FormData();
    const batchId = generateBatchId();
    const uploadIds = [batchId, ...queue.map((i) => i.uploadId)];
    
    queue.forEach((item) => {
      formData.append("files", item.file);
    });
    formData.append("upload_ids", JSON.stringify(uploadIds));

    try {
      const res = await fetch(`${API_BASE}/jobs`, {
        method: "POST",
        body: formData,
        credentials: 'include',
      });
      
      if (!res.ok) {
        const err = await res.json().catch(() => ({ detail: `HTTP ${res.status}` }));
        throw new Error(err.detail ?? `HTTP ${res.status}`);
      }
      
      const data = await res.json();
      console.log("[Job] Created:", data.job_id);
      // Seed jobData immediately so jobId is defined for WS/reconnect.
      setJobData(normalizeJob({ ...data, status: data.status ?? "queued", total: data.total ?? queue.length }));
      
      setItems((prev) => prev.map((item) => {
        const idx = queue.findIndex((q) => q.uploadId === item.uploadId);
        if (idx >= 0) {
          return { ...item, backendItemId: uploadIds[idx + 1] };
        }
        return item;
      }));
      
      connectWebSocket(data.job_id);
      // Always poll in parallel with the WebSocket: if the socket drops
      // (Render proxy timeouts are common), polling still delivers
      // progress and the final results through the HTTP proxy.
      startPolling(data.job_id);
      // Credits deducted at job start on backend; refresh immediately
      fetchCredits();
      
    } catch (err) {
      console.error("[Job] Create failed:", err);
      setItems((prev) => prev.map((item) => 
        queue.some((q) => q.uploadId === item.uploadId)
          ? { ...item, status: "error", error: err instanceof Error ? err.message : "Failed to create job" }
          : item
      ));
    }
  }, [items, connectWebSocket, startPolling]);

  const processQueue = useCallback(async () => {
    // Synchronous guard: prevents double-submit (state is async, two rapid
    // clicks would both pass an isProcessing check and create two jobs).
    if (submittingRef.current) return;
    const queue = items.filter((i) => i.status === "queued");
    if (queue.length === 0) return;

    submittingRef.current = true;
    setIsProcessing(true);
    abortRef.current = new AbortController();
    try {
      await createJob();
    } finally {
      submittingRef.current = false;
    }
  }, [items, createJob]);

  const stopProcessing = useCallback(() => {
    abortRef.current?.abort();
    submittingRef.current = false;
    cleanup();
    setIsProcessing(false);
    setItems((prev) => prev.map((i) => i.status === "processing" ? { ...i, status: "queued", error: null } : i));
  }, [cleanup]);

  const retryFailed = useCallback(() => {
    const failed = items.filter((i) => i.status === "error");
    if (failed.length === 0) return;
    
    setItems((prev) => prev.map((i) => 
      i.status === "error" ? { ...i, status: "queued", error: null, progress: 0 } : i
    ));
  }, [items]);

  const downloadIndividual = useCallback((item: OcrItem) => {
    if (!item.result) return;
    const data = item.result?.result ?? item.result;
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `mirage-ocr-${item.uploadId}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }, []);

  const downloadAll = useCallback(() => {
    const payload = items.map((i) => ({
      upload_id: i.uploadId,
      filename: i.file.name,
      status: i.status,
      result: i.result?.result ?? i.result ?? null,
      error: i.error ?? null,
    }));
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "mirage-vision-ocr-results.json";
    a.click();
    URL.revokeObjectURL(url);
  }, [items]);

  const copyJson = useCallback((json: any) => {
    navigator.clipboard.writeText(JSON.stringify(json, null, 2));
  }, []);

  // Load persisted state on mount (files survive refresh via IndexedDB)
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const saved = await idbLoad();
        if (cancelled || !saved) { setHydrated(true); return; }
        const restoredItems: OcrItem[] = (saved.items ?? []).map((it: any) => ({
          ...it,
          file: it.file,
          previewUrl: it.file ? URL.createObjectURL(it.file) : "",
        }));
        setItems(restoredItems);
        if (saved.jobData) {
          setJobData(saved.jobData);
          const active = saved.jobData.status === "processing" || saved.jobData.status === "queued";
          if (active) {
            setIsProcessing(true);
            connectWebSocket(saved.jobData.jobId);
            startPolling(saved.jobData.jobId);
          }
        }
      } catch (e) {
        console.error("[IDB] Load failed:", e);
      } finally {
        if (!cancelled) setHydrated(true);
      }
    })();
    return () => { cancelled = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Persist state whenever it changes (after hydration)
  useEffect(() => {
    if (!hydrated) return;
    const persist = () => {
      const serializable = items.map(({ previewUrl, ...rest }) => rest);
      idbSave({ items: serializable, jobData }).catch((e) =>
        console.error("[IDB] Save failed:", e)
      );
    };
    persist();
    return () => {
      // revoke recreated preview URLs on unmount handled by cleanup effect
    };
  }, [items, jobData, hydrated]);

  // Fetch user credits when authenticated
  const fetchCredits = useCallback(async () => {
    if (!user) { setCredits(null); return; }
    try {
      const res = await fetch(`${API_BASE}/credits/me`, {
        credentials: 'include',
      });
      if (res.ok) {
        const data = await res.json();
        setCredits(data.current_balance ?? 0);
      }
    } catch (e) {
      console.error("[Credits] Fetch failed:", e);
    }
  }, [user]);

  // Fetch user credits when authenticated
  useEffect(() => {
    fetchCredits();
  }, [fetchCredits]);

  // Keep-alive: prevent Render free tier from sleeping during long jobs.
  // Render spins down after ~15 min of no inbound traffic; a single blocking
  // inference can stall WS/poll, so ping /health on a timer while a job is active.
  useEffect(() => {
    if (!isProcessing) return;
    const ping = () => {
      fetch(`${API_BASE}/health`, { 
        cache: "no-store",
        credentials: 'include',
      }).catch(() => {});
    };
    const id = setInterval(ping, 4 * 60 * 1000);
    ping();
    return () => clearInterval(id);
  }, [isProcessing]);

  useEffect(() => {
    return () => {
      cleanup();
      items.forEach((i) => {
        if (i.previewUrl) URL.revokeObjectURL(i.previewUrl);
      });
    };
  }, [cleanup]);

  const jobProgress = jobData ? jobData.progressPercent : (total > 0 ? Math.round((completedCount / total) * 100) : 0);
  const isJobActive = jobData ? (jobData.status === "processing" || jobData.status === "queued") : isProcessing;

  return (
    <div className="min-h-screen bg-[#030712] text-slate-200 selection:bg-blue-500/30">
      <motion.button
        onClick={() => navigate(-1)}
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="fixed top-6 left-6 z-[100] p-3 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl text-slate-200 hover:text-white hover:bg-white/10 transition-all shadow-lg hover:shadow-xl pointer-events-auto"
        aria-label="Go back"
      >
        <ArrowLeft className="w-5 h-5" />
      </motion.button>

      <section className="px-6 pt-20 pb-12">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 backdrop-blur-sm mb-4">
                <Sparkles className="w-4 h-4" />
                <span className="text-sm font-medium">Mirage Vision OCR</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-3 text-white">
                Payment Receipt OCR
              </h1>
              <p className="text-slate-400 text-lg max-w-xl">
                Upload up to {MAX_FILES} payment images. Processed asynchronously via
                <span className="text-blue-400 font-medium"> /jobs </span> with real-time WebSocket progress.
              </p>
            </div>
            {/* User info & credits */}
            {user && (
              <div className="flex items-center gap-4 ml-auto">
                <div className="flex items-center gap-3 px-4 py-2 bg-slate-900/50 border border-slate-800 rounded-xl cursor-pointer hover:border-blue-500/50 hover:bg-blue-500/10 transition-all"
                     onClick={(e) => { e.preventDefault(); e.stopPropagation(); console.log('[PaymentOCR] Navigating to /credits'); navigate('/credits'); }}
                     title="Click to purchase credits">
                  <div className="flex items-center gap-2 text-slate-300">
                    <span className="text-xs font-medium text-slate-400">Credits:</span>
                    <span className="font-bold text-emerald-400 text-lg">
                      {credits !== null ? credits : '—'}
                    </span>
                    <CreditCard className="w-4 h-4 text-blue-400 opacity-50 hover:opacity-100 transition-opacity" />
                  </div>
                </div>
                <div className="flex items-center gap-2 px-3 py-2 bg-slate-900/50 border border-slate-800 rounded-xl">
                  <span className="text-sm font-medium text-white">{user.full_name}</span>
                  <span className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-white font-semibold text-sm">
                    {user.full_name.charAt(0).toUpperCase()}
                  </span>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={logout}
                  className="text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-colors"
                  title="Logout"
                >
                  <LogOut className="w-4 h-4" />
                </Button>
              </div>
            )}
          </div>

          <Tabs defaultValue="queue" onValueChange={(value) => setActiveTab(value)} className="w-full">
            <div className="mb-8">
              <TabsList className="flex gap-2 bg-slate-900/50 border border-slate-800 rounded-2xl p-2">
                <TabsTrigger
                  value="queue"
                  className="flex items-center gap-2 px-5 py-3 text-sm font-medium whitespace-nowrap data-[state=active]:bg-blue-600 data-[state=active]:text-white data-[state=active]:shadow-lg"
                >
                  <Upload className="w-4 h-4" />
                  <span className="hidden sm:inline">Upload &amp; Queue</span>
                </TabsTrigger>
                <TabsTrigger
                  value="results"
                  disabled={doneItems.length === 0}
                  className="flex items-center gap-2 px-5 py-3 text-sm font-medium whitespace-nowrap data-[state=active]:bg-blue-600 data-[state=active]:text-white data-[state=active]:shadow-lg"
                >
                  <FileText className="w-4 h-4" />
                  <span className="hidden sm:inline">Extracted Results</span>
                </TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="queue" className="space-y-8 pt-6">
              <div className="grid md:grid-cols-12 gap-6">
                <div className="md:col-span-7 lg:col-span-8">
                  <Card className="bg-slate-900/30 border border-slate-800 rounded-3xl p-8">
                    <CardHeader className="pb-4">
                      <CardTitle className="flex items-center gap-2 text-white">
                        <Upload className="w-5 h-5" /> Select Payment Images
                      </CardTitle>
                      <CardDescription className="text-slate-400">
                        Choose up to {MAX_FILES} images (PNG, JPG, WEBP, PDF). Each receives a unique upload ID.
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-col items-center justify-center min-h-[300px] rounded-2xl border-2 border-dashed border-slate-700/50 bg-slate-900/50 hover:border-blue-500/50 hover:bg-slate-800/50 transition-colors relative group">
                        {items.length === 0 ? (
                          <>
                            <input
                              type="file"
                              accept="image/*,.pdf"
                              multiple
                              onChange={handleFileChange}
                              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                            />
                            <Upload className="w-10 h-10 text-slate-500 group-hover:text-blue-400 transition-colors mb-4" />
                            <p className="text-slate-300 mb-2">Click to upload receipts</p>
                            <p className="text-sm text-slate-400">PNG, JPG, WEBP, PDF (max 10 images)</p>
                          </>
                        ) : (
                          <div className="flex flex-col items-center text-center px-4 py-6 w-full">
                            <p className="text-sm text-slate-300 mb-4">{items.length} image{items.length > 1 ? "s" : ""} queued</p>
                            
                            {isJobActive && jobData && (
                              <div className="w-full max-w-md mb-6">
                                <div className="flex items-center justify-between text-sm mb-2">
                                  <span className="text-slate-300">{jobStatusLabel(jobData.status)}</span>
                                  <span className="font-mono text-blue-400">{jobData.progressPercent}%</span>
                                </div>
                                <Progress value={jobData.progressPercent} className="h-3" />
                                <p className="text-xs text-slate-400 mt-2 text-right">
                                  {jobData.completed}/{jobData.total} completed
                                  {jobData.failed > 0 && <span className="text-rose-400 ml-2">· {jobData.failed} failed</span>}
                                </p>
                              </div>
                            )}

                            <div className="flex flex-wrap items-center justify-center gap-3">
                              <Button
                                onClick={processQueue}
                                disabled={isProcessing || queuedItems.length === 0}
                                className="bg-blue-600 hover:bg-blue-500 text-white font-semibold shadow-[0_0_20px_rgba(59,130,246,0.35)]"
                              >
                                {isProcessing ? (
                                  <>
                                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                    Submitting Job...
                                  </>
                                ) : isJobActive ? (
                                  <>
                                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                    Processing...
                                  </>
                                ) : (
                                  <>
                                    <Search className="w-4 h-4 mr-2" />
                                    Start OCR Processing
                                  </>
                                )}
                              </Button>

                              {isJobActive && (
                                <Button
                                  onClick={stopProcessing}
                                  variant="outline"
                                >
                                  <RotateCcw className="w-4 h-4 mr-2" />
                                  Stop
                                </Button>
                              )}

                              {errorItems.length > 0 && !isJobActive && (
                                <Button
                                  onClick={retryFailed}
                                  variant="outline"
                                >
                                  <RotateCcw className="w-4 h-4 mr-2" />
                                  Retry Failed ({errorItems.length})
                                </Button>
                              )}
                            </div>

                            <div className="flex items-center gap-2 mt-4">
                              <label className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:bg-white/10 transition-all text-xs font-semibold cursor-pointer">
                                <Upload className="w-3.5 h-3.5" />
                                Add More
                                <input
                                  type="file"
                                  accept="image/*,.pdf"
                                  multiple
                                  onChange={handleFileChange}
                                  className="hidden"
                                />
                              </label>
                              <Button onClick={clearAll} variant="outline" className="text-xs px-3 py-1.5">
                                Clear All
                              </Button>
                            </div>
                            
                            <div className="flex items-center gap-3 mt-4 text-sm">
                              <span className={`${wsConnected ? "text-emerald-400" : "text-rose-400"} flex items-center gap-1`}>
                                {wsConnected ? <Wifi className="w-3.5 h-3.5" /> : <WifiOff className="w-3.5 h-3.5" />}
                                {wsConnected ? "WebSocket Connected" : "WebSocket Disconnected"}
                              </span>
                              {wsError && (
                                <span className="text-rose-400 text-xs">{wsError}</span>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <div className="md:col-span-5 lg:col-span-4">
                  <Card className="bg-slate-900/30 border border-slate-800 rounded-3xl p-6">
                    <CardHeader>
                      <CardTitle className="text-white">Batch Status</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-slate-400">Total</span>
                        <span className="text-sm font-mono text-white">{total}</span>
                      </div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-slate-400">Queued</span>
                        <span className="text-sm font-mono text-slate-300">{queuedItems.length}</span>
                      </div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-slate-400">Processing</span>
                        <span className="text-sm font-mono text-blue-400">{processingItems.length}</span>
                      </div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-slate-400">Completed</span>
                        <span className="text-sm font-mono text-emerald-400">{doneItems.length}</span>
                      </div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-slate-400">Failed</span>
                        <span className="text-sm font-mono text-rose-400">{errorItems.length}</span>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-slate-900/30 border border-slate-800 rounded-3xl p-6 mt-4">
                    <CardHeader>
                      <CardTitle className="text-white">Model</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex items-start gap-3">
                        <CreditCard className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                        <div>
                          <div className="text-sm font-bold text-white">Mirage Vision OCR</div>
                          <div className="text-xs text-slate-400">cactus.Mirage · mirage.cact</div>
                          <div className="text-xs text-slate-500 mt-1">FastAPI backend · Async /jobs</div>
                        </div>
                      </div>
                      <Badge variant="secondary" className="w-fit">Async Job Queue</Badge>
                      <Badge variant="outline" className="w-fit">Max {MAX_FILES} images</Badge>
                      <Badge variant="outline" className="w-fit">Upload ID per image</Badge>
                      <Badge variant="outline" className="w-fit">WebSocket Progress</Badge>
                    </CardContent>
                  </Card>
                </div>
              </div>

              {items.length > 0 && (
                <Card className="bg-slate-900/30 border border-slate-800 rounded-3xl p-6">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-white">
                      <Clock className="w-4 h-4" /> Processing Queue
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {items.map((item) => (
                        <div
                          key={item.uploadId}
                          className="flex items-center gap-3 p-3 rounded-xl border border-slate-800/50 bg-slate-800/30 transition-colors"
                        >
                          <div className="flex-shrink-0 w-10 h-10 rounded-lg overflow-hidden border border-white/10">
                            <img src={item.previewUrl} alt={item.file.name} className="w-full h-full object-cover" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex justify-between items-start mb-1">
                              <span className="text-sm text-white truncate max-w-[140px]">{item.file.name}</span>
                              <Badge variant={statusVariant(item.status)} className="text-xs shrink-0">
                                {statusLabel(item.status)}
                              </Badge>
                            </div>
                            <div className="flex items-center gap-1 text-xs text-slate-400 font-mono mb-1">
                              <span>{item.uploadId}</span>
                              {item.backendItemId && (
                                <> · <span className="text-blue-400">{item.backendItemId}</span></>
                              )}
                            </div>
                            {item.status === "processing" && (
                              <Progress value={item.progress} className="h-1.5 w-full max-w-xs mt-1" />
                            )}
                            {item.error && (
                              <p className="text-xs text-rose-300 mt-1">{item.error}</p>
                            )}
                          </div>
                          <button
                            onClick={() => removeItem(item.uploadId)}
                            className="p-1 hover:bg-slate-700 rounded text-slate-500 hover:text-white transition-colors"
                            aria-label="Remove"
                            disabled={item.status === "processing"}
                          >
                            <AlertCircle className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            <TabsContent value="results" className="space-y-8 pt-6">
              {doneItems.length === 0 ? (
                <Card className="bg-slate-900/30 border border-slate-800 rounded-2xl p-12 text-center">
                  <AlertCircle className="w-10 h-10 mx-auto mb-4 text-slate-500" />
                  <h3 className="text-lg font-semibold text-white mb-2">No extracted results yet</h3>
                  <p className="text-slate-400">Upload and process receipts to view results here.</p>
                </Card>
              ) : (
                <>
                  {/* Summary card - total tokens for this job */}
                  <Card className="bg-slate-900/30 border border-slate-800 rounded-2xl p-4">
                    <CardContent className="flex flex-col md:flex-row justify-between items-center gap-4">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-emerald-500/10 border border-emerald-500/30 rounded-lg">
                          <Zap className="w-5 h-5 text-emerald-400" />
                        </div>
                        <div>
                          <p className="text-xs text-slate-400 uppercase tracking-wide">Mirage Compute Used</p>
                          <p className="text-lg font-bold text-white">
                            {doneItems.reduce((sum, i) => sum + (i.chars_out || 0), 0).toLocaleString()} chars 
                            <span className="text-slate-400">·</span> 
                            ~{doneItems.reduce((sum, i) => sum + (i.tokens_est || 0), 0).toLocaleString()} tokens
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4 text-xs text-slate-400">
                        <span>{doneItems.length} image{doneItems.length > 1 ? "s" : ""} processed</span>
                        <span className="font-mono text-blue-400">
                          {jobData && jobData.startedAt && jobData.completedAt 
                            ? `${Math.round((new Date(jobData.completedAt).getTime() - new Date(jobData.startedAt).getTime()) / 1000)}s total`
                            : jobData && jobData.startedAt
                            ? `${Math.round((Date.now() - new Date(jobData.startedAt).getTime()) / 1000)}s elapsed`
                            : '—'}
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <div className="flex flex-col md:flex-row justify-between items-end mb-4 gap-3">
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-medium text-slate-300">
                        {doneItems.length} result{doneItems.length > 1 ? "s" : ""} ready
                      </span>
                      <Label className="text-xs text-slate-400">Reveal card numbers</Label>
                      <Switch
                        checked={showSensitive}
                        onCheckedChange={setShowSensitive}
                        className="ml-1"
                      />
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        onClick={() => downloadIndividual(doneItems[0])}
                        variant="outline"
                        size="sm"
                        className="text-xs"
                      >
                        <Download className="w-3 h-3 mr-1" /> Individual
                      </Button>
                      <Button onClick={downloadAll} className="bg-blue-600 hover:bg-blue-500 text-white font-semibold">
                        <Download className="w-4 h-4 mr-2" />
                        Download Combined JSON
                      </Button>
                    </div>
                  </div>

                  <ScrollArea className="h-[600px]">
                    <div className="space-y-4">
                      {doneItems.map((item) => (
                        <Card
                          key={item.uploadId}
                          className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 hover:border-blue-500/50 transition-colors group"
                        >
                          <CardHeader>
                            <div className="flex items-center justify-between mb-3">
                              <div className="flex items-center gap-2">
                                <FileText className="w-4 h-4 text-blue-400" />
                                <div>
                                  <span className="font-semibold text-white truncate max-w-[200px] block">{item.file.name}</span>
                                  <span className="text-xs text-slate-400 font-mono block">{item.uploadId}</span>
                                </div>
                              </div>
                              <Badge variant="default" className="text-xs">
                                Done
                              </Badge>
                            </div>
                            {item.result?.reasoning && (
                              <div className="mb-3 p-3 bg-slate-800/40 rounded-lg border border-slate-700/50">
                                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-1">
                                  Reasoning
                                </span>
                                <p className="text-xs text-slate-300 italic">{item.result.reasoning}</p>
                              </div>
                            )}
                            {/* Compute metrics */}
                            {(item.chars_out > 0 || item.tokens_est > 0) && (
                              <div className="mb-3 p-3 bg-slate-800/40 rounded-lg border border-slate-700/50 flex flex-wrap items-center gap-4 text-xs">
                                <span className="font-bold uppercase tracking-wider text-slate-400">Compute Used</span>
                                <span className="font-mono text-emerald-400">
                                  {item.chars_out.toLocaleString()} chars
                                </span>
                                <span className="font-mono text-blue-400">
                                  ~{item.tokens_est.toLocaleString()} tokens
                                </span>
                              </div>
                            )}
                          </CardHeader>

                          <div className="grid md:grid-cols-4 gap-4 mb-4">
                            {Object.entries(item.result?.form ?? {}).map(([key, value]) => {
                              const isSensitive = key === "Payment Method";
                              return (
                                <Card
                                  key={key}
                                  className="bg-slate-800/40 border border-slate-700/50 rounded-xl p-4"
                                >
                                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-1">
                                    {key}
                                  </span>
                                  <div className="relative mb-1">
                                    <span className="text-sm font-mono text-white block truncate">
                                      {isSensitive && !showSensitive ? "**** **** **** 4291" : String(value ?? "—")}
                                    </span>
                                    {isSensitive && (
                                      <button
                                        onClick={() => setShowSensitive((prev) => !prev)}
                                        className="absolute right-1 top-1/2 -translate-y-1/2 p-1 hover:bg-slate-700 rounded text-slate-400 hover:text-white transition-colors"
                                        aria-label={showSensitive ? "Hide card details" : "Reveal card details"}
                                      >
                                        {showSensitive ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                                      </button>
                                    )}
                                  </div>
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      navigator.clipboard.writeText(String(value ?? ""));
                                    }}
                                    className="absolute right-2 top-2 p-1 hover:bg-slate-700 rounded opacity-0 group-hover:opacity-100 transition-opacity text-slate-500"
                                    title="Copy field"
                                  >
                                    <Copy className="w-3 h-3" />
                                  </button>
                                </Card>
                              );
                            })}
                            {Object.keys(item.result?.form ?? {}).length === 0 && item.result?.result && (
                              <Card className="bg-slate-800/40 border border-slate-700/50 rounded-xl p-4 col-span-full">
                                <p className="text-sm text-slate-400 italic">Using /predict for complete output. See full JSON below.</p>
                              </Card>
                            )}
                          </div>

                          <div className="border-t border-slate-700/50 pt-4">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-xs font-bold uppercase tracking-wider text-slate-300">
                                Complete JSON Response
                              </span>
                              <button
                                onClick={() => copyJson(item.result?.result ?? item.result)}
                                className="text-xs text-blue-400 hover:text-blue-300 flex items-center gap-1"
                              >
                                <Copy className="w-3 h-3" /> Copy JSON
                              </button>
                            </div>
                            <div className="p-3 bg-slate-950 rounded-lg border border-slate-800 overflow-x-auto font-mono text-xs text-slate-200 max-h-[200px] overflow-y-auto">
                              {JSON.stringify(item.result?.result ?? item.result, null, 2)}
                            </div>
                          </div>
                          <CardFooter>
                            <div className="flex items-center justify-between">
                              <span className="text-xs text-slate-400">Processed by Mirage Vision OCR</span>
                              <span className="text-xs text-slate-400 font-mono">{item.file.name}</span>
                            </div>
                          </CardFooter>
                        </Card>
                      ))}
                    </div>
                  </ScrollArea>
                </>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </section>

      <footer className="border-t border-white/5 bg-[#030712] py-8 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-400">
          <p>
            OCR powered by <span className="text-blue-400 font-medium">Mirage Vision</span> (cactus.Mirage, mirage.cact). Images processed via async job queue with WebSocket progress.
          </p>
          <p>© 2026 Ayush Vishwakarma</p>
        </div>
      </footer>
    </div>
  );
};

export default PaymentOCR;