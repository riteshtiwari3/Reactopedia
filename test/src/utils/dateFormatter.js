import {DateTime} from 'luxon';
export default function formatDateToRelative(dateString) {
  if (!dateString) return "";
  // Convert the UTC date string to a DateTime object in Asia/Kolkata timezone
  let dateInIST = DateTime.fromISO(dateString, { zone: "utc" }).setZone(
    "Asia/Kolkata"
  );

  const time = dateInIST.toFormat("hh:mm a");

  // Get today's date in IST
  let todayInIST = DateTime.now().setZone("Asia/Kolkata").startOf("day");

  // Get the difference between the given date and today
  let diffInDays = parseInt(dateInIST.diff(todayInIST, "days").days);
  console.log({diffInDays});
  if (diffInDays === 0) {
    return `Today at ${time}`;
  } else if (diffInDays === -1) {
    return `Yesterday at ${time}`;
  } else {
    return dateInIST.toFormat("MMMM dd 'at' hh:mm a");
  }
}

// export default function formatDateToRelative(dateString) {
//   const date = new Date(dateString);
//   const now = new Date();

//   const isToday = date.toDateString() === now.toDateString();

//   const yesterday = new Date();
//   yesterday.setDate(now.getDate() - 1);
//   const isYesterday = date.toDateString() === yesterday.toDateString();

//   const time = date.toLocaleTimeString("en-IN", {
//     hour: "2-digit",
//     minute: "2-digit",
//   });

//   if (isToday) return `Today at ${time}`;
//   if (isYesterday) return `Yesterday at ${time}`;

//   const monthDay = date.toLocaleDateString("en-IN", {
//     month: "long",
//     day: "numeric",
//   });

//   return `${monthDay} at ${time}`;
// }
