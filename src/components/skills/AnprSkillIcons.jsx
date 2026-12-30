import React from "react";

const svgBase = {
  width: "1em",
  height: "1em",
  viewBox: "0 0 48 48",
  fill: "none",
  xmlns: "http://www.w3.org/2000/svg",
  "aria-hidden": "true",
};

// 1. Python — Dual-tone official blue (#3776AB) & yellow (#FFD43B)
export const PythonIcon = ({ className = "" }) => (
  <svg {...svgBase} className={className}>
    <path
      d="M23.8 6C16.9 6 17.4 9 17.4 9V12.2H24V13.2H14.8C14.8 13.2 10 12.7 10 19.7C10 26.7 14.1 26.4 14.1 26.4H16.6V23.2C16.6 23.2 16.5 19.1 20.6 19.1H27.4C27.4 19.1 31.3 19.2 31.3 15.3V9.5C31.3 9.5 31.9 6 23.8 6ZM20.1 8.2C20.9 8.2 21.5 8.8 21.5 9.6C21.5 10.4 20.9 11 20.1 11C19.3 11 18.7 10.4 18.7 9.6C18.7 8.8 19.3 8.2 20.1 8.2Z"
      fill="#3776AB"
    />
    <path
      d="M24.2 42C31.1 42 30.6 39 30.6 39V35.8H24V34.8H33.2C33.2 34.8 38 35.3 38 28.3C38 21.3 33.9 21.6 33.9 21.6H31.4V24.8C31.4 24.8 31.5 28.9 27.4 28.9H20.6C20.6 28.9 16.7 28.8 16.7 32.7V38.5C16.7 38.5 16.1 42 24.2 42ZM27.9 39.8C27.1 39.8 26.5 39.2 26.5 38.4C26.5 37.6 27.1 37 27.9 37C28.7 37 29.3 37.6 29.3 38.4C29.3 39.2 28.7 39.8 27.9 39.8Z"
      fill="#FFD43B"
    />
  </svg>
);

// 2. Flask — High-contrast minimalist white/slate flask silhouette with neon cyan accent
export const FlaskIcon = ({ className = "" }) => (
  <svg {...svgBase} className={className}>
    <path
      d="M19 8H29M21 8V18.2L11.6 34.1C10.3 36.3 11.9 39 14.5 39H33.5C36.1 39 37.7 36.3 36.4 34.1L27 18.2V8"
      stroke="currentColor"
      strokeWidth="2.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M15.4 28.5C18.8 27.2 21.5 30.2 25 29.3C28 28.6 30.2 27.4 32.6 28.5L35.2 33.2C36 34.7 34.9 36.5 33.2 36.5H14.8C13.1 36.5 12 34.7 12.8 33.2L15.4 28.5Z"
      fill="#22D3EE"
      fillOpacity="0.9"
    />
    <circle cx="21.5" cy="33" r="1.5" fill="#F8FAFC" />
    <circle cx="27" cy="31.5" r="1.2" fill="#F8FAFC" />
    <circle cx="24.5" cy="23.5" r="1.4" fill="#22D3EE" />
  </svg>
);

// 3. PHP — Official indigo-violet oval badge (#777BB4) with crisp white lettering
export const PhpIcon = ({ className = "" }) => (
  <svg {...svgBase} className={className}>
    <ellipse
      cx="24"
      cy="24"
      rx="21"
      ry="13"
      fill="#777BB4"
      stroke="#AEB2D5"
      strokeWidth="1.8"
    />
    <text
      x="24"
      y="28.2"
      textAnchor="middle"
      fill="#FFFFFF"
      fontFamily="ui-sans-serif, system-ui, -apple-system, sans-serif"
      fontSize="13.5"
      fontWeight="800"
      fontStyle="italic"
      letterSpacing="0.4"
    >
      php
    </text>
  </svg>
);

