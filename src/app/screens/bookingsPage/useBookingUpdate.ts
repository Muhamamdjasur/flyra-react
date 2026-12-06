import { Messages } from "../../../lib/config";
import { BookingStatus } from "../../../lib/enums/booking.enum";
import { sweetConfirm, sweetErrorHandling } from "../../../lib/sweetAlert";
import { useGlobals } from "../../hooks/useGlobal";
import BookingService from "../../services/BookingService";
import MemberService from "../../services/MemberService";

/** asks, changes the status, opens the next tab and refreshes the lists **/
const useBookingUpdate = (setValue: (input: string) => void) => {
  const { authMember, setAuthMember, setBookingBuilder } = useGlobals();

  return async (
    bookingId: string,
    bookingStatus: BookingStatus,
    question: string,
    nextTab: string
  ) => {
    try {
      if (!authMember) throw new Error(Messages.error2);
      const confirmation = await sweetConfirm(question);
      if (!confirmation) return;

      const booking = new BookingService();
      await booking.updateBooking({ bookingId, bookingStatus });

      setValue(nextTab);
      setBookingBuilder(new Date());

      // points change after payment or cancel
      const member = new MemberService();
      setAuthMember(await member.getMemberDetail());
    } catch (err) {
      console.log(err);
      setBookingBuilder(new Date()); // the booking may be cancelled already: refresh the lists
      sweetErrorHandling(err).then();
    }
  };
};

export default useBookingUpdate;
