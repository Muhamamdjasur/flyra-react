import { Messages } from "../../lib/config";
import { Flight } from "../../lib/types/flight";
import { sweetErrorHandling } from "../../lib/sweetAlert";
import FlightService from "../services/FlightService";
import { useGlobals } from "./useGlobal";

/** saved (liked) flights: like <=> unlike from any page **/
const useLikes = () => {
  const { authMember, likedIds, setLikedIds } = useGlobals();

  const isLiked = (flightId: string) => likedIds.includes(flightId);

  /** returns the flight with the new like count, or null **/
  const toggleLike = async (flightId: string): Promise<Flight | null> => {
    try {
      if (!authMember) throw new Error(Messages.error2);

      const flight = new FlightService();
      const result = await flight.likeFlight(flightId);

      setLikedIds(
        isLiked(flightId)
          ? likedIds.filter((id) => id !== flightId)
          : [flightId, ...likedIds]
      );
      return result;
    } catch (err) {
      console.log(err);
      sweetErrorHandling(err).then();
      return null;
    }
  };

  return { likedIds, isLiked, toggleLike };
};

export default useLikes;
