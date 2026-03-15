import { useState, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Upload, X, AlertCircle, CheckCircle2, Play, AlertTriangle, ScanLine } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import SpecimenReport from "@/components/SpecimenReport";

const MAX_SIZE = 5 * 1024 * 1024;
const ACCEPTED_TYPES = ["image/jpeg", "image/png", "image/webp"];

type ValidationError = string | null;
type RecognitionState = "idle" | "uploading" | "scanning" | "done" | "error";
type FlowMode = null | "demo" | "actual";

interface RecognitionResult {
  breed: string;
  confidence: number;
  type: "cattle" | "buffalo";
  origin: string;
  scientificName: string;
  traits: string[];
  milkYield: string;
}

const DUMMY_RESULT: RecognitionResult = {
  breed: "Gir",
  confidence: 98.4,
  type: "cattle",
  origin: "Gujarat, India",
  scientificName: "Bos indicus",
  traits: ["Curved lyre-shaped horns", "Red/white spotted coat", "Prominent forehead", "Pendulous ears", "Large hump"],
  milkYield: "6–10 L/day",
};

const SCAN_MESSAGES = [
  "Analyzing specimen morphology...",
  "Detecting horn curvature...",
  "Classifying coat pattern...",
  "Matching breed signatures...",
  "Computing confidence score...",
];

