import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ReactLenis } from 'lenis/react';
import 'lenis/dist/lenis.css';
import './style.css';

function App() {
  const page = <BrowserRouter><Routes><Route path="/" element={
    <main className="min-h-dvh bg-white" />
  } /></Routes></BrowserRouter>;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  return reducedMotion ? page : <ReactLenis root options={{ autoRaf: true }}>{page}</ReactLenis>;
}

createRoot(document.getElementById('root')).render(<StrictMode><App /></StrictMode>);
