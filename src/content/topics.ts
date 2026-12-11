import type { CallSection } from '@/lib/types'

/**
 * Topics of the Call for Papers, used by the /calls/ page and by the printable CfP (npm run cfp).
 * These are the EUVIP series topics (2026); review them each year.
 */
export const topics: CallSection[] = [
  {
    id: 'modalities',
    title: 'Modalities',
    bullets: [
      'Conventional image and video',
      'Stereoscopic, multi-view and 360º image and video',
      'Light fields, point clouds, meshes and holography',
      'Medical imaging',
      'Multimodal perception (vision, language, audio, depth)',
      'Multi-spectral and hyper-spectral imaging',
      'Synthetic / simulated vision',
      'Thermal, event-based and other unconventional sensing modalities',
    ],
  },
  {
    id: 'vip-tasks',
    title: 'Visual Information Processing Tasks',
    bullets: [
      'Sensing, representation, modelling and registration',
      'Computational vision modelling and processing',
      'Vision language modelling',
      '3D vision from sensors',
      'Visual anomaly detection',
      'Multimodal learning and cross-modal fusion',
      'Restoration, denoising and enhancement',
      'Detection, recognition, retrieval and classification',
      'Coding and transmission',
      'Analysis and understanding',
      'Efficient, scalable and distributed vision',
      'Synthesis, rendering and visualization',
    ],
  },
  {
    id: 'performance-assessment',
    title: 'Performance Assessment',
    bullets: [
      'Subjective and objective quality',
      'Multimodal quality',
      'Quality of experience',
      'Emerging performance assessment methods',
      'Benchmarking for various visual tasks',
      'Robustness, generalization and bias analysis',
      'Explainability and transparency of visual systems',
    ],
  },
  {
    id: 'applications',
    title: 'Applications, Services, Architectures and Systems',
    bullets: [
      'Biometrics, forensics, trust and security',
      'Humans: face, body, pose, gesture, movement',
      'Augmented and virtual reality',
      'Gaming and broadcasting',
      'Medical, education, cultural and industry',
      'Drones and autonomous vehicles',
      'Autonomous navigation and perception in space systems',
      'Emerging applications, services, architectures and systems',
    ],
  },
]