// 4. RESTful API — Cyan (#22D3EE) brackets & Emerald (#34D399) connected nodes
export const RestApiIcon = ({ className = "" }) => (
  <svg {...svgBase} className={className}>
    <path
      d="M15 11C11.5 11 11 13.5 11 16V19.5C11 21.8 9.5 23.2 7.5 24C9.5 24.8 11 26.2 11 28.5V32C11 34.5 11.5 37 15 37"
      stroke="#22D3EE"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M33 11C36.5 11 37 13.5 37 16V19.5C37 21.8 38.5 23.2 40.5 24C38.5 24.8 37 26.2 37 28.5V32C37 34.5 36.5 37 33 37"
      stroke="#22D3EE"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M19.5 19.5L28.5 24L19.5 28.5"
      stroke="#34D399"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="19" cy="19.5" r="2.8" fill="#34D399" />
    <circle cx="29" cy="24" r="3" fill="#22D3EE" />
    <circle cx="19" cy="28.5" r="2.8" fill="#34D399" />
  </svg>
);

// 5. MySQL — Official blue (#00758F / #38BDF8) & warm orange (#F29111) accent logo
export const MySqlIcon = ({ className = "" }) => (
  <svg {...svgBase} className={className}>
    <path
      d="M12 31C12.5 22.5 18 14.5 26.5 12C29.5 11.1 33 11.5 35.5 13.2C33.5 13.6 31.8 14.9 31.5 16.7C34 17.5 36.2 19.6 37 22.5C34.2 21.2 31.8 21.4 29.8 22.7C27.5 24.2 26.3 27.2 26.5 30.8"
      stroke="#38BDF8"
      strokeWidth="2.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M21 15.2C22 11.8 24.6 9.8 28 9.2C26.5 11.5 26.4 13.3 27.2 15"
      stroke="#00758F"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="30.2" cy="15.4" r="1.4" fill="#F29111" />
    <path
      d="M9 34.5C13.5 32.5 18.5 32.5 23 34.5C27.5 36.5 33 36.5 39 34"
      stroke="#F29111"
      strokeWidth="2.8"
      strokeLinecap="round"
    />
    <text
      x="24"
      y="42.5"
      textAnchor="middle"
      fill="#38BDF8"
      fontFamily="ui-monospace, SFMono-Regular, monospace"
      fontSize="8.5"
      fontWeight="800"
      letterSpacing="0.8"
    >
      MySQL
    </text>
  </svg>
);

// 6. YOLOv11 — Electric blue (#2563EB) & neon cyan (#00F5D4) bounding-box reticle + stylized Y
export const YoloV11Icon = ({ className = "" }) => (
  <svg {...svgBase} className={className}>
    {/* Rounded detection bounding box corners */}
    <path
      d="M16 7H11C8.8 7 7 8.8 7 11V16"
      stroke="#00F5D4"
      strokeWidth="3"
      strokeLinecap="round"
    />
    <path
      d="M32 7H37C39.2 7 41 8.8 41 11V16"
      stroke="#2563EB"
      strokeWidth="3"
      strokeLinecap="round"
    />
    <path
      d="M7 32V37C7 39.2 8.8 41 11 41H16"
      stroke="#2563EB"
      strokeWidth="3"
      strokeLinecap="round"
    />
    <path
      d="M41 32V37C41 39.2 39.2 41 37 41H32"
      stroke="#00F5D4"
      strokeWidth="3"
      strokeLinecap="round"
    />
    {/* Subtle target frame */}
    <rect
      x="12"
      y="12"
      width="24"
      height="24"
      rx="5"
      fill="#2563EB"
      fillOpacity="0.18"
      stroke="#2563EB"
      strokeWidth="1.5"
      strokeDasharray="3 3"
    />
    {/* Stylized Y */}
    <path
      d="M17.5 16.5L24 25L30.5 16.5M24 25V33"
      stroke="#00F5D4"
      strokeWidth="3.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="24" cy="25" r="2.2" fill="#F8FAFC" />
  </svg>
);

// 7. ONNX Runtime — Geometric hexagonal interlocking-O badge in royal blue (#3B82F6 / #60A5FA) & white
export const OnnxRuntimeIcon = ({ className = "" }) => (
  <svg {...svgBase} className={className}>
    <polygon
      points="24,6 39,14.5 39,33.5 24,42 9,33.5 9,14.5"
      fill="#1E3A8A"
      fillOpacity="0.35"
      stroke="#3B82F6"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    <circle cx="19" cy="24" r="6.5" stroke="#60A5FA" strokeWidth="2.8" />
    <circle cx="29" cy="24" r="6.5" stroke="#F8FAFC" strokeWidth="2.8" />
    <circle cx="24" cy="14" r="2.3" fill="#60A5FA" />
    <circle cx="24" cy="34" r="2.3" fill="#3B82F6" />
  </svg>
);

