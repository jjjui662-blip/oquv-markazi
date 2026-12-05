/**
 * uz-localization.ts
 * Single source of truth for all user-facing text (Uzbek, Latin alphabet).
 * Use `t.<section>.<key>` everywhere in the UI, validation, charts, Excel and PDF.
 * Apostrophe convention: O‘, G‘, so‘m (U+2018). Keep it consistent.
 */

export const t = {
  app: {
    name: "O‘quv markazi",
    loading: "Yuklanmoqda...",
    noData: "Ma’lumot topilmadi",
    search: "Qidirish",
    filter: "Saralash",
    all: "Barchasi",
    yes: "Ha",
    no: "Yo‘q",
    total: "Jami",
  },

  nav: {
    dashboard: "Boshqaruv paneli",
    students: "O‘quvchilar",
    teachers: "Ustozlar",
    subjects: "Fanlar",
    groups: "Guruhlar",
    attendance: "Davomat",
    payments: "To‘lovlar",
    debts: "Qarzdorliklar",
    discounts: "Chegirmalar",
    reports: "Hisobotlar",
    settings: "Sozlamalar",
    adminPanel: "Administrator paneli",
    teacherPanel: "Ustoz paneli",
    logout: "Chiqish",
    profile: "Profil",
  },

  actions: {
    save: "Saqlash",
    cancel: "Bekor qilish",
    delete: "O‘chirish",
    edit: "Tahrirlash",
    add: "Qo‘shish",
    addStudent: "O‘quvchi qo‘shish",
    addTeacher: "Ustoz qo‘shish",
    addGroup: "Guruh qo‘shish",
    addSubject: "Fan qo‘shish",
    addPayment: "To‘lov qo‘shish",
    addDiscount: "Chegirma qo‘shish",
    close: "Yopish",
    confirm: "Tasdiqlash",
    back: "Orqaga",
    next: "Keyingisi",
    previous: "Oldingisi",
    exportExcel: "Excel’ga yuklab olish",
    exportPdf: "PDF’ga yuklab olish",
    print: "Chop etish",
    view: "Ko‘rish",
    reset: "Tozalash",
    apply: "Qo‘llash",
  },

  attendance: {
    present: "Keldi",
    absent: "Kelmadi",
    excused: "Sababli",
    late: "Kechikdi",
    markAttendance: "Davomatni belgilash",
    date: "Sana",
  },

  paymentStatus: {
    paid: "To‘langan",
    partial: "Qisman to‘langan",
    unpaid: "To‘lanmagan",
    overdue: "Muddati o‘tgan",
  },

  auth: {
    login: "Kirish",
    username: "Login",
    password: "Parol",
    newPassword: "Yangi parol",
    confirmPassword: "Parolni tasdiqlang",
    forgotPassword: "Parolni unutdingizmi?",
    resetPassword: "Parolni tiklash",
    changePassword: "Parolni o‘zgartirish",
    loginTitle: "Tizimga kirish",
    loginFailed: "Login yoki parol noto‘g‘ri",
    sessionExpired: "Seans muddati tugadi. Iltimos, qaytadan kiring",
    accessDenied: "Sizda bu sahifaga kirish huquqi yo‘q",
  },

  fields: {
    fullName: "F.I.Sh.",
    firstName: "Ism",
    lastName: "Familiya",
    phone: "Telefon raqami",
    parentPhone: "Ota-ona telefon raqami",
    birthDate: "Tug‘ilgan sana",
    address: "Manzil",
    subject: "Fan",
    group: "Guruh",
    teacher: "Ustoz",
    schedule: "Dars jadvali",
    price: "Narxi",
    amount: "Summa",
    paidAmount: "To‘langan summa",
    debtAmount: "Qarz summasi",
    discountPercent: "Chegirma (%)",
    status: "Holati",
    date: "Sana",
    month: "Oy",
    note: "Izoh",
    actions: "Amallar",
    number: "T/r",
  },

  placeholders: {
    search: "Qidirish...",
    select: "Tanlang",
    enterName: "F.I.Sh. kiriting",
    enterPhone: "+998 90 123 45 67",
    enterAmount: "Summani kiriting",
    selectDate: "Sanani tanlang",
    note: "Izoh yozing",
  },

  messages: {
    saved: "Muvaffaqiyatli saqlandi",
    deleted: "Muvaffaqiyatli o‘chirildi",
    updated: "Muvaffaqiyatli yangilandi",
    created: "Muvaffaqiyatli qo‘shildi",
    paymentAccepted: "To‘lov qabul qilindi",
    attendanceSaved: "Davomat saqlandi",
    confirmDelete: "Haqiqatan ham o‘chirmoqchimisiz?",
    confirmDeleteHint: "Bu amalni qaytarib bo‘lmaydi",
    genericError: "Xatolik yuz berdi. Iltimos, qaytadan urinib ko‘ring",
    networkError: "Tarmoq bilan aloqa yo‘q. Internetni tekshiring",
    serverError: "Server xatosi. Keyinroq urinib ko‘ring",
    notFound: "Sahifa topilmadi",
    unsavedChanges: "Saqlanmagan o‘zgarishlar bor. Chiqishni xohlaysizmi?",
  },

  validation: {
    required: "Bu maydon to‘ldirilishi shart",
    invalidPhone: "Telefon raqami noto‘g‘ri kiritilgan",
    invalidNumber: "Iltimos, to‘g‘ri son kiriting",
    positiveNumber: "Qiymat noldan katta bo‘lishi kerak",
    minLength: (n: number) => `Kamida ${n} ta belgi kiriting`,
    maxLength: (n: number) => `Ko‘pi bilan ${n} ta belgi kiriting`,
    min: (n: number) => `Qiymat ${n} dan kam bo‘lmasligi kerak`,
    max: (n: number) => `Qiymat ${n} dan oshmasligi kerak`,
    passwordMismatch: "Parollar mos kelmadi",
    invalidDate: "Sana noto‘g‘ri kiritilgan",
    percentRange: "Foiz 0 dan 100 gacha bo‘lishi kerak",
    amountExceedsDebt: "To‘lov summasi qarzdan oshib ketdi",
    duplicate: "Bunday yozuv allaqachon mavjud",
  },

  table: {
    rowsPerPage: "Sahifadagi qatorlar:",
    of: "dan",
    page: "Sahifa",
    noRows: "Qatorlar mavjud emas",
    sortAsc: "O‘sish bo‘yicha saralash",
    sortDesc: "Kamayish bo‘yicha saralash",
  },

  reports: {
    financial: "Moliyaviy hisobot",
    attendance: "Davomat hisoboti",
    debts: "Qarzdorliklar hisoboti",
    income: "Tushum",
    expense: "Xarajat",
    profit: "Foyda",
    period: "Davr",
    from: "Boshlanish sanasi",
    to: "Tugash sanasi",
    generatedAt: "Hisobot tayyorlangan sana",
    generatedBy: "Tayyorlagan",
    totalPaid: "Jami to‘langan",
    totalDebt: "Jami qarzdorlik",
    totalDiscount: "Jami chegirma",
    page: "Sahifa",
  },

  charts: {
    monthlyIncome: "Oylik tushum",
    attendanceRate: "Davomat ko‘rsatkichi",
    paymentsByStatus: "To‘lovlar holati bo‘yicha",
    studentsByGroup: "Guruhlar bo‘yicha o‘quvchilar",
    legendPaid: "To‘langan",
    legendUnpaid: "To‘lanmagan",
    legendPartial: "Qisman to‘langan",
    tooltipAmount: "Summa",
    tooltipCount: "Soni",
  },

  calendar: {
    today: "Bugun",
    clear: "Tozalash",
    selectDate: "Sanani tanlang",
    prevMonth: "Oldingi oy",
    nextMonth: "Keyingi oy",
  },
} as const;

