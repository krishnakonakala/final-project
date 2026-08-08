import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

import { LoginScreen } from "./LoginScreen";
import { TwoFactorScreen } from "./TwoFactorScreen";
import { SlideToVerify } from "./SlideToVerify";
import { TrustCore3D } from "../TrustCore3D";

type AuthStage =
  | "login"
  | "2fa"
  | "slide"
  | "transition";

interface AuthFlowProps {
  onComplete: () => void;
}

export const AuthFlow: React.FC<AuthFlowProps> = ({
  onComplete,
}) => {
  const [stage, setStage] =
    useState<AuthStage>("login");

  const [email, setEmail] = useState("");

  /* ============================================================
     LOGIN → 2FA
     ============================================================ */

  const handleLoginSuccess = (userEmail: string) => {
    setEmail(userEmail);
    setStage("2fa");
  };

  /* ============================================================
     2FA → SLIDE VERIFICATION
     ============================================================ */

  const handle2FAVerified = () => {
    setStage("slide");
  };

  /* ============================================================
     SLIDE → TRANSITION → APPLICATION
     ============================================================ */

  const handleSlideVerified = () => {
    setStage("transition");

    window.setTimeout(() => {
      onComplete();
    }, 1400);
  };

  /* ============================================================
     BACK TO LOGIN
     ============================================================ */

  const handleBackToLogin = () => {
    setStage("login");
  };

  return (
    <div
      className="
        relative
        min-h-screen
        w-full
        overflow-hidden
        bg-[var(--bg-graphite)]
        text-[var(--text-primary)]
      "
    >

      {/* ========================================================
          PREMIUM WHITE CYBERSECURITY BACKGROUND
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

        {/* Main cyan atmosphere */}

        <motion.div
          className="
            absolute
            left-[3%]
            top-[8%]
            h-[700px]
            w-[700px]
            rounded-full
            blur-[110px]
          "
          style={{
            background:
              "radial-gradient(circle, rgba(7,151,163,0.10), transparent 68%)",
          }}
          animate={{
            x: [0, 40, -20, 0],
            y: [0, -25, 30, 0],
            scale: [1, 1.06, 0.98, 1],
          }}
          transition={{
            duration: 26,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* Blue atmosphere */}

        <motion.div
          className="
            absolute
            right-[0%]
            top-[12%]
            h-[700px]
            w-[700px]
            rounded-full
            blur-[120px]
          "
          style={{
            background:
              "radial-gradient(circle, rgba(65,105,216,0.075), transparent 68%)",
          }}
          animate={{
            x: [0, -35, 20, 0],
            y: [0, 25, -20, 0],
            scale: [1, 0.97, 1.05, 1],
          }}
          transition={{
            duration: 32,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* Technical cybersecurity grid */}

        <div
          className="
            absolute
            inset-0
          "
          style={{
            backgroundImage: `
              linear-gradient(
                rgba(15,23,42,0.018) 1px,
                transparent 1px
              ),
              linear-gradient(
                90deg,
                rgba(15,23,42,0.018) 1px,
                transparent 1px
              )
            `,
            backgroundSize: "44px 44px",
          }}
        />

        {/* White center illumination */}

        <div
          className="
            absolute
            inset-0
          "
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(255,255,255,0.72), transparent 70%)",
          }}
        />

        {/* Fine top glow */}

        <div
          className="
            absolute
            inset-x-0
            top-0
            h-[280px]
          "
          style={{
            background:
              "linear-gradient(to bottom, rgba(255,255,255,0.8), transparent)",
          }}
        />

      </div>


      {/* ========================================================
          AUTHENTICATION FLOW
          ======================================================== */}

      <AnimatePresence mode="wait">

        {/* ======================================================
            01 — LOGIN
            ====================================================== */}

        {stage === "login" && (
          <motion.div
            key="login"
            initial={{
              opacity: 0,
              scale: 0.985,
              y: 10,
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              scale: 1.01,
              y: -10,
            }}
            transition={{
              duration: 0.45,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="
              relative
              z-10
              min-h-screen
              w-full
            "
          >
            <LoginScreen
              onSuccess={handleLoginSuccess}
            />
          </motion.div>
        )}


        {/* ======================================================
            02 — TWO FACTOR AUTHENTICATION
            ====================================================== */}

        {stage === "2fa" && (
          <motion.div
            key="2fa"
            initial={{
              opacity: 0,
              x: 35,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            exit={{
              opacity: 0,
              x: -35,
            }}
            transition={{
              duration: 0.45,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="
              relative
              z-10
              flex
              min-h-screen
              w-full
              items-center
              justify-center
              px-5
              py-10
              sm:px-8
              lg:px-12
            "
          >

            <div
              className="
                relative
                w-full
                max-w-[520px]

                overflow-hidden
                rounded-[30px]

                border
                border-slate-200/80

                bg-white/85

                p-7
                shadow-[0_35px_120px_rgba(15,23,42,0.12)]

                backdrop-blur-2xl

                sm:p-9
                lg:p-10
              "
            >

              {/* Card glow */}

              <div
                className="
                  pointer-events-none
                  absolute
                  inset-0
                  rounded-[30px]
                "
                style={{
                  background:
                    "radial-gradient(circle at 50% 0%, rgba(7,151,163,0.07), transparent 45%)",
                }}
              />

              {/* Brand */}

              <div
                className="
                  relative
                  flex
                  items-center
                  gap-3
                "
              >

                <div
                  className="
                    flex
                    h-11
                    w-11
                    items-center
                    justify-center
                    rounded-xl
                    border
                    border-cyan-100
                    bg-cyan-50
                  "
                >
                  <span
                    className="
                      h-2.5
                      w-2.5
                      rounded-full
                      bg-[var(--accent-cyan)]
                      shadow-[0_0_14px_rgba(7,151,163,0.45)]
                    "
                  />
                </div>

                <div>
                  <div
                    className="
                      text-base
                      font-semibold
                      text-[var(--text-primary)]
                    "
                  >
                    CYVANTA
                  </div>

                  <div
                    className="
                      mt-0.5
                      font-mono
                      text-[9px]
                      uppercase
                      tracking-[0.22em]
                      text-[var(--text-dim)]
                    "
                  >
                    Identity Verification
                  </div>
                </div>

              </div>

              {/* 2FA content */}

              <div className="relative mt-8">
                <TwoFactorScreen
                  email={email}
                  onVerified={handle2FAVerified}
                  onBack={handleBackToLogin}
                />
              </div>

            </div>

          </motion.div>
        )}


        {/* ======================================================
            03 — SLIDE TO VERIFY
            ====================================================== */}

        {stage === "slide" && (
          <motion.div
            key="slide"
            initial={{
              opacity: 0,
              scale: 0.97,
              y: 12,
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              scale: 1.02,
              y: -12,
            }}
            transition={{
              duration: 0.5,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="
              relative
              z-10
              flex
              min-h-screen
              w-full
              items-center
              justify-center
              px-5
              py-10
              sm:px-8
            "
          >

            <div
              className="
                relative
                w-full
                max-w-[520px]
                overflow-hidden
                rounded-[32px]

                border
                border-slate-200/80

                bg-white/85

                p-8

                text-center

                shadow-[0_40px_130px_rgba(15,23,42,0.13)]

                backdrop-blur-2xl

                sm:p-10
              "
            >

              {/* Decorative glow */}

              <div
                className="
                  pointer-events-none
                  absolute
                  inset-0
                  rounded-[32px]
                "
                style={{
                  background:
                    "radial-gradient(circle at 50% 10%, rgba(7,151,163,0.09), transparent 48%)",
                }}
              />

              {/* Trust Core */}

              <motion.div
                className="
                  relative
                  mx-auto
                  mb-6
                  h-[190px]
                  w-[190px]

                  sm:h-[220px]
                  sm:w-[220px]
                "
                animate={{
                  scale: [1, 1.025, 1],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <TrustCore3D
                  score={94}
                  variant="ambient"
                />
              </motion.div>

              {/* Status badge */}

              <div
                className="
                  relative
                  inline-flex
                  items-center
                  gap-2
                  rounded-full
                  border
                  border-cyan-100
                  bg-cyan-50
                  px-3.5
                  py-1.5
                  font-mono
                  text-[9px]
                  font-medium
                  uppercase
                  tracking-[0.2em]
                  text-[var(--accent-cyan-text)]
                "
              >
                <span
                  className="
                    h-1.5
                    w-1.5
                    rounded-full
                    bg-[var(--accent-cyan)]
                    shadow-[0_0_8px_rgba(7,151,163,0.45)]
                  "
                />

                Trust verification ready
              </div>

              {/* Heading */}

              <h1
                className="
                  relative
                  mt-5
                  text-2xl
                  font-semibold
                  tracking-[-0.035em]
                  text-[var(--text-primary)]

                  sm:text-3xl
                "
              >
                Final verification
              </h1>

              {/* Description */}

              <p
                className="
                  relative
                  mx-auto
                  mt-3
                  max-w-[420px]
                  text-sm
                  leading-6
                  text-[var(--text-muted)]

                  sm:text-base
                "
              >
                Confirm your identity to unlock
                the CYVANTA Trust Operations Center.
              </p>

              {/* Slider */}

              <div className="relative mt-8">
                <SlideToVerify
                  onVerified={handleSlideVerified}
                />
              </div>

              {/* Security metadata */}

              <div
                className="
                  relative
                  mt-6
                  font-mono
                  text-[9px]
                  uppercase
                  tracking-[0.16em]
                  text-[var(--text-dim)]
                "
              >
                Session secured · MFA verified
              </div>

            </div>

          </motion.div>
        )}


        {/* ======================================================
            04 — ACCESS GRANTED TRANSITION
            ====================================================== */}

        {stage === "transition" && (
          <motion.div
            key="transition"
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            className="
              fixed
              inset-0
              z-[100]

              flex
              items-center
              justify-center

              overflow-hidden

              bg-white
            "
          >

            {/* Expanding cyan/blue energy field */}

            <motion.div
              initial={{
                scale: 0.25,
                opacity: 0,
              }}
              animate={{
                scale: [0.25, 1.15, 2.6],
                opacity: [0, 0.8, 0],
              }}
              transition={{
                duration: 1.3,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="
                absolute
                h-[450px]
                w-[450px]
                rounded-full
              "
              style={{
                background:
                  "radial-gradient(circle, rgba(7,151,163,0.22), rgba(65,105,216,0.10), transparent 70%)",
              }}
            />

            {/* Secondary ring */}

            <motion.div
              initial={{
                scale: 0.5,
                opacity: 0,
              }}
              animate={{
                scale: [0.5, 1.4],
                opacity: [0, 0.35, 0],
              }}
              transition={{
                duration: 1.1,
                delay: 0.1,
                ease: "easeOut",
              }}
              className="
                absolute
                h-[360px]
                w-[360px]
                rounded-full
                border
                border-cyan-300/40
              "
            />

            {/* Trust Core */}

            <motion.div
              initial={{
                scale: 0.6,
                opacity: 0,
                rotate: -10,
              }}
              animate={{
                scale: [0.6, 1, 1.08],
                opacity: [0, 1, 0.95],
                rotate: 0,
              }}
              transition={{
                duration: 1.2,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="
                relative
                z-10
                h-[230px]
                w-[230px]

                sm:h-[270px]
                sm:w-[270px]
              "
            >
              <TrustCore3D
                score={94}
                variant="hero"
              />
            </motion.div>

            {/* Access text */}

            <motion.div
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 0.35,
                duration: 0.45,
              }}
              className="
                absolute
                bottom-16
                left-0
                right-0
                z-20
                text-center
              "
            >

              <div
                className="
                  font-mono
                  text-[10px]
                  font-semibold
                  uppercase
                  tracking-[0.3em]
                  text-[var(--accent-cyan-text)]
                "
              >
                Access granted
              </div>

              <div
                className="
                  mt-2
                  text-sm
                  text-[var(--text-muted)]
                "
              >
                Loading CYVANTA Trust Operations Center
              </div>

            </motion.div>

          </motion.div>
        )}

      </AnimatePresence>

    </div>
  );
};

export default AuthFlow;