// 8. OpenCV — Official tricolor three-ring logo (#FF3B30 red, #34C759 green, #3B82F6 blue)
export const OpenCvIcon = ({ className = "" }) => (
  <svg {...svgBase} className={className}>
    {/* Top Red Ring (gap facing bottom) */}
    <path
      d="M21 20.5A7.5 7.5 0 1 1 27 20.5"
      stroke="#FF3B30"
      strokeWidth="5"
      strokeLinecap="round"
    />
    {/* Bottom-Left Green Ring (gap facing top-right) */}
    <path
      d="M19.8 27.6A7.5 7.5 0 1 1 13.8 24.4"
      stroke="#34C759"
      strokeWidth="5"
      strokeLinecap="round"
    />
    {/* Bottom-Right Blue Ring (gap facing top-left) */}
    <path
      d="M34.2 24.4A7.5 7.5 0 1 1 28.2 27.6"
      stroke="#3B82F6"
      strokeWidth="5"
      strokeLinecap="round"
    />
  </svg>
);

// 9. OCR — Cyan scanner frame (#22D3EE), crisp letter A, emerald scan beam (#34D399)
export const OcrIcon = ({ className = "" }) => (
  <svg {...svgBase} className={className}>
    <path
      d="M15 8H10C8.9 8 8 8.9 8 10V15M33 8H38C39.1 8 40 8.9 40 10V15M8 33V38C8 39.1 8.9 40 10 40H15M40 33V38C40 39.1 39.1 40 38 40H33"
      stroke="#22D3EE"
      strokeWidth="2.8"
      strokeLinecap="round"
    />
    <path
      d="M16.5 33L24 14L31.5 33M19.2 26.8H28.8"
      stroke="currentColor"
      strokeWidth="3.1"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <line
      x1="10"
      y1="24"
      x2="38"
      y2="24"
      stroke="#34D399"
      strokeWidth="2.4"
      strokeLinecap="round"
    />
    <rect
      x="11"
      y="21.5"
      width="26"
      height="5"
      rx="2"
      fill="#34D399"
      fillOpacity="0.2"
    />
  </svg>
);