/* ------------------------------------------------------------------ */
/* Calendar names                                                      */
/* ------------------------------------------------------------------ */

export const MONTHS = [
  "Yanvar", "Fevral", "Mart", "Aprel", "May", "Iyun",
  "Iyul", "Avgust", "Sentabr", "Oktabr", "Noyabr", "Dekabr",
] as const;

export const MONTHS_LOWER = MONTHS.map((m) => m.toLowerCase());

/** Week starts on Monday in Uzbekistan. */
export const WEEKDAYS = [
  "Dushanba", "Seshanba", "Chorshanba", "Payshanba", "Juma", "Shanba", "Yakshanba",
] as const;

export const WEEKDAYS_SHORT = ["Du", "Se", "Ch", "Pa", "Ju", "Sh", "Ya"] as const;

/* ------------------------------------------------------------------ */
/* Formatters (manual, so output never depends on browser/ICU locale)  */
/* ------------------------------------------------------------------ */

const NBSP = "\u00A0";

/** 1250000 -> "1 250 000" */
export function formatNumber(value: number, fractionDigits = 0): string {
  const fixed = Math.abs(value).toFixed(fractionDigits);
  const [int, frac] = fixed.split(".");
  const grouped = int.replace(/\B(?=(\d{3})+(?!\d))/g, NBSP);
  const sign = value < 0 ? "-" : "";
  return sign + grouped + (frac ? "," + frac : "");
}

/** 1250000 -> "1 250 000 so‘m" */
export function formatMoney(value: number): string {
  return `${formatNumber(Math.round(value))}${NBSP}so‘m`;
}

/** 15 -> "15%" */
export function formatPercent(value: number): string {
  return `${formatNumber(value, value % 1 ? 1 : 0)}%`;
}

const pad = (n: number) => String(n).padStart(2, "0");