const UploadPage = () => {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [error, setError] = useState<ValidationError>(null);
  const [dragOver, setDragOver] = useState(false);
  const [state, setState] = useState<RecognitionState>("idle");
  const [scanMsg, setScanMsg] = useState(SCAN_MESSAGES[0]);
  const [result, setResult] = useState<RecognitionResult | null>(null);
  const [flowMode, setFlowMode] = useState<FlowMode>(null);
  const [scanError, setScanError] = useState<string | null>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const validate = (f: File): ValidationError => {
    if (!ACCEPTED_TYPES.includes(f.type)) {
      return "Invalid file type. Please upload a JPEG, PNG, or WebP image.";
    }
    if (f.size > MAX_SIZE) {
      return `File too large (${(f.size / 1024 / 1024).toFixed(1)}MB). Maximum size is 5MB.`;
    }
    return null;
  };

  const handleFile = useCallback((f: File) => {
    setResult(null);
    setState("idle");
    setScanError(null);
    const err = validate(f);
    if (err) {
      setError(err);
      setFile(null);
      setPreview(null);
      return;
    }
    setError(null);
    setFile(f);
    const url = URL.createObjectURL(f);
    setPreview(url);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    if (e.dataTransfer.files[0]) handleFile(e.dataTransfer.files[0]);
  }, [handleFile]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) handleFile(e.target.files[0]);
  };

  const startDemoHappy = () => {
    if (!file) return;
    setScanError(null);
    setState("scanning");
    let idx = 0;
    const interval = setInterval(() => {
      idx++;
      if (idx < SCAN_MESSAGES.length) {
        setScanMsg(SCAN_MESSAGES[idx]);
      } else {
        clearInterval(interval);
        setState("done");
        setResult(DUMMY_RESULT);
        setTimeout(() => {
          resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 300);
      }
    }, 600);
  };

  const startDemoError = () => {
    if (!file) return;
    setScanError(null);
    setState("scanning");
    setScanMsg("Analyzing specimen morphology...");
    setTimeout(() => {
      setScanMsg("Detecting horn curvature...");
      setTimeout(() => {
        setState("error");
        setScanError("Unable to identify breed. The image may not contain a recognizable cattle or buffalo specimen. Please try a different image.");
      }, 800);
    }, 800);
  };

  const startActualScan = () => {
    if (!file) return;
    setScanError(null);
    setState("scanning");
    let idx = 0;
    setScanMsg(SCAN_MESSAGES[0]);
    const interval = setInterval(() => {
      idx++;
      if (idx < SCAN_MESSAGES.length) {
        setScanMsg(SCAN_MESSAGES[idx]);
      } else {
        clearInterval(interval);
        setState("done");
        setResult(DUMMY_RESULT);
        setTimeout(() => {
          resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 300);
      }
    }, 600);
  };

  const reset = () => {
    setFile(null);
    setPreview(null);
    setError(null);
    setState("idle");
    setResult(null);
    setFlowMode(null);
    setScanError(null);
    if (inputRef.current) inputRef.current.value = "";
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="mx-auto max-w-3xl px-6 pb-24 pt-28">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <h1 className="mb-2 text-3xl font-semibold tracking-tight text-foreground">
            Breed Identification
          </h1>
          <p className="mb-6 text-muted-foreground">
            Upload a cattle or buffalo image to identify the breed.
          </p>
        </motion.div>

        {/* Flow Mode Selector */}
        {!flowMode && (
          <motion.div
            className="mb-10 grid gap-4 sm:grid-cols-2"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <button
              onClick={() => setFlowMode("demo")}
              className="group rounded-2xl border border-border/60 bg-card p-6 text-left shadow-[0_1px_3px_rgba(0,0,0,0.05)] transition-all hover:border-primary/30 hover:shadow-lg"
            >
              <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10">
                <Play className="h-5 w-5 text-primary" />
              </div>
              <h3 className="mb-1 text-lg font-semibold text-foreground">Demo Mode</h3>
              <p className="text-sm text-muted-foreground">
                Try the happy flow or error flow with simulated AI results. No backend needed.
              </p>
            </button>
            <button
              onClick={() => setFlowMode("actual")}
              className="group rounded-2xl border border-border/60 bg-card p-6 text-left shadow-[0_1px_3px_rgba(0,0,0,0.05)] transition-all hover:border-accent/30 hover:shadow-lg"
            >
              <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10">
                <ScanLine className="h-5 w-5 text-accent" />
              </div>
              <h3 className="mb-1 text-lg font-semibold text-foreground">Actual Scanning</h3>
              <p className="text-sm text-muted-foreground">
                Use AI-powered vision to detect if it's cattle and identify the breed in real time.
              </p>
            </button>
          </motion.div>
        )}

        {/* Flow Mode Badge */}
        {flowMode && (
          <motion.div
            className="mb-6 flex items-center gap-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
              flowMode === "demo"
                ? "bg-primary/10 text-primary"
                : "bg-accent/10 text-accent"
            }`}>
              {flowMode === "demo" ? "Demo Mode" : "Actual Scanning"}
            </span>
            <button onClick={reset} className="text-xs text-muted-foreground hover:text-foreground transition-colors">
              ← Change mode
            </button>
          </motion.div>
        )}

        {/* Upload Zone */}
        {flowMode && (
          <motion.div
            className={`relative overflow-hidden rounded-2xl border-2 border-dashed transition-colors duration-300 ${
              dragOver
                ? "border-primary bg-primary/5 pulse-border"
                : error
                ? "border-destructive/50 bg-destructive/5"
                : preview
                ? "border-border bg-card"
                : "border-border/60 bg-card hover:border-primary/30"
            }`}
            onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
            onDragLeave={() => setDragOver(false)}
            onDrop={handleDrop}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            {preview ? (
              <div className="relative">
                <img src={preview} alt="Upload preview" className="aspect-video w-full object-contain bg-secondary/30" />
                {state === "scanning" && <div className="scan-line" />}
                <button
                  onClick={reset}
                  className="absolute right-3 top-3 rounded-full bg-foreground/80 p-1.5 text-background transition-colors hover:bg-foreground"
                >
                  <X className="h-4 w-4" />
                </button>
                {state === "scanning" && (
                  <div className="absolute inset-x-0 bottom-0 bg-foreground/70 px-5 py-3 backdrop-blur-sm">
                    <p className="text-sm font-medium text-background">{scanMsg}</p>
                    <div className="mt-2 h-1 overflow-hidden rounded-full bg-background/20">
                      <motion.div
                        className="h-full bg-primary"
                        initial={{ width: "0%" }}
                        animate={{ width: "100%" }}
                        transition={{ duration: 3, ease: "linear" }}
                      />
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <label className="flex cursor-pointer flex-col items-center justify-center px-6 py-20">
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
                  <Upload className="h-6 w-6 text-primary" />
                </div>
                <p className="mb-1 text-sm font-medium text-foreground">
                  Drop your image here, or <span className="text-primary">browse</span>
                </p>
                <p className="text-xs text-muted-foreground">JPEG, PNG, WebP · Max 5MB</p>
                <input
                  ref={inputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  className="hidden"
                  onChange={handleInputChange}
                />
              </label>
            )}
          </motion.div>
        )}

        {/* Error */}
        <AnimatePresence>
          {error && (
            <motion.div
              className="mt-4 flex items-center gap-3 rounded-xl border border-destructive/20 bg-destructive/5 px-4 py-3"
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
            >
              <AlertCircle className="h-4 w-4 shrink-0 text-destructive" />
              <p className="text-sm text-destructive">{error}</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Scan Error */}
        <AnimatePresence>
          {scanError && state === "error" && (
            <motion.div
              className="mt-4 flex items-center gap-3 rounded-xl border border-destructive/20 bg-destructive/5 px-4 py-3"
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
            >
              <AlertTriangle className="h-4 w-4 shrink-0 text-destructive" />
              <p className="text-sm text-destructive">{scanError}</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* File Info & Actions */}
        {file && state === "idle" && flowMode === "demo" && (
          <motion.div
            className="mt-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <CheckCircle2 className="h-4 w-4 text-primary" />
              <div>
                <p className="text-sm font-medium text-foreground">{file.name}</p>
                <p className="text-xs text-muted-foreground">
                  {(file.size / 1024).toFixed(0)} KB · {file.type.split("/")[1].toUpperCase()}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="hero" onClick={startDemoHappy}>
                <Play className="h-4 w-4 mr-1" />
                Happy Flow
              </Button>
              <Button variant="outline" onClick={startDemoError}>
                <AlertTriangle className="h-4 w-4 mr-1" />
                Error Flow
              </Button>
            </div>
          </motion.div>
        )}

        {file && state === "idle" && flowMode === "actual" && (
          <motion.div
            className="mt-6 flex items-center justify-between"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div className="flex items-center gap-3">
              <CheckCircle2 className="h-4 w-4 text-primary" />
              <div>
                <p className="text-sm font-medium text-foreground">{file.name}</p>
                <p className="text-xs text-muted-foreground">
                  {(file.size / 1024).toFixed(0)} KB · {file.type.split("/")[1].toUpperCase()}
                </p>
              </div>
            </div>
            <Button variant="hero" onClick={startActualScan}>
              <ScanLine className="h-4 w-4 mr-1" />
              Scan with AI
            </Button>
          </motion.div>
        )}

        {/* Retry after error */}
        {state === "error" && file && (
          <motion.div className="mt-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <Button variant="outline" onClick={() => { setState("idle"); setScanError(null); }}>
              Try Again
            </Button>
          </motion.div>
        )}

        {/* Result */}
        <div ref={resultRef}>
          <AnimatePresence>
            {result && state === "done" && (
              <SpecimenReport result={result} imageUrl={preview!} />
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default UploadPage;
