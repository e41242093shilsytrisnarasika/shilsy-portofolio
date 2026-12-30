// src/data/anprGalleryData.js
// Dedicated data module for the TruckScan ANPR & IoT Smart Gate documentary workflow gallery.
// Update image paths in `public/images/anpr/` or extend `workflowSteps` to maintain this page easily.

export const anprProjectMeta = {
  badge: "FEATURED ENGINEERING CASE STUDY",
  titlePrefix: "PROJECT ACTIVITY",
  titleAccent: "GALLERY",
  subtitle:
    "TruckScan: Automated Number Plate Recognition (ANPR) & IoT Smart Gate — End-to-End Engineering Workflow",
  objective: {
    label: "Tujuan Proyek",
    enLabel: "Objective",
    description:
      "Mengotomatisasi pencatatan dan kontrol akses kendaraan tambang secara akurat dan real-time, mengurangi kesalahan catat manual, serta mencegah kendaraan tak terdaftar memasuki area operasional.",
  },
  coreFunctions: {
    label: "Fungsi Utama",
    enLabel: "Core Functions",
    description:
      "Mendeteksi kedatangan truk via sensor ultrasonik (S1/S2), membaca plat nomor dengan YOLO11n + OCR di Raspberry Pi 4, memvalidasi whitelist ke server sebelum membuka palang servo 90°, serta menyiarkan pemantauan langsung ke dashboard web.",
  },
  systemHighlightsTitle: {
    label: "Arsitektur & Keandalan",
    enLabel: "System Highlights",
  },
  highlights: [
    {
      id: "edge-ai",
      label: "Edge AI",
      value: "YOLO11n (ONNX) + OCR",
    },
    {
      id: "validation-target",
      label: "Target Validasi",
      value: "Akurasi ≥ 90% (Train ~94%, A-Z 0.91, 0-9 0.93)",
    },
    {
      id: "security",
      label: "Security",
      value: "Fail-Safe Server Gatekeeper (HTTP 200 / 403 / 503)",
    },
    {
      id: "hardware",
      label: "Hardware",
      value: "Raspberry Pi 4, 2× HC-SR04, Servo SG90",
    },
  ],
};

export const anprWorkflowSteps = [
  {
    id: "step-01",
    stepNumber: "01",
    stepBadge: "STEP 01",
    category: "DATA PREPARATION",
    title: "Dataset & Visual Label Verification",
    description:
      "Tahap persiapan dan audit visual dataset plat nomor kendaraan Indonesia di Google Colab. Setiap kotak anotasi (bounding box) diverifikasi agar presisi mengelilingi area plat pada berbagai kondisi parkir, jalan raya, dan tipe kendaraan sebelum melatih model deteksi.",
    image: "/images/anpr/step-01-dataset-verification.png",
    expectedFilename: "step-01-dataset-verification.png",
    imagePosition: "object-center",
    tags: [
      "YOLO11n",
      "Google Colab",
      "Python",
      "PIL / Matplotlib",
      "Dataset QA",
    ],
  },
  {
    id: "step-02",
    stepNumber: "02",
    stepBadge: "STEP 02",
    category: "AI TRAINING & METRICS",
    title: "Model Training & Character Evaluation",
    description:
      "Pelatihan model deteksi dan evaluasi tahap pengenalan karakter selama 10 epoch. Kurva pelatihan menunjukkan peningkatan akurasi hingga ~94% (validasi ~90%) dengan Normalized Confusion Matrix mencapai presisi 0.91 untuk huruf (A–Z) dan 0.93 untuk angka (0–9).",
    image: "/images/anpr/step-02-model-training-metrics.png",
    expectedFilename: "step-02-model-training-metrics.png",
    imagePosition: "object-left-top",
    tags: [
      "PyTorch",
      "ONNX Runtime",
      "Character OCR",
      "Confusion Matrix",
      "≥90% Target",
    ],
  },
  {
    id: "step-03",
    stepNumber: "03",
    stepBadge: "STEP 03",
    category: "EMBEDDED & IOT",
    title: "Hardware & IoT Gate Assembly",
    description:
      "Perakitan perangkat keras di atas Raspberry Pi 4 sebagai unit pemrosesan lokal (edge). Mengintegrasikan dua sensor ultrasonik HC-SR04 (pemicu kamera masuk & penutup palang keluar), aktuator servo SG90 berbasis PWM, modul relay, serta rangkaian catu daya pada breadboard.",
    image: "/images/anpr/step-03-hardware-iot-assembly.jpg",
    expectedFilename: "step-03-hardware-iot-assembly.jpg",
    imagePosition: "object-center",
    tags: [
      "Raspberry Pi 4",
      "HC-SR04",
      "SG90 Servo",
      "rpi-lgpio",
      "Embedded Linux",
    ],
  },
  {
    id: "step-04",
    stepNumber: "04",
    stepBadge: "STEP 04",
    category: "SYSTEM INTEGRATION",
    title: "Real-Time Testing & Dashboard Integration",
    description:
      "Pengujian langsung deteksi plat nomor fisik (AE 2964 IG) secara real-time melalui streaming kamera pada dashboard web. Memverifikasi kestabilan FPS, tampilan bounding box hasil pembacaan, pembaruan statistik kendaraan, serta sinkronisasi API fail-safe menuju server.",
    image: "/images/anpr/step-04-realtime-dashboard-test.png",
    expectedFilename: "step-04-realtime-dashboard-test.png",
    imagePosition: "object-center",
    tags: [
      "OpenCV",
      "Python Flask",
      "PHP REST API",
      "MySQL",
      "Cloudflare Tunnel",
    ],
  },
  {
    id: "step-05",
    stepNumber: "05",
    stepBadge: "STEP 05",
    category: "FINAL DEMO & HANDOVER",
    title: "Integrated Prototype & Team Showcase",
    description:
      "Validasi akhir seluruh alur end-to-end bersama tim menggunakan purwarupa miniatur jalan, palang otomatis, dan beberapa plat nomor fisik Indonesia. Sistem dijalankan sebagai layanan systemd auto-start dengan validasi ketat tanpa bypass manual untuk kesiapan demonstrasi.",
    image: "/images/anpr/step-05-prototype-team-showcase.jpeg",
    expectedFilename: "step-05-prototype-team-showcase.jpeg",
    imagePosition: "object-[50%_58%]",
    tags: [
      "Systemd Service",
      "End-to-End QA",
      "Hardware Demo",
      "Team Collaboration",
    ],
  },
];
