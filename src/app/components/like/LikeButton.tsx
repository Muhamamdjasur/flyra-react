import React from "react";
import IconButton from "@mui/material/IconButton";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import { Flight } from "../../../lib/types/flight";
import useLikes from "../../hooks/useLikes";

interface LikeButtonProps {
  flightId: string;
  className?: string;
  onLiked?: (flight: Flight) => void; // new like count
}

export default function LikeButton(props: LikeButtonProps) {
  const { flightId, className, onLiked } = props;
  const { isLiked, toggleLike } = useLikes();
  const liked = isLiked(flightId);

  /** HANDLERS **/
  const likeHandler = async (e: React.MouseEvent) => {
    e.stopPropagation(); // the card under the button is not opened
    const result = await toggleLike(flightId);
    if (result && onLiked) onLiked(result);
  };

  return (
    <IconButton
      className={`like-btn ${liked ? "liked" : ""} ${className ?? ""}`}
      aria-label={liked ? "remove from saved" : "save flight"}
      onClick={likeHandler}
    >
      {liked ? <FavoriteIcon /> : <FavoriteBorderIcon />}
    </IconButton>
  );
}