/** Date -> "05.12.2026" */
export function formatDate(d: Date | string | number): string {
  const x = new Date(d);
  return `${pad(x.getDate())}.${pad(x.getMonth() + 1)}.${x.getFullYear()}`;
}

/** Date -> "5-dekabr, 2026-yil" */
export function formatDateLong(d: Date | string | number): string {
  const x = new Date(d);
  return `${x.getDate()}-${MONTHS_LOWER[x.getMonth()]}, ${x.getFullYear()}-yil`;
}

/** Date -> "Dekabr 2026" */
export function formatMonthYear(d: Date | string | number): string {
  const x = new Date(d);
  return `${MONTHS[x.getMonth()]} ${x.getFullYear()}`;
}

/** Date -> "05.12.2026 14:30" */
export function formatDateTime(d: Date | string | number): string {
  const x = new Date(d);
  return `${formatDate(x)} ${pad(x.getHours())}:${pad(x.getMinutes())}`;
}

/** Normalizes to "+998 90 123 45 67" for display. */
export function formatPhone(raw: string): string {
  const d = raw.replace(/\D/g, "").replace(/^998/, "");
  if (d.length !== 9) return raw;
  return `+998 ${d.slice(0, 2)} ${d.slice(2, 5)} ${d.slice(5, 7)} ${d.slice(7, 9)}`;
}

/* ------------------------------------------------------------------ */
/* Status helpers (map backend enum values -> Uzbek labels)            */
/* ------------------------------------------------------------------ */

export const attendanceLabel = {
  present: t.attendance.present,
  absent: t.attendance.absent,
  excused: t.attendance.excused,
  late: t.attendance.late,
} as const;

export const paymentStatusLabel = {
  paid: t.paymentStatus.paid,
  partial: t.paymentStatus.partial,
  unpaid: t.paymentStatus.unpaid,
  overdue: t.paymentStatus.overdue,
} as const;

/* ------------------------------------------------------------------ */
/* Validation: zod error map (zod v3)                                  */
/*   import { z } from "zod"; z.setErrorMap(uzZodErrorMap);            */
/* ------------------------------------------------------------------ */

export const uzZodErrorMap = (issue: any, ctx: { defaultError: string }) => {
  switch (issue.code) {
    case "invalid_type":
      return {
        message:
          issue.received === "undefined" || issue.received === "null"
            ? t.validation.required
            : t.validation.invalidNumber,
      };
    case "too_small":
      if (issue.type === "string")
        return {
          message:
            issue.minimum === 1 ? t.validation.required : t.validation.minLength(Number(issue.minimum)),
        };
      return { message: t.validation.min(Number(issue.minimum)) };
    case "too_big":
      if (issue.type === "string") return { message: t.validation.maxLength(Number(issue.maximum)) };
      return { message: t.validation.max(Number(issue.maximum)) };
    case "invalid_string":
      return { message: t.validation.required };
    case "invalid_date":
      return { message: t.validation.invalidDate };
    default:
      return { message: t.messages.genericError };
  }
};

/* ------------------------------------------------------------------ */
/* Date picker locale                                                  */
/*  - date-fns: `import { uz } from "date-fns/locale"` (Latin Uzbek)   */
/*  - or pass this object to libraries that accept custom labels.      */
/* ------------------------------------------------------------------ */

export const calendarLabels = {
  months: [...MONTHS],
  weekdaysShort: [...WEEKDAYS_SHORT],
  weekdays: [...WEEKDAYS],
  today: t.calendar.today,
  clear: t.calendar.clear,
  firstDayOfWeek: 1,
};

/* ------------------------------------------------------------------ */
/* Excel / PDF export labels                                           */
/* ------------------------------------------------------------------ */

export const exportLabels = {
  sheetNames: {
    students: "O‘quvchilar",
    payments: "To‘lovlar",
    debts: "Qarzdorliklar",
    attendance: "Davomat",
    financial: "Moliyaviy hisobot",
  },
  columns: {
    number: t.fields.number,
    fullName: t.fields.fullName,
    phone: t.fields.phone,
    group: t.fields.group,
    subject: t.fields.subject,
    teacher: t.fields.teacher,
    date: t.fields.date,
    amount: t.fields.amount,
    paid: t.fields.paidAmount,
    debt: t.fields.debtAmount,
    discount: t.fields.discountPercent,
    status: t.fields.status,
  },
  footer: {
    total: t.app.total,
    generatedAt: t.reports.generatedAt,
    page: t.reports.page,
  },
};

/**
 * PDF: use a font with full Uzbek Latin support (O‘, G‘, ‘ and ’ glyphs),
 * e.g. Roboto, Noto Sans or DejaVu Sans. Default jsPDF/pdfmake core fonts
 * can render these apostrophes incorrectly.
 *
 * Excel (exceljs / xlsx): format money cells with
 *   numFmt: '#,##0 "so‘m"'
 * and dates with 'dd.mm.yyyy'.
 */
