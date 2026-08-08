import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

import { Header } from "./components/Header";
import { HeroDashboard } from "./components/HeroDashboard";
import { PolicyToProofExplorer } from "./components/PolicyToProofExplorer";
import { PoliciesView } from "./components/PoliciesView";
import { ControlsView } from "./components/ControlsView";
import { EvidenceHub } from "./components/EvidenceHub";
import { GapsAndRisksView } from "./components/GapsAndRisksView";
import { RemediationView } from "./components/RemediationView";
import { TrustAiView } from "./components/TrustAiView";
import { AdversarialLabView } from "./components/AdversarialLabView";
import { AuditTrailView } from "./components/AuditTrailView";
import { CommandPalette } from "./components/CommandPalette";
import { CyberAmbientBackground } from "./components/CyberAmbientBackground";
import { AuthFlow } from "./components/auth/AuthFlow";

import { store } from "./services/store";
import { pageTransitionVariants } from "./lib/motion";

export function App() {
  const [appState, setAppState] = useState(store.getState());

  const [activeTab, setActiveTab] =
    useState<string>("dashboard");

  const [isCommandPaletteOpen, setIsCommandPaletteOpen] =
    useState<boolean>(false);

  const [authenticated, setAuthenticated] =
    useState<boolean>(false);

  /*
   * ============================================================
   * STORE SUBSCRIPTION
   * ============================================================
   */

  useEffect(() => {
    const unsubscribe = store.subscribe(() => {
      setAppState({
        ...store.getState(),
      });
    });

    return () => {
      unsubscribe();
    };
  }, []);

  /*
   * ============================================================
   * GLOBAL COMMAND PALETTE
   *
   * Ctrl + K on Windows/Linux
   * Cmd + K on macOS
   * ============================================================
   */

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const isCommandShortcut =
        (event.metaKey || event.ctrlKey) &&
        event.key.toLowerCase() === "k";

      if (!isCommandShortcut) {
        return;
      }

      event.preventDefault();

      setIsCommandPaletteOpen((current) => !current);
    };

    window.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () => {
      window.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };
  }, []);

  /*
   * ============================================================
   * AUTHENTICATION GATE
   * ============================================================
   *
   * Keep the existing AuthFlow intact.
   * The application only enters the main product after
   * authentication completes.
   */

  if (!authenticated) {
    return (
      <AuthFlow
        onComplete={() => {
          setAuthenticated(true);
        }}
      />
    );
  }

  /*
   * ============================================================
   * MAIN APPLICATION
   * ============================================================
   */

  return (
    <div
      className="
        min-h-screen
        w-full
        flex
        flex-col
        relative
        overflow-x-hidden
        bg-[var(--bg-graphite)]
        text-[var(--text-primary)]
      "
    >
      {/* ========================================================
          AMBIENT CYBERSECURITY BACKGROUND

          Kept behind the application so your existing
          3D / particle / cyber animation remains available.
          ======================================================== */}

      <div
        className="
          fixed
          inset-0
          z-0
          pointer-events-none
          overflow-hidden
        "
        aria-hidden="true"
      >
        <CyberAmbientBackground />
      </div>

      {/* ========================================================
          HEADER
          ======================================================== */}

      <div
        className="
          relative
          z-30
          w-full
          shrink-0
        "
      >
        <Header
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          currentPersona={appState.currentPersona}
          onOpenCommandPalette={() =>
            setIsCommandPaletteOpen(true)
          }
        />
      </div>

      {/* ========================================================
          MAIN APPLICATION CONTAINER

          IMPORTANT:
          max-w-7xl = 1280px

          We intentionally use 1440px here so the dashboard
          uses more of a modern desktop viewport while still
          retaining controlled enterprise spacing.
          ======================================================== */}

     <main
  className="
    relative
    z-10
    flex-1
    w-full
    max-w-[1600px]
    mx-auto
    px-5
    sm:px-7
    lg:px-10
    xl:px-12
    pt-6
    pb-16
  "
>
        {/* ======================================================
            PAGE CONTENT
            ====================================================== */}

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            variants={pageTransitionVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="
              w-full
              min-w-0
            "
          >
            {/* ==================================================
                DASHBOARD
                ================================================== */}

            {activeTab === "dashboard" && (
              <HeroDashboard
                state={appState}
                setActiveTab={setActiveTab}
              />
            )}

            {/* ==================================================
                POLICY → PROOF EXPLORER
                ================================================== */}

            {activeTab === "explorer" && (
              <PolicyToProofExplorer
                state={appState}
              />
            )}

            {/* ==================================================
                POLICIES
                ================================================== */}

            {activeTab === "policies" && (
              <PoliciesView
                state={appState}
              />
            )}

            {/* ==================================================
                CONTROLS
                ================================================== */}

            {activeTab === "controls" && (
              <ControlsView
                state={appState}
                setActiveTab={setActiveTab}
              />
            )}

            {/* ==================================================
                EVIDENCE HUB
                ================================================== */}

            {activeTab === "evidence" && (
              <EvidenceHub
                state={appState}
              />
            )}

            {/* ==================================================
                GAPS & RISKS
                ================================================== */}

            {activeTab === "gaps" && (
              <GapsAndRisksView
                state={appState}
                setActiveTab={setActiveTab}
              />
            )}

            {/* ==================================================
                REMEDIATION
                ================================================== */}

            {activeTab === "remediation" && (
              <RemediationView
                state={appState}
                setActiveTab={setActiveTab}
              />
            )}

            {/* ==================================================
                TRUSTAI
                ================================================== */}

            {activeTab === "trustai" && (
              <TrustAiView
                state={appState}
                setActiveTab={setActiveTab}
              />
            )}

            {/* ==================================================
                ADVERSARIAL / SECURITY SANDBOX
                ================================================== */}

            {activeTab === "sandbox" && (
              <AdversarialLabView
                state={appState}
              />
            )}

            {/* ==================================================
                AUDIT TRAIL
                ================================================== */}

            {activeTab === "audit" && (
              <AuditTrailView
                state={appState}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* ========================================================
          FOOTER
          ======================================================== */}

      <footer
        className="
          relative
          z-20

          w-full
          max-w-[1440px]
          mx-auto

          px-4
          sm:px-6
          lg:px-8
          xl:px-10

          py-6
          sm:py-7

          border-t

          flex
          flex-col
          sm:flex-row

          items-center
          sm:items-center

          justify-between

          gap-4

          text-center
          sm:text-left

          text-xs
          font-mono

          text-[var(--text-muted)]
        "
        style={{
          borderColor:
            "var(--border-default)",
        }}
      >
        {/* ======================================================
            BRAND
            ====================================================== */}

        <div
          className="
            flex
            flex-col
            sm:flex-row
            items-center
            gap-2
            sm:gap-3
          "
        >
          <span
            className="
              uppercase
              tracking-[0.22em]
              font-bold
              text-[var(--text-dim)]
            "
          >
            CYVANTA
          </span>

          <span
            className="
              hidden
              sm:inline
              text-[var(--text-dim)]
              opacity-40
            "
          >
            //
          </span>

          <span
            className="
              uppercase
              tracking-[0.16em]
              text-[var(--text-dim)]
            "
          >
            Continuous Cyber Trust Intelligence
          </span>
        </div>

        {/* ======================================================
            LIVE STATUS
            ====================================================== */}

        <div
          className="
            flex
            flex-wrap
            items-center
            justify-center
            gap-x-3
            gap-y-2

            text-[10px]
            sm:text-[11px]

            uppercase
            tracking-[0.14em]
          "
        >
          <span>
            Role:{" "}
            <strong
              className="
                font-bold
                text-[var(--text-primary)]
              "
            >
              {appState.currentPersona}
            </strong>
          </span>

          <span
            className="
              text-[var(--text-dim)]
              opacity-50
            "
          >
            •
          </span>

          <span>
            Trust Score:{" "}
            <strong
              className="
                font-bold
              "
              style={{
                color:
                  "var(--accent-emerald-text)",
              }}
            >
              {store.calculateTrustScore()}%
            </strong>
          </span>

          <span
            className="
              inline-flex
              items-center
              gap-1.5
            "
          >
            <span
              className="
                w-1.5
                h-1.5
                rounded-full
                bg-[var(--accent-emerald)]
                shadow-[0_0_8px_var(--accent-emerald)]
              "
            />

            LIVE
          </span>
        </div>
      </footer>

      {/* ========================================================
          COMMAND PALETTE
          ======================================================== */}

      <CommandPalette
        isOpen={isCommandPaletteOpen}
        onClose={() =>
          setIsCommandPaletteOpen(false)
        }
        setActiveTab={setActiveTab}
      />
    </div>
  );
}

export default App;