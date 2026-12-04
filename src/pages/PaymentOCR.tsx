import React, { useState, useCallback, useRef } from "react";
import { motion } from "framer-motion";
import { useNavigate, Link } from "react-router-dom";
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

const API_BASE = (import.meta.env.VITE_API_BASE_URL as string | undefined) ?? "http://localhost:8000";

type OcrStatus = "queued" | "processing" | "done" | "error";

type OcrItem = {
  uploadId: string;
  file: File;
  previewUrl: string;
  status: OcrStatus;
  result: any | null;
  error: string | null;
};

const MAX_FILES = 10;

// Use /predict for complete unrestricted output
// /extract only supports enum fields (limited by Mirage)

const generateUploadId = () => {
  const ts = Date.now().toString(36);
  const rand = Math.random().toString(36).slice(2, 8);
  return `UP-${ts}-${rand}`;
};

const statusLabel = (s: OcrStatus) => {
  switch (s) {
    case "queued": return "Queued";
    case "processing": return "Processing";
    case "done": return "Done";
    case "error": return "Error";
    default: return s;
  }
};

const statusVariant = (s: OcrStatus) => {
  switch (s) {
    case "done": return "default";
    case "error": return "destructive";
    case "processing": return "secondary";
    default: return "outline";
  }
};

const PaymentOCR: React.FC = () => {
  const navigate = useNavigate();
  const [items, setItems] = useState<OcrItem[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [showSensitive, setShowSensitive] = useState(false);
  const [activeTab, setActiveTab] = useState<string>("queue");
  const [apiUrl, setApiUrl] = useState(API_BASE);
  const abortRef = useRef<AbortController | null>(null);

  const doneItems = items.filter((i) => i.status === "done");
  const processingItems = items.filter((i) => i.status === "processing");
  const queuedItems = items.filter((i) => i.status === "queued");
  const errorItems = items.filter((i) => i.status === "error");
  const total = items.length;
  const completedCount = doneItems.length + errorItems.length;

  const handleFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []).slice(0, MAX_FILES);
    if (files.length === 0) return;
    const next: OcrItem[] = files.map((file) => ({
      uploadId: generateUploadId(),
      file,
      previewUrl: URL.createObjectURL(file),
      status: "queued",
      result: null,
      error: null,
    }));
    setItems((prev) => [...prev, ...next]);
    setActiveTab("queue");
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
    abortRef.current = null;
  }, [items]);

  const runOcr = useCallback(async (item: OcrItem, signal: AbortSignal) => {
    setItems((prev) => prev.map((i) => (i.uploadId === item.uploadId ? { ...i, status: "processing", error: null } : i)));
    const formData = new FormData();
    formData.append("file", item.file);
    // Use /predict for complete unrestricted output (scene, objects, text, relations, reasoning)
    const res = await fetch(`${apiUrl.replace(/\/$/, "")}/predict`, {
      method: "POST",
      body: formData,
      signal,
    });
    if (!res.ok) {
      let detail = `HTTP ${res.status}`;
      try {
        const err = await res.json();
        detail = err.detail ?? detail;
      } catch {}
      throw new Error(detail);
    }
    const data = await res.json();
    setItems((prev) => prev.map((i) => (i.uploadId === item.uploadId ? { ...i, status: "done", result: data, error: null } : i)));
  }, [apiUrl]);

  const processQueue = useCallback(async () => {
    if (isProcessing) return;
    const queue = items.filter((i) => i.status === "queued");
    if (queue.length === 0) return;
    setIsProcessing(true);
    abortRef.current = new AbortController();
    try {
      for (const item of queue) {
        if (abortRef.current?.signal.aborted) break;
        await runOcr(item, abortRef.current.signal);
      }
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") return;
      const currentlyProcessing = items.find((i) => i.status === "processing");
      if (currentlyProcessing) {
        setItems((prev) => prev.map((i) => (i.uploadId === currentlyProcessing.uploadId
          ? { ...i, status: "error", error: err instanceof Error ? err.message : "Processing failed" }
          : i)));
      }
    } finally {
      setIsProcessing(false);
      abortRef.current = null;
    }
  }, [items, isProcessing, runOcr]);

  const stopProcessing = useCallback(() => {
    abortRef.current?.abort();
    setIsProcessing(false);
    setItems((prev) => prev.map((i) => i.status === "processing" ? { ...i, status: "queued", error: null } : i));
  }, []);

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
                Upload up to {MAX_FILES} payment images at a time. Each is processed sequentially by the
                <span className="text-blue-400 font-medium">Mirage Vision</span> OCR model
                (<span className="font-mono text-xs">cactus.Mirage · mirage.cact</span>) and the complete JSON response is returned per image.
              </p>
              <div className="mt-4 flex items-center gap-2 text-sm text-slate-400">
                <span className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  Backend: <span className="text-slate-200 font-mono">{apiUrl}</span>
                </span>
              </div>
            </div>
          </div>

          <Tabs
            defaultValue="queue"
            onValueChange={(value) => setActiveTab(value)}
            className="w-full"
          >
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
                          <div className="flex flex-col items-center text-center px-4 py-6">
                            <p className="text-sm text-slate-300 mb-2">{items.length} image{items.length > 1 ? "s" : ""} queued</p>
                            <Button
                              onClick={processQueue}
                              disabled={isProcessing || queuedItems.length === 0}
                              className="mt-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold shadow-[0_0_20px_rgba(59,130,246,0.35)]"
                            >
                              {isProcessing ? (
                                <span>
                                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                  Processing...
                                </span>
                              ) : (
                                <span>
                                  <Search className="w-4 h-4 mr-2" />
                                  Start OCR Processing
                                </span>
                              )}
                            </Button>
                            {isProcessing && (
                              <Button
                                onClick={stopProcessing}
                                variant="outline"
                                className="mt-3"
                              >
                                Stop
                              </Button>
                            )}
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
                            <p className="text-sm text-slate-400 mt-4">
                              Processing sequentially via <span className="font-mono">POST /extract</span>.
                              Backend must be running at {apiUrl}.
                            </p>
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
                          <div className="text-xs text-slate-500 mt-1">Backend: FastAPI · {apiUrl}</div>
                        </div>
                      </div>
                      <Badge variant="secondary" className="w-fit">
                        Sequential processing
                      </Badge>
                      <Badge variant="outline" className="w-fit">
                        Max {MAX_FILES} images
                      </Badge>
                      <Badge variant="outline" className="w-fit">
                        Upload ID per image
                      </Badge>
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
                            </div>
                            {item.error && (
                              <p className="text-xs text-rose-300">{item.error}</p>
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
                                <span className="text-xs font-bold uppercase tracking-wider text-slate-300 block mb-1">
                                  Reasoning
                                </span>
                                <p className="text-xs text-slate-300 italic">{item.result.reasoning}</p>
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
            OCR powered by <span className="text-blue-400 font-medium">Mirage Vision</span> (cactus.Mirage, mirage.cact) running on your FastAPI backend. Images are sent to {apiUrl}; results are not stored by the frontend.
          </p>
          <p>© 2026 Ayush Vishwakarma</p>
        </div>
      </footer>
    </div>
  );
};

export default PaymentOCR;
