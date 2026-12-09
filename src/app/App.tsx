import React, { useEffect, useState } from "react";
import { useLocation, Switch, Route } from "react-router-dom";
import HomePage from "./screens/homePage";
import FlightsPage from "./screens/flightsPage";
import BookingsPage from "./screens/bookingsPage";
import UserPage from "./screens/userPage";
import HelpPage from "./screens/helpPage";
import CheckoutPage from "./screens/checkoutPage";
import SavedPage from "./screens/savedPage";
import PaymentPage from "./screens/paymentPage";
import HomeNavbar from "./components/headers/HomeNavbar";
import OtherNavbar from "./components/headers/OtherNavbar";
import Footer from "./components/footer";
import AuthenticationModal from "./components/auth";
import { useGlobals } from "./hooks/useGlobal";
import useIdleLogout from "./hooks/useIdleLogout";
import MemberService from "./services/MemberService";
import FlightService from "./services/FlightService";
import { sweetErrorHandling, sweetTopSuccessAlert } from "../lib/sweetAlert";
import { Messages } from "../lib/config";
import "../css/app.css";
import "../css/navbar.css";
import "../css/footer.css";

function App() {
  const location = useLocation();
  const { authMember, setAuthMember, setLikedIds } = useGlobals();
  const [signupOpen, setSignupOpen] = useState<boolean>(false);
  const [loginOpen, setLoginOpen] = useState<boolean>(false);
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

  /** logout after a long time without activity **/
  useIdleLogout(() => setLoginOpen(true));

  /** refresh member data (points, image) when the app opens **/
  useEffect(() => {
    if (!authMember) return;
    const member = new MemberService();
    member
      .getMemberDetail()
      .then((data) => setAuthMember(data))
      .catch((err) => {
        // token expired or user blocked => logout on the client too
        if (err?.response?.status === 401) {
          localStorage.removeItem("memberData");
          setAuthMember(null);
        }
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /** saved flights of the member (for the hearts) **/
  useEffect(() => {
    localStorage.removeItem("cartData"); // the old basket is not used anymore
    if (!authMember) {
      setLikedIds([]);
      return;
    }
    const flight = new FlightService();
    flight
      .getLikedFlights()
      .then((data) => setLikedIds(data.map((ele) => ele._id)))
      .catch((err) => console.log(err));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authMember?._id]);

  /** HANDLERS **/
  const handleSignupClose = () => setSignupOpen(false);
  const handleLoginClose = () => setLoginOpen(false);
  const handleLogoutClick = (e: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(e.currentTarget);
  };
  const handleCloseLogout = () => setAnchorEl(null);

  const handleLogoutRequest = async () => {
    try {
      const member = new MemberService();
      await member.logout();

      await sweetTopSuccessAlert("success", 700);
      setAuthMember(null);
    } catch (err) {
      console.log(err);
      sweetErrorHandling(Messages.error1);
    }
  };

  const navbarProps = {
    setSignupOpen,
    setLoginOpen,
    anchorEl,
    handleLogoutClick,
    handleCloseLogout,
    handleLogoutRequest,
  };

  return (
    <>
      {location.pathname === "/" ? (
        <HomeNavbar {...navbarProps} />
      ) : (
        <OtherNavbar {...navbarProps} />
      )}

      <Switch>
        <Route path="/flights">
          <FlightsPage />
        </Route>
        <Route path="/checkout/:flightId">
          <CheckoutPage />
        </Route>
        <Route path="/payment/:bookingId">
          <PaymentPage />
        </Route>
        <Route path="/saved">
          <SavedPage />
        </Route>
        <Route path="/bookings">
          <BookingsPage />
        </Route>
        <Route path="/member-page">
          <UserPage />
        </Route>
        <Route path="/help">
          <HelpPage />
        </Route>
        <Route path="/">
          <HomePage />
        </Route>
      </Switch>

      <Footer />

      <AuthenticationModal
        signupOpen={signupOpen}
        loginOpen={loginOpen}
        handleSignupClose={handleSignupClose}
        handleLoginClose={handleLoginClose}
      />
    </>
  );
}

export default App;
