export const serverApi: string = `${process.env.REACT_APP_API_URL}`;

/** "uploads/flights/x.jpg" => backend url, "https://..." (a photo on the web) => as it is **/
export const imageUrl = (path: string = ""): string =>
  path.startsWith("http") ? path : `${serverApi}/${path}`;

/** the same rules as in the backend **/
/** LOGIN TIME: no activity for this many minutes => logout (same as the backend) **/
export const IDLE_MINUTES = 30;
export const LAST_ACTIVE_KEY = "lastActive";

/** true when the user was away longer than IDLE_MINUTES **/
export const isIdleExpired = (): boolean => {
  const lastActive = Number(localStorage.getItem(LAST_ACTIVE_KEY));
  return !lastActive || Date.now() - lastActive > IDLE_MINUTES * 60 * 1000;
};

export const SERVICE_FEE = 5;
export const FREE_FEE_AMOUNT = 100;
export const MAX_TICKETS = 9;
export const TIME_ZONE = "Asia/Seoul";
export const PAYMENT_MINUTES = 30; // the backend cancels unpaid bookings after this time
export const FULL_REFUND_HOURS = 24; // cancel earlier => all ticket money back
export const LATE_REFUND_RATE = 0.5; // cancel later => half of the ticket money back

export const NATIONALITIES = [
  "Uzbekistan",
  "South Korea",
  "Kazakhstan",
  "Kyrgyzstan",
  "Tajikistan",
  "Turkmenistan",
  "Japan",
  "China",
  "Russia",
  "United States",
];

export const Messages = {
  error1: "Something went wrong!",
  error2: "Please login first!",
  error3: "Please fulfill all inputs!",
  error4: "Message is empty!",
  error5: "Only images with jpeg, jpg, png format allowed!",
};
