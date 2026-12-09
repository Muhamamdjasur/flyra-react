import React, { ReactNode, useState } from "react";
import Cookies from "universal-cookie";
import { Member } from "../../lib/types/member";
import { GlobalContext } from "../hooks/useGlobal";
import { isIdleExpired } from "../../lib/config";

const ContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  /** runs once when the app opens: no token, or the user came back
   * after a long time => start logged out **/
  const [authMember, setAuthMember] = useState<Member | null>(() => {
    const cookies = new Cookies();
    if (!cookies.get("accessToken") || isIdleExpired()) {
      localStorage.removeItem("memberData");
      return null;
    }
    const memberData = localStorage.getItem("memberData");
    return memberData ? JSON.parse(memberData) : null;
  });
  const [bookingBuilder, setBookingBuilder] = useState<Date>(new Date());
  const [likedIds, setLikedIds] = useState<string[]>([]);

  return (
    <GlobalContext.Provider
      value={{
        authMember,
        setAuthMember,
        bookingBuilder,
        setBookingBuilder,
        likedIds,
        setLikedIds,
      }}
    >
      {children}
    </GlobalContext.Provider>
  );
};

export default ContextProvider;
