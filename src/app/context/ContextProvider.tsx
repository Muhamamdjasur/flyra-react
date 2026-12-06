import React, { ReactNode, useState } from "react";
import Cookies from "universal-cookie";
import { Member } from "../../lib/types/member";
import { GlobalContext } from "../hooks/useGlobal";

const ContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const cookies = new Cookies();
  if (!cookies.get("accessToken")) localStorage.removeItem("memberData");

  const [authMember, setAuthMember] = useState<Member | null>(
    localStorage.getItem("memberData")
      ? JSON.parse(localStorage.getItem("memberData") as string)
      : null
  );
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
