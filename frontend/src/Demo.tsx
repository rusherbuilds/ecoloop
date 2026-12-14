import React, { useEffect, useState } from "react";
import { api, setToken, Row } from "./api";
import { Logo } from "./ui";
import ArchitectureWorkspace from "./ArchitectureWorkspace";

let demoSessionPromise: Promise<Row> | null = null;
function openDemoSession(): Promise<Row> {
  if (!demoSessionPromise) {
    demoSessionPromise = api("/auth/demo-session", "POST").catch((error) => {
      demoSessionPromise = null;
      throw error;
    });
  }
  return demoSessionPromise;
}

export default function Demo() {
  const [user, setUser] = useState<Row | null>(null);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    let live = true;
    openDemoSession()
      .then((session) => {
        if (!live) return;
        setToken(session.csrf);
        setUser(session.user);
        setError("");
      })
      .catch((reason) => {
        if (live) setError((reason as Error).message);
      });
    return () => {
      live = false;
    };
  }, [retry]);

  if (error) {
    return (
      <div className="ai-loading">
        <Logo />
        <b>تعذر تهيئة جلسة العرض المعزولة</b>
        <p>تعذر الاتصال بالخادم المحلي.</p>
        <button
          onClick={() => {
            setError("");
            setRetry((value) => value + 1);
          }}
        >
          إعادة محاولة الدخول للعرض
        </button>
      </div>
    );
  }
  if (!user) {
    return (
      <div className="ai-loading">
        <Logo />
        <span>جاري تهيئة مساحة عمل ECOLOOP...</span>
        <span className="spinner" />
      </div>
    );
  }
  return <ArchitectureWorkspace />;
}
