"use client";

import { useEffect, useRef, useState } from "react";
import {
  Volume2,
  VolumeX,
  Pause,
  Play,
  Square,
  Languages,
  Loader2,
} from "lucide-react";

type Language = "en" | "hi";
type PlaybackState = "idle" | "translating" | "playing" | "paused";

const CHUNK_CHAR_LIMIT = 400;

function splitIntoChunks(text: string, maxLen = CHUNK_CHAR_LIMIT): string[] {
  const sentences = text
    .replace(/\s+/g, " ")
    .trim()
    .split(/(?<=[.!?।])\s+/);

  const chunks: string[] = [];
  let current = "";

  for (const sentence of sentences) {
    if (!sentence) continue;
    if ((current + " " + sentence).trim().length <= maxLen) {
      current = (current + " " + sentence).trim();
    } else {
      if (current) chunks.push(current);
      if (sentence.length <= maxLen) {
        current = sentence;
      } else {
        // Hard-split very long sentences
        for (let i = 0; i < sentence.length; i += maxLen) {
          chunks.push(sentence.slice(i, i + maxLen));
        }
        current = "";
      }
    }
  }
  if (current) chunks.push(current);
  return chunks;
}

async function translateChunkToHindi(
  chunk: string,
  signal?: AbortSignal,
): Promise<string> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 6000);

  const onAbort = () => controller.abort();
  signal?.addEventListener("abort", onAbort);

  try {
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(chunk)}&langpair=en|hi`;
    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) {
      throw new Error("Translation request failed");
    }
    const data = await res.json();
    const text = data?.responseData?.translatedText;
    return typeof text === "string" && text.trim() ? text : chunk;
  } finally {
    clearTimeout(timeoutId);
    signal?.removeEventListener("abort", onAbort);
  }
}

function pickVoice(lang: Language): SpeechSynthesisVoice | null {
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;

  if (lang === "hi") {
    return (
      voices.find((v) => v.lang.toLowerCase().startsWith("hi-in")) ||
      voices.find((v) => v.lang.toLowerCase().startsWith("hi")) ||
      null
    );
  }

  return (
    voices.find((v) => v.lang.toLowerCase() === "en-in") ||
    voices.find((v) => v.lang.toLowerCase().startsWith("en-us")) ||
    voices.find((v) => v.lang.toLowerCase().startsWith("en")) ||
    null
  );
}

export default function PageSpeaker() {
  const [isOpen, setIsOpen] = useState(false);
  const [lang, setLang] = useState<Language>("en");
  const [status, setStatus] = useState<PlaybackState>("idle");
  const [error, setError] = useState<string | null>(null);
  const [isSupported, setIsSupported] = useState(true);

  const hindiCacheRef = useRef<Map<number, string>>(new Map());
  const cancelledRef = useRef(false);
  const abortControllerRef = useRef<AbortController | null>(null);

  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      setIsSupported(false);
      return;
    }

    // Trigger voice loading in browsers that populate voices asynchronously
    window.speechSynthesis.getVoices();

    return () => {
      cancelledRef.current = true;
      abortControllerRef.current?.abort();
      window.speechSynthesis.cancel();
    };
  }, []);

  const stopSpeaking = () => {
    cancelledRef.current = true;
    abortControllerRef.current?.abort();
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setStatus("idle");
  };

  const getHindiChunk = async (
    englishChunks: string[],
    index: number,
    signal: AbortSignal,
  ): Promise<string> => {
    const cached = hindiCacheRef.current.get(index);
    if (cached) return cached;
    const translated = await translateChunkToHindi(
      englishChunks[index],
      signal,
    );
    hindiCacheRef.current.set(index, translated);
    return translated;
  };

  const speakChunks = async (englishChunks: string[], targetLang: Language) => {
    if (!englishChunks.length) {
      setStatus("idle");
      return;
    }

    cancelledRef.current = false;
    abortControllerRef.current?.abort();
    const controller = new AbortController();
    abortControllerRef.current = controller;

    window.speechSynthesis.cancel();
    const voice = pickVoice(targetLang);
    let index = 0;

    const speakNext = async () => {
      if (cancelledRef.current || index >= englishChunks.length) {
        if (!cancelledRef.current) {
          setStatus("idle");
        }
        return;
      }

      let textToSpeak = englishChunks[index];
      if (targetLang === "hi") {
        try {
          if (!hindiCacheRef.current.has(index)) {
            setStatus("translating");
          }
          textToSpeak = await getHindiChunk(
            englishChunks,
            index,
            controller.signal,
          );
          if (cancelledRef.current) return;

          // Pre-translate the next chunk in the background while speaking
          if (
            index + 1 < englishChunks.length &&
            !hindiCacheRef.current.has(index + 1)
          ) {
            getHindiChunk(englishChunks, index + 1, controller.signal).catch(
              () => {},
            );
          }
        } catch {
          if (!cancelledRef.current) {
            setError("Translation timed out or failed. Please try again.");
            setStatus("idle");
          }
          return;
        }
      }

      setStatus("playing");
      const utterance = new SpeechSynthesisUtterance(textToSpeak);
      utterance.lang = targetLang === "hi" ? "hi-IN" : "en-IN";
      if (voice) utterance.voice = voice;
      utterance.rate = 1;

      utterance.onend = () => {
        index += 1;
        speakNext();
      };

      utterance.onerror = () => {
        if (!cancelledRef.current) {
          setStatus("idle");
        }
      };

      window.speechSynthesis.speak(utterance);
    };

    speakNext();
  };

  const handlePlay = async () => {
    if (!isSupported) {
      setError("Speech is not supported in this browser.");
      return;
    }

    setError(null);

    if (status === "paused") {
      window.speechSynthesis.resume();
      setStatus("playing");
      return;
    }

    const mainEl = document.querySelector("main") || document.body;
    const rawText = mainEl?.innerText || "";
    const englishChunks = splitIntoChunks(rawText);

    if (!englishChunks.length) {
      setError("No readable content found on this page.");
      return;
    }

    speakChunks(englishChunks, lang);
  };

  const handlePause = () => {
    if (status === "playing") {
      window.speechSynthesis.pause();
      setStatus("paused");
    }
  };

  const handleLanguageChange = (nextLang: Language) => {
    if (nextLang === lang) return;
    stopSpeaking();
    setLang(nextLang);
    setError(null);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2">
      {isOpen && (
        <div className="w-64 rounded-2xl border border-white/15 bg-zinc-900/95 p-3.5 text-white shadow-2xl backdrop-blur-md">
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-medium text-zinc-300">
              <Languages className="h-4 w-4 text-emerald-400" />
              <span>Page Speaker</span>
            </div>
            <div className="flex rounded-lg bg-zinc-800 p-0.5 text-xs">
              <button
                type="button"
                onClick={() => handleLanguageChange("en")}
                className={`rounded-md px-2 py-1 font-medium transition ${
                  lang === "en"
                    ? "bg-emerald-500 text-zinc-950"
                    : "text-zinc-300 hover:text-white"
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => handleLanguageChange("hi")}
                className={`rounded-md px-2 py-1 font-medium transition ${
                  lang === "hi"
                    ? "bg-emerald-500 text-zinc-950"
                    : "text-zinc-300 hover:text-white"
                }`}
              >
                हिंदी
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {status === "playing" ? (
              <button
                type="button"
                onClick={handlePause}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-amber-500 px-3 py-2 text-xs font-semibold text-zinc-950 transition hover:bg-amber-400"
              >
                <Pause className="h-3.5 w-3.5" />
                Pause
              </button>
            ) : (
              <button
                type="button"
                onClick={handlePlay}
                disabled={status === "translating" || !isSupported}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-emerald-500 px-3 py-2 text-xs font-semibold text-zinc-950 transition hover:bg-emerald-400 disabled:opacity-60"
              >
                {status === "translating" ? (
                  <>
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    Translating...
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5" />
                    {status === "paused" ? "Resume" : "Read Page"}
                  </>
                )}
              </button>
            )}

            {(status === "playing" || status === "paused") && (
              <button
                type="button"
                onClick={stopSpeaking}
                aria-label="Stop reading"
                className="rounded-xl bg-zinc-800 p-2 text-zinc-300 transition hover:bg-zinc-700 hover:text-white"
              >
                <Square className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {error && <p className="mt-2 text-[11px] text-rose-400">{error}</p>}
        </div>
      )}

      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label="Toggle Page Speaker"
        className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-zinc-900/95 text-white shadow-xl backdrop-blur-md transition hover:scale-105 hover:border-emerald-400/50"
      >
        {status === "playing" ? (
          <Volume2 className="h-5 w-5 animate-pulse text-emerald-400" />
        ) : !isSupported ? (
          <VolumeX className="h-5 w-5 text-zinc-400" />
        ) : (
          <Volume2 className="h-5 w-5 text-white" />
        )}
      </button>
    </div>
  );
}
