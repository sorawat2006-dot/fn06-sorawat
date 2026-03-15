'use client'
import Image from "next/image";
import { Rating } from "@mui/material";

type CardProps = {
  venueName: string;
  imgSrc: string;
  rating: number;
  onRatingChange: (venueName: string, rating: number) => void;
};

export default function Card({ venueName, imgSrc, rating, onRatingChange }: CardProps) {
  return (
    <div className="w-[350px] rounded-lg bg-white shadow-lg p-5">
      <Image
        src={imgSrc}
        alt={venueName}
        width={350}
        height={250}
        className="w-full rounded-lg"
      />
      <div className="pt-5 text-xl font-medium">{venueName}</div>

      <Rating
        id={`${venueName} Rating`}
        name={`${venueName} Rating`}
        data-testid={`${venueName} Rating`}
        value={rating}
        onChange={(event, newValue) => onRatingChange(venueName, newValue ?? 0)}
      />
    </div>
  );
}