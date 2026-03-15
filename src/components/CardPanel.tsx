'use client'
import Card from "@/components/Card";
import { useReducer, useState } from "react";

type RatingAction = {
  type: "set";
  venueName: string;
  rating: number;
};

function ratingReducer(state: Map<string, number>, action: RatingAction) {
  const newState = new Map(state);

  switch (action.type) {
    case "set":
      newState.set(action.venueName, action.rating);
      return newState;
    default:
      return state;
  }
}

export default function CardPanel() {
  const initialRatings = new Map<string, number>([
    ["The Bloom Pavilion", 0],
    ["Spark Space", 0],
    ["The Grand Table", 0],
  ]);

  const [venueRatings, dispatch] = useReducer(ratingReducer, initialRatings);
  const [visibleList, setVisibleList] = useState<string[]>([
    "The Bloom Pavilion",
    "Spark Space",
    "The Grand Table",
  ]);

  const handleRatingChange = (venueName: string, rating: number) => {
    dispatch({
      type: "set",
      venueName,
      rating,
    });

    if (!visibleList.includes(venueName)) {
      setVisibleList([...visibleList, venueName]);
    }
  };

  const handleRemove = (venueName: string) => {
    setVisibleList(visibleList.filter((name) => name !== venueName));
  };

  return (
    <div>
      <div className="flex flex-row justify-center gap-16 px-10 py-10">
        <Card
          venueName="The Bloom Pavilion"
          imgSrc="/img/bloom.jpg"
          rating={venueRatings.get("The Bloom Pavilion") ?? 0}
          onRatingChange={handleRatingChange}
        />
        <Card
          venueName="Spark Space"
          imgSrc="/img/sparkspace.jpg"
          rating={venueRatings.get("Spark Space") ?? 0}
          onRatingChange={handleRatingChange}
        />
        <Card
          venueName="The Grand Table"
          imgSrc="/img/grandtable.jpg"
          rating={venueRatings.get("The Grand Table") ?? 0}
          onRatingChange={handleRatingChange}
        />
      </div>

      <div className="mx-10 my-5 space-y-2">
        {visibleList.map((venueName) => (
          <div
            key={venueName}
            data-testid={venueName}
            className="rounded-md bg-slate-200 px-4 py-2 cursor-pointer"
            onClick={() => handleRemove(venueName)}
          >
            {venueName} Rating : {venueRatings.get(venueName) ?? 0}
          </div>
        ))}
      </div>
    </div>
  );
}