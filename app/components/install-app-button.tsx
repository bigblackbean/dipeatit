"use client";

import { useEffect, useId, useState, useSyncExternalStore } from "react";
import { Download, X } from "lucide-react";

interface InstallPromptEvent extends Event {
  prompt(): Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

function subscribeToDisplayMode(onChange: () => void) {
  const displayMode = window.matchMedia("(display-mode: standalone)");
  displayMode.addEventListener("change", onChange);
  return () => displayMode.removeEventListener("change", onChange);
}

function getEnvironment() {
  const navigator = window.navigator as Navigator & { standalone?: boolean };
  if (window.matchMedia("(display-mode: standalone)").matches || navigator.standalone) {
    return "installed";
  }
  if (!window.isSecureContext) return "insecure";
  if (/iPad|iPhone|iPod/.test(navigator.userAgent) ||
      (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)) {
    return "ios";
  }
  return "browser";
}

export function InstallAppButton() {
  const environment = useSyncExternalStore(subscribeToDisplayMode, getEnvironment, () => "pending");
  const [installPrompt, setInstallPrompt] = useState<InstallPromptEvent | null>(null);
  const [installed, setInstalled] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  const [installing, setInstalling] = useState(false);
  const [failed, setFailed] = useState(false);
  const helpId = useId();

  useEffect(() => {
    const onPrompt = (event: Event) => {
      event.preventDefault();
      setInstallPrompt(event as InstallPromptEvent);
      setFailed(false);
      setShowHelp(false);
    };
    const onInstalled = () => {
      setInstalled(true);
      setInstallPrompt(null);
    };
    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  async function install() {
    if (!installPrompt) {
      setShowHelp((visible) => !visible);
      return;
    }
    setInstalling(true);
    setInstallPrompt(null); // Each browser prompt can only be used once.
    try {
      await installPrompt.prompt();
      const { outcome } = await installPrompt.userChoice;
      if (outcome === "accepted") setInstalled(true);
    } catch {
      setFailed(true);
      setShowHelp(true);
    } finally {
      setInstalling(false);
    }
  }

  if (environment === "pending" || environment === "installed" || installed) return null;

  return (
    <div className="relative shrink-0">
      <button
        type="button"
        onClick={install}
        disabled={installing}
        aria-expanded={showHelp}
        aria-controls={showHelp ? helpId : undefined}
        className="focus-ring inline-flex h-10 items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-blue-100 bg-blue-50 px-3 text-sm font-semibold text-[#3478f6] transition hover:bg-blue-100 disabled:cursor-wait disabled:opacity-60 sm:px-4"
      >
        <Download size={17} aria-hidden="true" />
        {installing ? "설치 중…" : "앱 설치"}
      </button>
      {showHelp && (
        <div id={helpId} className="absolute right-0 top-full z-30 mt-3 w-[min(320px,calc(100vw-40px))] rounded-2xl border border-[#e1e7f0] bg-white p-5 text-left shadow-[0_12px_40px_rgba(44,74,132,.16)]">
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm font-bold text-[#172033]">홈 화면에 추가하기</p>
            <button type="button" onClick={() => setShowHelp(false)} aria-label="설치 안내 닫기" className="focus-ring rounded-lg p-1 text-[#667085] hover:bg-blue-50">
              <X size={18} />
            </button>
          </div>
          <p role="status" className="mt-2 text-sm leading-6 text-[#667085]">
            {environment === "insecure"
              ? "앱을 설치하려면 HTTPS 주소로 접속해주세요."
              : environment === "ios"
                ? "Safari에서 이 페이지를 열고, 공유 버튼 → ‘홈 화면에 추가’ → ‘추가’를 눌러주세요."
                : failed
                  ? "설치 창을 열지 못했어요. 브라우저 메뉴의 ‘앱 설치’ 또는 ‘홈 화면에 추가’를 확인하거나, 페이지를 새로고침한 뒤 다시 시도해주세요."
                  : "브라우저 메뉴의 ‘앱 설치’ 또는 ‘홈 화면에 추가’를 확인해주세요. 설치 메뉴가 없다면 Chrome이나 Edge에서 열어주세요. 이미 설치했다면 기기의 앱 목록에서 실행할 수 있어요."}
          </p>
        </div>
      )}
    </div>
  );
}
