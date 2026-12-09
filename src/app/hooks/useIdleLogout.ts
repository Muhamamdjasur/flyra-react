import { useEffect, useRef } from "react";
import axios from "axios";
import { useHistory, useLocation } from "react-router-dom";
import Swal from "sweetalert2";
import MemberService from "../services/MemberService";
import { useGlobals } from "./useGlobal";
import { IDLE_MINUTES, LAST_ACTIVE_KEY, isIdleExpired } from "../../lib/config";

const ACTIVITY_EVENTS = [
  "mousemove",
  "keydown",
  "click",
  "scroll",
  "touchstart",
];
const PRIVATE_PAGES = [
  "/checkout",
  "/payment",
  "/saved",
  "/bookings",
  "/member-page",
];

/**
 * Logs the member out after IDLE_MINUTES without activity:
 * - the open tab checks the time every 15 seconds,
 * - when the tab comes back (laptop sleep, other tab) it checks again,
 * - any 401 answer from the backend (token expired) also logs out.
 */
export default function useIdleLogout(openLogin: () => void) {
  const { authMember, setAuthMember } = useGlobals();
  const history = useHistory();
  const location = useLocation();
  const loggedIn = useRef<boolean>(!!authMember);
  const pathRef = useRef<string>(location.pathname);
  loggedIn.current = !!authMember;
  pathRef.current = location.pathname;

  const expireSession = async () => {
    if (!loggedIn.current) return;
    loggedIn.current = false;
    try {
      await new MemberService().logout(); // clears the cookie on the backend
    } catch (err) {
      console.log(err); // the token is already gone, it is fine
    }
    localStorage.removeItem("memberData");
    localStorage.removeItem(LAST_ACTIVE_KEY);
    setAuthMember(null);

    if (PRIVATE_PAGES.some((page) => pathRef.current.startsWith(page)))
      history.push("/");
    await Swal.fire({
      icon: "info",
      title: "Session expired",
      text: `You were inactive for ${IDLE_MINUTES} minutes. Please log in again.`,
      confirmButtonText: "Log in",
      showCancelButton: true,
    }).then((result) => {
      if (result.isConfirmed) openLogin();
    });
  };

  /** activity + timer **/
  useEffect(() => {
    if (!authMember) return;
    if (isIdleExpired())
      localStorage.setItem(LAST_ACTIVE_KEY, String(Date.now())); // just logged in

    let lastWrite = 0;
    const touch = () => {
      const now = Date.now();
      if (now - lastWrite < 5000) return; // do not write on every mouse move
      lastWrite = now;
      localStorage.setItem(LAST_ACTIVE_KEY, String(now));
    };
    const check = () => {
      if (isIdleExpired()) expireSession();
    };
    const onVisible = () => !document.hidden && check();

    ACTIVITY_EVENTS.forEach((event) =>
      window.addEventListener(event, touch, { passive: true })
    );
    document.addEventListener("visibilitychange", onVisible);
    const timer = setInterval(check, 15 * 1000);

    return () => {
      ACTIVITY_EVENTS.forEach((event) =>
        window.removeEventListener(event, touch)
      );
      document.removeEventListener("visibilitychange", onVisible);
      clearInterval(timer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authMember?._id]);

  /** backend says 401 (token expired) => logout on the client too **/
  useEffect(() => {
    const id = axios.interceptors.response.use(undefined, (err) => {
      const url: string = err?.config?.url ?? "";
      const isAuthCall = /member\/(login|signup|logout)/.test(url);
      if (err?.response?.status === 401 && !isAuthCall) expireSession();
      return Promise.reject(err);
    });
    return () => axios.interceptors.response.eject(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
