// ============================================================
// 🎁 GIFT DATA — EDIT HERE to add or change customer content
// ============================================================
// ============================================================

export interface GiftData {
  senderName?: string;    // Signature at the bottom of the letter (e.g., "your love ✨")
  envelopeImage: string;  // Path inside /public — the envelope image
  birthdayImage: string;  // Path inside /public — the main gift card image
  message: string;        // The New Year message (supports \n for line breaks)
  musicUrl?: string;      // Optional: URL to a background music mp3
  accentColor?: string;   // Optional: custom accent color (default: #fbbf24)
}

// ============================================================
// NEW YEAR GIFT DATA
// ============================================================
const defaultGift: GiftData = {
  senderName: "your love",                            // التوقيع في آخر الرسالة (اختياري)
  envelopeImage: "/images/envelope-aya.png",          // صورة الظرف
  birthdayImage: "/images/birthday-aya.png",          // صورة الهدية النهائية
  accentColor: "#fbbf24",                             // اللون الذهبي الدافئ المتوافق مع ثيم رأس السنة
  musicUrl: "",                                       // رابط الموسيقى هنا
  message: `Wishing you a 2027 filled with genuine love, little moments of happiness & dreams coming true. Never forget how specil you are & how much beauty you deserve in this life`,
};

export { defaultGift };
export default defaultGift;