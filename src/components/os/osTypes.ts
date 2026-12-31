export type WindowId =
  | "overview"
  | "projects"
  | "leadership"
  | "credentials"
  | "gallery"
  | "contact";

export interface WindowConfig {
  id: WindowId;
  code: string;
  fileName: string;
  title: {
    id: string;
    en: string;
  };
  subtitle: {
    id: string;
    en: string;
  };
  defaultSize: {
    width: number;
    height: number;
  };
  defaultPosition: {
    x: number;
    y: number;
  };
}

export interface WindowRuntimeState {
  id: WindowId;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
}

export const WORKSPACE_WINDOWS: WindowConfig[] = [
  {
    id: "overview",
    code: "01",
    fileName: "Overview.md",
    title: {
      id: "Profil & Identitas",
      en: "Profile & Identity",
    },
    subtitle: {
      id: "RPL ITS · Flexoo CEO · EDD HMTC",
      en: "SE ITS · Flexoo CEO · EDD HMTC",
    },
    defaultSize: { width: 760, height: 540 },
    defaultPosition: { x: 132, y: 28 },
  },
  {
    id: "projects",
    code: "02",
    fileName: "Projects.app",
    title: {
      id: "Karya & Arsitektur",
      en: "Projects & Architecture",
    },
    subtitle: {
      id: "Backend, Web, & Inovasi Produk",
      en: "Backend, Web, & Product Innovation",
    },
    defaultSize: { width: 840, height: 560 },
    defaultPosition: { x: 190, y: 52 },
  },
  {
    id: "leadership",
    code: "03",
    fileName: "Leadership.log",
    title: {
      id: "Kepemimpinan & Usaha",
      en: "Leadership & Ventures",
    },
    subtitle: {
      id: "Organisasi, Kepanitiaan, & Bisnis",
      en: "Organizations, Committees, & Ventures",
    },
    defaultSize: { width: 780, height: 540 },
    defaultPosition: { x: 240, y: 72 },
  },
  {
    id: "credentials",
    code: "04",
    fileName: "Credentials.dir",
    title: {
      id: "Penghargaan & Sertifikat",
      en: "Awards & Certificates",
    },
    subtitle: {
      id: "Prestasi, Pelatihan, & PDF Resmi",
      en: "Honors, Training, & Official PDFs",
    },
    defaultSize: { width: 820, height: 540 },
    defaultPosition: { x: 210, y: 44 },
  },
  {
    id: "gallery",
    code: "05",
    fileName: "Gallery.raw",
    title: {
      id: "Dokumentasi Lapangan",
      en: "Field Documentation",
    },
    subtitle: {
      id: "Arsip Foto Kegiatan & Tim",
      en: "Activity & Team Photo Archive",
    },
    defaultSize: { width: 800, height: 530 },
    defaultPosition: { x: 170, y: 60 },
  },
  {
    id: "contact",
    code: "06",
    fileName: "Contact.sh",
    title: {
      id: "Kontak & Tautan",
      en: "Contact & Links",
    },
    subtitle: {
      id: "Email, GitHub, Linktree, & CV",
      en: "Email, GitHub, Linktree, & CV",
    },
    defaultSize: { width: 640, height: 470 },
    defaultPosition: { x: 280, y: 68 },
  },
];
