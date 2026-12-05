import moment from "moment";
import { TIME_ZONE } from "./config";

/** all flight times are shown in Korea time, like in the admin panel **/
const korea = (date: string | Date) =>
  new Date(new Date(date).toLocaleString("en-US", { timeZone: TIME_ZONE }));

export const formatTime = (date: string | Date) =>
  moment(korea(date)).format("HH:mm");

export const formatDate = (date: string | Date) =>
  moment(korea(date)).format("DD MMM YYYY");

export const formatDuration = (from: string | Date, to: string | Date) => {
  const minutes = Math.round(
    (new Date(to).getTime() - new Date(from).getTime()) / 60000
  );
  return `${Math.floor(minutes / 60)}h ${minutes % 60}m`;
};

export const isDeparted = (date: string | Date) =>
  new Date(date).getTime() <= Date.now();