// 10. NumPy — Official 3D isometric cube in sky-blue (#4DABCF) & cobalt (#4D77CF)
export const NumPyIcon = ({ className = "" }) => (
  <svg {...svgBase} className={className}>
    {/* Top face (4 sub-diamonds) */}
    <polygon points="24,7 31,11 24,15 17,11" fill="#4DABCF" />
    <polygon points="15.5,11.9 22.5,15.9 15.5,19.9 8.5,15.9" fill="#4DABCF" />
    <polygon points="32.5,11.9 39.5,15.9 32.5,19.9 25.5,15.9" fill="#4DABCF" />
    <polygon points="24,16.8 31,20.8 24,24.8 17,20.8" fill="#67C8EB" />
    {/* Left face */}
    <polygon points="8,17.5 15,21.5 15,30 8,26" fill="#4D77CF" />
    <polygon points="16.5,22.4 23.2,26.2 23.2,34.8 16.5,31" fill="#4D77CF" />
    <polygon points="8,27.8 15,31.8 15,36.8 8,32.8" fill="#3B62B8" />
    <polygon points="16.5,32.6 23.2,36.5 23.2,41.5 16.5,37.6" fill="#3B62B8" />
    {/* Right face with bold N cutout feel */}
    <polygon points="24.8,26.2 40,17.5 40,32.8 24.8,41.5" fill="#4DABCF" />
    <path
      d="M28.2 35.5V27.8L36.5 31.2V23.2"
      stroke="#0B1A33"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

// 11. Raspberry Pi 4 — Official crimson-magenta (#C51A4A) berry with bright green (#75A928) leaves
export const RaspberryPiIcon = ({ className = "" }) => (
  <svg {...svgBase} className={className}>
    {/* Green twin crown leaves */}
    <path
      d="M24 14C20.5 10 15.5 8.8 12.5 10.8C13.5 14 17.5 16 23 15.5"
      fill="#75A928"
    />
    <path
      d="M24 14C27.5 10 32.5 8.8 35.5 10.8C34.5 14 30.5 16 25 15.5"
      fill="#84CC16"
    />
    {/* Berry body clusters */}
    <circle cx="24" cy="19.5" r="4.3" fill="#C51A4A" />
    <circle cx="16.8" cy="22" r="4.3" fill="#D91E53" />
    <circle cx="31.2" cy="22" r="4.3" fill="#D91E53" />
    <circle cx="24" cy="27" r="4.6" fill="#E11D48" />
    <circle cx="16" cy="29.5" r="4.2" fill="#C51A4A" />
    <circle cx="32" cy="29.5" r="4.2" fill="#C51A4A" />
    <circle cx="19.5" cy="36" r="4.1" fill="#BE123C" />
    <circle cx="28.5" cy="36" r="4.1" fill="#BE123C" />
    <circle cx="24" cy="38.2" r="3.6" fill="#C51A4A" />
    {/* Subtle highlights */}
    <circle cx="22.8" cy="18.2" r="1" fill="#FDA4AF" />
    <circle cx="15.8" cy="20.8" r="1" fill="#FDA4AF" />
    <circle cx="30" cy="20.8" r="1" fill="#FDA4AF" />
    <circle cx="23" cy="25.8" r="1.1" fill="#FDA4AF" />
  </svg>
);

// 12. Embedded Linux — Crisp Tux penguin mark with golden yellow (#FCC624) & white accents
export const EmbeddedLinuxIcon = ({ className = "" }) => (
  <svg {...svgBase} className={className}>
    {/* Outer body */}
    <path
      d="M24 7C18.2 7 15.5 11.4 15.5 16.5C15.5 20 12 24 12 30.5C12 35.8 16.2 38.5 24 38.5C31.8 38.5 36 35.8 36 30.5C36 24 32.5 20 32.5 16.5C32.5 11.4 29.8 7 24 7Z"
      fill="#1E293B"
      stroke="#94A3B8"
      strokeWidth="1.6"
    />
    {/* White belly */}
    <ellipse cx="24" cy="29.2" rx="7.6" ry="8.2" fill="#F8FAFC" />
    {/* Eyes */}
    <ellipse cx="20.6" cy="14.5" rx="2.1" ry="2.6" fill="#F8FAFC" />
    <ellipse cx="27.4" cy="14.5" rx="2.1" ry="2.6" fill="#F8FAFC" />
    <circle cx="21" cy="14.8" r="1.1" fill="#0F172A" />
    <circle cx="27" cy="14.8" r="1.1" fill="#0F172A" />
    {/* Golden yellow beak */}
    <path d="M20.5 18.5C22.8 17 25.2 17 27.5 18.5C26 20.8 22 20.8 20.5 18.5Z" fill="#FCC624" />
    {/* Golden yellow feet */}
    <ellipse cx="17.2" cy="39" rx="5.2" ry="2.6" fill="#FCC624" />
    <ellipse cx="30.8" cy="39" rx="5.2" ry="2.6" fill="#FCC624" />
  </svg>
);

// 13. systemd — Dark slate pill with crisp white [ ] brackets & bright emerald indicator (#30D158)
export const SystemdIcon = ({ className = "" }) => (
  <svg {...svgBase} className={className}>
    <rect
      x="5"
      y="11"
      width="38"
      height="26"
      rx="8"
      fill="#0F172A"
      stroke="#475569"
      strokeWidth="2"
    />
    {/* White brackets [ ] */}
    <path
      d="M15 17H11.5V31H15"
      stroke="#F8FAFC"
      strokeWidth="2.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M33 17H36.5V31H33"
      stroke="#F8FAFC"
      strokeWidth="2.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Bright emerald dot + play triangle */}
    <circle cx="19.5" cy="24" r="3" fill="#30D158" />
    <polygon points="25.5,19.2 31.8,24 25.5,28.8" fill="#30D158" />
  </svg>
);

// 14. GPIO / rpi-lgpio — Emerald green PCB (#10B981) with dual rows of metallic gold pins (#FBBF24)
export const GpioIcon = ({ className = "" }) => (
  <svg {...svgBase} className={className}>
    <rect
      x="6"
      y="11"
      width="36"
      height="26"
      rx="4.5"
      fill="#059669"
      stroke="#34D399"
      strokeWidth="2"
    />
    <rect x="10.5" y="15.5" width="27" height="17" rx="2" fill="#064E3B" />
    {/* Dual row metallic gold pins */}
    {[14.5, 19.25, 24, 28.75, 33.5].map((cx) => (
      <React.Fragment key={cx}>
        <circle cx={cx} cy="20.2" r="2" fill="#FBBF24" stroke="#FEF08A" strokeWidth="0.6" />
        <circle cx={cx} cy="27.8" r="2" fill="#FBBF24" stroke="#FEF08A" strokeWidth="0.6" />
      </React.Fragment>
    ))}
    {/* Corner mounting holes */}
    <circle cx="9.2" cy="14.2" r="1.2" fill="#FDE68A" />
    <circle cx="38.8" cy="33.8" r="1.2" fill="#FDE68A" />
  </svg>
);

// 15. HC-SR04 Ultrasonic Sensor — Blue PCB (#2563EB), twin silver cylinders, cyan sound waves (#22D3EE)
export const HcSr04Icon = ({ className = "" }) => (
  <svg {...svgBase} className={className}>
    {/* Cyan ultrasonic sound waves */}
    <path
      d="M17.5 11.5C21.2 8.5 26.8 8.5 30.5 11.5"
      stroke="#22D3EE"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    <path
      d="M14 8.2C19.8 3.8 28.2 3.8 34 8.2"
      stroke="#22D3EE"
      strokeOpacity="0.6"
      strokeWidth="2"
      strokeLinecap="round"
    />
    {/* Blue PCB */}
    <rect
      x="6"
      y="14"
      width="36"
      height="21"
      rx="3.5"
      fill="#2563EB"
      stroke="#60A5FA"
      strokeWidth="1.8"
    />
    {/* Twin silver ultrasonic transducer eyes */}
    <circle cx="15.5" cy="24.5" r="6.8" fill="#CBD5E1" stroke="#94A3B8" strokeWidth="1.8" />
    <circle cx="15.5" cy="24.5" r="3.4" fill="#475569" stroke="#E2E8F0" strokeWidth="1.2" />
    <circle cx="32.5" cy="24.5" r="6.8" fill="#CBD5E1" stroke="#94A3B8" strokeWidth="1.8" />
    <circle cx="32.5" cy="24.5" r="3.4" fill="#475569" stroke="#E2E8F0" strokeWidth="1.2" />
    {/* Crystal oscillator pill */}
    <rect x="22.8" y="16.5" width="2.4" height="5" rx="1.2" fill="#E2E8F0" />
    {/* 4 Gold header pins */}
    {[19, 22.3, 25.7, 29].map((x) => (
      <line
        key={x}
        x1={x}
        y1="35"
        x2={x}
        y2="41.5"
        stroke="#FBBF24"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
    ))}
  </svg>
);

// 16. SG90 Servo — Translucent royal blue housing (#3B82F6), white horn (#F8FAFC), orange/red/brown wire
export const Sg90ServoIcon = ({ className = "" }) => (
  <svg {...svgBase} className={className}>
    {/* 3-wire ribbon */}
    <path d="M12 31C8 31.5 6.5 34.5 7 38.5" stroke="#F97316" strokeWidth="2.2" strokeLinecap="round" />
    <path d="M12 33.5C9.2 34 8.5 36.2 9.2 39.5" stroke="#EF4444" strokeWidth="2.2" strokeLinecap="round" />
    <path d="M12 36C10.5 36.5 10.5 38 11.4 40.5" stroke="#A16207" strokeWidth="2.2" strokeLinecap="round" />
    {/* Translucent royal blue body */}
    <rect
      x="13"
      y="16"
      width="22"
      height="24"
      rx="3"
      fill="#3B82F6"
      fillOpacity="0.88"
      stroke="#93C5FD"
      strokeWidth="1.8"
    />
    {/* Side mounting ears */}
    <rect x="9" y="20" width="30" height="4" rx="1.5" fill="#2563EB" stroke="#93C5FD" strokeWidth="1.2" />
    {/* Gear tower */}
    <rect x="20" y="10.5" width="11" height="6" rx="2" fill="#60A5FA" />
    {/* White rotating servo horn/arm */}
    <rect x="22" y="7.5" width="19" height="5" rx="2.5" fill="#F8FAFC" />
    <circle cx="25.5" cy="10" r="1.6" fill="#2563EB" />
    <circle cx="37.5" cy="10" r="1" fill="#94A3B8" />
    {/* Subtle internal gear silhouette */}
    <circle cx="25" cy="29" r="4.5" stroke="#BFDBFE" strokeWidth="1.4" strokeOpacity="0.65" />
  </svg>
);

// 17. Breadboard & Wiring — Off-white breadboard (#E2E8F0), colored jumpers & striped resistor
export const BreadboardIcon = ({ className = "" }) => (
  <svg {...svgBase} className={className}>
    {/* Off-white mini breadboard */}
    <rect
      x="6"
      y="15"
      width="36"
      height="24"
      rx="3.5"
      fill="#E2E8F0"
      stroke="#94A3B8"
      strokeWidth="1.6"
    />
    {/* Power rail stripes */}
    <line x1="9" y1="18.2" x2="39" y2="18.2" stroke="#EF4444" strokeWidth="1.4" />
    <line x1="9" y1="35.8" x2="39" y2="35.8" stroke="#3B82F6" strokeWidth="1.4" />
    {/* Center channel */}
    <rect x="9" y="26" width="30" height="2" rx="1" fill="#CBD5E1" />
    {/* Tie-point dots */}
    {[11, 16, 21, 26, 31, 36].map((x) => (
      <React.Fragment key={x}>
        <circle cx={x} cy="22.5" r="1.1" fill="#475569" />
        <circle cx={x} cy="31.5" r="1.1" fill="#475569" />
      </React.Fragment>
    ))}
    {/* Colored jumper arcs */}
    <path
      d="M11 22.5C11 10 21 10 21 22.5"
      stroke="#EF4444"
      strokeWidth="2.4"
      strokeLinecap="round"
    />
    <path
      d="M16 22.5C16 12.5 31 12.5 31 22.5"
      stroke="#06B6D4"
      strokeWidth="2.4"
      strokeLinecap="round"
    />
    <path
      d="M26 31.5C26 42 36 42 36 31.5"
      stroke="#F59E0B"
      strokeWidth="2.4"
      strokeLinecap="round"
    />
    {/* Tiny striped axial resistor */}
    <line x1="11" y1="31.5" x2="21" y2="31.5" stroke="#64748B" strokeWidth="1.6" />
    <rect x="13" y="29.4" width="6.2" height="4.2" rx="1.4" fill="#D97706" />
    <line x1="14.6" y1="29.4" x2="14.6" y2="33.6" stroke="#EF4444" strokeWidth="1.1" />
    <line x1="16.4" y1="29.4" x2="16.4" y2="33.6" stroke="#1E293B" strokeWidth="1.1" />
    <line x1="18" y1="29.4" x2="18" y2="33.6" stroke="#FBBF24" strokeWidth="1" />
  </svg>
);

// 18. phpMyAdmin — Blue-indigo (#6C78AF) & warm orange (#F89C0E) dual-tone database/sail emblem
export const PhpMyAdminIcon = ({ className = "" }) => (
  <svg {...svgBase} className={className}>
    {/* Database cylinder base */}
    <ellipse cx="24" cy="34.5" rx="15" ry="4.5" fill="#6C78AF" />
    <path
      d="M9 28.5V34.5C9 37 15.7 39 24 39C32.3 39 39 37 39 34.5V28.5"
      fill="#6C78AF"
      fillOpacity="0.85"
      stroke="#94A3D8"
      strokeWidth="1.5"
    />
    <ellipse cx="24" cy="28.5" rx="15" ry="4.5" fill="#818CF8" stroke="#C7D2FE" strokeWidth="1.2" />
    {/* Iconic phpMyAdmin twin sails */}
    <path d="M23 9L12.5 25.5H23V9Z" fill="#6C78AF" stroke="#A5B4FC" strokeWidth="1.2" strokeLinejoin="round" />
    <path d="M25.5 11.5L36 25.5H25.5V11.5Z" fill="#F89C0E" stroke="#FCD34D" strokeWidth="1.2" strokeLinejoin="round" />
  </svg>
);
