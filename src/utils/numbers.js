/**
 * تبدیل اعداد انگلیسی یا رشته‌های حاوی عدد به ارقام فارسی
 * @param {number|string} input - عدد یا متنی که شامل عدد است
 * @returns {string} - متن تبدیل‌شده با ارقام فارسی
 */
export const toPersianDigits = (input) => {
  if (input === null || input === undefined) return "";
  const farsiDigits = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];
  return input.toString().replace(/\d/g, (x) => farsiDigits[x]);
};

/**
 * جداسازی ۳ رقمی اعداد (فرمت پول یا ارقام بزرگ) و تبدیل به ارقام فارسی
 * @param {number|string} number - عدد ورودی
 * @returns {string}
 */
export const formatNumberWithCommas = (number) => {
  if (number === null || number === undefined) return "";
  const parts = number.toString().split(".");
  parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, "،");
  return toPersianDigits(parts.join("."));
};
