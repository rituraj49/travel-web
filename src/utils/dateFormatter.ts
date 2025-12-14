/**
 * Date formatting utility for international standard date format
 * Format: "10 Sept 25" (Day Month Year)
 */

/**
 * Formats a date to international standard: "10 Sept 25"
 * @param date - Date string or Date object
 * @returns Formatted date string (e.g., "10 Sept 25")
 */
export const formatDate = (date: string | Date): string => {
  const dateObj = typeof date === 'string' ? new Date(date) : date;

  const day = dateObj.getDate();
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sept', 'Oct', 'Nov', 'Dec'];
  const month = monthNames[dateObj.getMonth()];
  const year = dateObj.getFullYear().toString().slice(-2);

  return `${day} ${month} ${year}`;
};

/**
 * Formats a date with full month name: "10 September 25"
 * @param date - Date string or Date object
 * @returns Formatted date string with full month name
 */
export const formatDateLong = (date: string | Date): string => {
  const dateObj = typeof date === 'string' ? new Date(date) : date;

  const day = dateObj.getDate();
  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'];
  const month = monthNames[dateObj.getMonth()];
  const year = dateObj.getFullYear().toString().slice(-2);

  return `${day} ${month} ${year}`;
};

/**
 * Formats a date with weekday: "Mon, 10 Sept 25"
 * @param date - Date string or Date object
 * @returns Formatted date string with weekday
 */
export const formatDateWithWeekday = (date: string | Date): string => {
  const dateObj = typeof date === 'string' ? new Date(date) : date;

  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const weekday = dayNames[dateObj.getDay()];
  const formattedDate = formatDate(dateObj);

  return `${weekday}, ${formattedDate}`;
};

/**
 * Formats time in 24-hour format: "14:30"
 * @param date - Date string or Date object
 * @returns Formatted time string
 */
export const formatTime24 = (date: string | Date): string => {
  const dateObj = typeof date === 'string' ? new Date(date) : date;

  const hours = dateObj.getHours().toString().padStart(2, '0');
  const minutes = dateObj.getMinutes().toString().padStart(2, '0');

  return `${hours}:${minutes}`;
};

/**
 * Formats time in 12-hour format: "2:30 PM"
 * @param date - Date string or Date object
 * @returns Formatted time string
 */
export const formatTime12 = (date: string | Date): string => {
  const dateObj = typeof date === 'string' ? new Date(date) : date;

  const hours = dateObj.getHours();
  const minutes = dateObj.getMinutes().toString().padStart(2, '0');
  const ampm = hours >= 12 ? 'PM' : 'AM';
  const hours12 = hours % 12 || 12;

  return `${hours12}:${minutes} ${ampm}`;
};

/**
 * Formats date and time: "10 Sept 25, 14:30"
 * @param date - Date string or Date object
 * @param use12Hour - Use 12-hour format if true, 24-hour if false
 * @returns Formatted date and time string
 */
export const formatDateTime = (date: string | Date, use12Hour: boolean = false): string => {
  const formattedDate = formatDate(date);
  const formattedTime = use12Hour ? formatTime12(date) : formatTime24(date);

  return `${formattedDate}, ${formattedTime}`;
};

/**
 * Formats date range in short format for picker display
 * @param date - Date object
 * @returns Formatted date string (e.g., "Sept 10")
 */
export const formatDateRangeShort = (date: Date): string => {
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sept', 'Oct', 'Nov', 'Dec'];
  const month = monthNames[date.getMonth()];
  const day = date.getDate();

  return `${month} ${day}`;
};

export const formatDurationString = (duration: number): string => {
  const hours = Math.floor(duration / 60);
  const minutes = duration % 60;
  return `${hours}h ${minutes}m`;
}

export const formatDateISO = (date: string | Date): string => {
  const dateObj = new Date(date);
  const year = dateObj.getFullYear();
  const month = String(dateObj.getMonth() + 1).toString().padStart(2, '0');
  const day = String(dateObj.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}
