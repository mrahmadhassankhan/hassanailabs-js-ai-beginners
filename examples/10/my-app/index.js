import dayjs from "dayjs";

const today = dayjs("2026-12-18");
console.log("Today is", today.format("dddd, D MMMM YYYY"));
console.log("In 30 days:", today.add(30, "day").format("D MMM"));
