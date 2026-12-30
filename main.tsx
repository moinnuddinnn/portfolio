import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { animate } from "animejs";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowDown,
  ArrowUpRight,
  ArrowUp,
  Download,
  Pause,
  Play,
  Github,
  Linkedin,
  Mail,
  Menu,
  X,
} from "lucide-react";
import "@fontsource-variable/manrope";
import "./style.css";
const gh = "https://github.com/moinnuddinnn",
  linkedin = "https://linkedin.com/in/moinnuddinnn23",
  email = "shaikiftekhar23@email.com";
const work = [
  [
    "CRYOS",
    "cryos",
    "I built an interactive lab that estimates superconducting transition temperatures from chemical formulas and compares predictions with measured values. The model achieved 13.02 K RMSE on 673 held-out element sets.",
    "XGBoost · Python · React",
  ],
  [
    "AXON",
    "axon",
    "I wrote the forward pass, backpropagation and optimizers in C17. The Python API trains fully connected networks from lists or CSV files with no third-party Python runtime dependencies.",
    "C17 · Python · PyPI",
  ],
  [
    "LOGOS",
    "logos",
    "I paired symbolic proof search with neural rule prediction. Both search methods solved all 119 held-out synthetic problems in my evaluation.",
    "Lean 4 · NumPy · FastAPI",
  ],
  [
    "Prometheus-RL",
    "prometheus-rl",
    "I built reusable environments, benchmarks and dashboards for comparing agents trained with Q-learning, DQN and PPO.",
    "PyTorch · Gymnasium",
  ],
  [
    "Pix2Pix Harbor",
    "pix2pix-harbor",
    "I implemented a conditional GAN in NumPy to turn day scenes into night scenes. It reduced mean absolute error by 83.5% against an affine RGB baseline on 32 held-out synthetic pairs.",
    "NumPy · Pillow",
  ],
  [
    "HELIOS",
    "HELIOS",
    "I explored how to schedule distributed AI workloads by balancing execution time, energy use and carbon emissions across workers.",
    "Go · React · SQLite",
  ],
];
function Field() {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();
  const [override, set] = useState<boolean | null>(null);
  const paused = override ?? !!reduce;
  const time = useRef({ phase: 0 });
  useEffect(() => {
    const canvas = ref.current!,
      hero = canvas.closest("section")!,
      ctx = canvas.getContext("2d")!;
    let width = 0,
      height = 0,
      visible = true;
    const pointer = { x: -1000, y: -1000 };
    const palette = ["#004A6B", "#00638E", "#8CB9CC", "#BFD8E3"];
    function draw() {
      if (!visible) return;
      ctx.clearRect(0, 0, width, height);
      const t = time.current.phase,
        step = width < 500 ? 10 : 13;
      // Sample a moving elliptical wave on a fixed halftone grid.
      for (let y = step / 2; y < height; y += step)
        for (let x = step / 2; x < width; x += step) {
          const u = x / width,
            v = y / height;
          const a = (u - 0.57) * 2,
            b = (v - 0.5) * 2;
          const radius = Math.hypot(a + 0.23 * b, b * 0.94);
          const wave =
            radius +
            0.095 * Math.sin(4 * a + 2 * b + t) +
            0.07 * Math.cos(5 * b - t);
          const intensity =
            Math.exp(-17 * (wave - 0.68) ** 2) +
            0.24 * Math.exp(-65 * (wave - 1.06) ** 2);
          const dx = pointer.x - x,
            dy = pointer.y - y;
          const pull = paused ? 0 : Math.exp(-(dx * dx + dy * dy) / 6800);
          const fade = Math.min(1, u * 5, (1 - u) * 9, v * 9, (1 - v) * 9);
          const power = Math.min(1, intensity * 0.87 + pull);
          ctx.fillStyle =
            palette[power > 0.95 ? 3 : power > 0.82 ? 2 : power > 0.32 ? 1 : 0];
          ctx.globalAlpha = fade * (0.18 + 0.82 * power);
          ctx.beginPath();
          ctx.arc(
            x + dx * pull * 0.65,
            y + dy * pull * 0.65,
            step * (0.058 + 0.205 * power),
            0,
            Math.PI * 2,
          );
          ctx.fill();
        }
    }
    function resize() {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      const scale = Math.min(2, window.devicePixelRatio);
      canvas.width = width * scale;
      canvas.height = height * scale;
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      draw();
    }
    function move(e: PointerEvent) {
      const r = canvas.getBoundingClientRect();
      pointer.x = e.clientX - r.left;
      pointer.y = e.clientY - r.top;
    }
    function leave() {
      pointer.x = pointer.y = -1000;
    }
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    const view = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      draw();
    });
    view.observe(canvas);
    hero.addEventListener("pointermove", move);
    hero.addEventListener("pointerleave", leave);
    resize();
    const animation = paused
      ? null
      : animate(time.current, {
          phase: time.current.phase + Math.PI * 2,
          duration: 22000,
          ease: "linear",
          loop: true,
          onUpdate: draw,
        });
    return () => {
      animation?.cancel();
      observer.disconnect();
      view.disconnect();
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerleave", leave);
    };
  }, [paused]);
  return (
    <div className="field">
      <canvas ref={ref} aria-hidden="true" />
      <aside>
        FIG. 01 &nbsp; / &nbsp; MAGNETIC FIELD{" "}
        <button
          aria-label={paused ? "Play animation" : "Pause animation"}
          onClick={() => set(!paused)}
        >
          {paused ? <Play /> : <Pause />}
        </button>
      </aside>
    </div>
  );
}
function Art({ i }: { i: number }) {
  return (
    <svg
      viewBox="0 0 600 260"
      aria-hidden="true"
      className="art"
      style={{
        color: [
          "#8CB9CC",
          "#00638E",
          "#BFD8E3",
          "#8CB9CC",
          "#00638E",
          "#BFD8E3",
        ][i],
      }}
    >
      {Array.from({ length: 76 }, (_, j) => (
        <path
          key={j}
          fill="none"
          stroke="currentColor"
          opacity={0.32 + j / 120}
          strokeWidth="1.3"
          strokeDasharray={i === 0 ? "1 5" : undefined}
          d={
            [
              "M-5 " +
                (60 + j * 3) +
                " Q120 " +
                (-130 + j * 6) +
                " 300 " +
                (150 + j * 2) +
                " T610 " +
                (10 + j * 3),
              "M-10 " +
                (25 + j * 3) +
                " C240 " +
                (450 - j * 6) +
                " 340 " +
                (-240 + j * 6) +
                " 610 " +
                (210 - j * 2),
              "M300 " +
                (10 + j * 2) +
                " l" +
                (210 - j * 2) +
                " 110 -" +
                (210 - j * 2) +
                " 110 -" +
                (210 - j * 2) +
                " -110Z",
              "M0 " +
                (60 + j * 3) +
                " h160 v-40 h70 v-60 h120 v40 h140 v-70 h120",
              "M0 " +
                (30 + j * 3) +
                " Q180 " +
                (220 - j * 2) +
                " 300 " +
                (60 + j * 3) +
                " T600 " +
                (30 + j * 3),
              "M300 130 m-" +
                (40 + j * 2) +
                " 0 a" +
                (40 + j * 2) +
                " 100 " +
                j +
                " 1 0 1 0",
            ][i]
          }
        />
      ))}
    </svg>
  );
}
function App() {
  const [menu, toggle] = useState(false),
    reduce = useReducedMotion();
  useEffect(() => {
    if (!reduce) {
      let l = new Lenis({ autoRaf: true, anchors: true });
      return () => l.destroy();
    }
  }, [reduce]);
  return (
    <main id="top">
      <header>
        <a className="brand" href="#top">
          <svg width="36" height="32" viewBox="0 0 36 32">
            <path
              fill="currentColor"
              d="M0 28 10 4h6L6 28zm10 0L20 4h6L16 28zm10 0L30 4h6L26 28z"
            />
          </svg>
          Moin
        </a>
        <nav className={menu ? "open" : ""} onClick={() => toggle(false)}>
          <a href="#work">Projects</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="btn" href="/Resume.pdf" download>
          Résumé <Download />
        </a>
        <button
          className="menu"
          aria-label="Toggle navigation"
          aria-expanded={menu}
          onClick={() => toggle(!menu)}
        >
          {menu ? <X /> : <Menu />}
        </button>
      </header>
      <section className="hero">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
        >
          <small>
            <i /> Open to internships
          </small>
          <h1>
            Shaik Iftekhar
            <br />
            Moinuddin<b>.</b>
          </h1>
          <p>
            AI & ML student and SymPy contributor building neural networks,
            theorem provers and scientific tools.
          </p>
          <div className="actions">
            <a className="btn primary" href="#work">
              View projects <ArrowDown />
            </a>
            <a aria-label="GitHub" href={gh}>
              <Github />
            </a>
            <a aria-label="LinkedIn" href={linkedin}>
              <Linkedin />
            </a>
            <a aria-label="Email" href={"mailto:" + email}>
              <Mail />
            </a>
          </div>
        </motion.div>
        <Field />
      </section>
      <section id="work">
        <div className="row">
          <h2>Selected projects</h2>
          <a href={gh + "?tab=repositories"}>
            All repositories <ArrowUpRight />
          </a>
        </div>
        <div className="grid">
          {work.map(([name, url, desc, stack], i) => (
            <motion.a
              key={name}
              href={gh + "/" + url}
              initial={reduce ? false : { y: 16 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true }}
            >
              <Art i={i} />
              <article>
                <h3>
                  {name}
                  <ArrowUpRight />
                </h3>
                <p>{desc}</p>
                <small>{stack}</small>
              </article>
            </motion.a>
          ))}
        </div>
      </section>
      <section id="about">
        <h2>About me</h2>
        <div>
          <p>
            I'm Moin, a third-year AI and machine learning student based in
            Vijayawada, India. I like working through the mathematics behind a
            model and then implementing it from scratch.
          </p>
          <h3>DVR & Dr. HS MIC College of Technology</h3>
          <p>
            B.Tech in Artificial Intelligence and Machine Learning · 2024–2028
          </p>
          <a href="https://github.com/sympy/sympy/pull/31456">
            SymPy contributor · PR #31456 <ArrowUpRight />
          </a>
          <p>
            I updated an ODE solver example and restored its doctest coverage.
          </p>
        </div>
      </section>
      <section id="contact">
        <h2>
          Get in touch<b>.</b>
        </h2>
        <a href={"mailto:" + email}>
          {email} <ArrowUpRight />
        </a>
        <footer>
          <a href={gh}>GitHub</a>
          <a href={linkedin}>LinkedIn</a>
          <a href="#top">
            Back to top <ArrowUp />
          </a>
        </footer>
      </section>
    </main>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
