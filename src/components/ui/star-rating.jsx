"use client";
import { IconStarFilled } from "@tabler/icons-react";
import { useState } from "react";

export function StarRating({
    initialRating = 0,
    onRatingChange,
    size = 15,
    interactive = false,
    maxStars = 5
}) {
    const [rating, setRating] = useState(initialRating);
    const [hoverRating, setHoverRating] = useState(0);

    const handleMouseEnter = (starIndex) => {
        if (interactive) {
            setHoverRating(starIndex);
        }
    };

    const handleMouseLeave = () => {
        if (interactive) {
            setHoverRating(0);
        }
    };

    const handleClick = (starIndex) => {
        if (interactive) {
            setRating(starIndex);
            onRatingChange?.(starIndex);
        }
    };

    return (
        <div className="relative flex items-center">
            <div className="absolute z-10 flex">
                {[...Array(Math.min(hoverRating || rating, maxStars))].map((_, index) => (
                    <IconStarFilled
                        key={index}
                        size={size}
                        className="text-yellow-500 cursor-pointer"
                        onMouseEnter={() => handleMouseEnter(index + 1)}
                        onMouseLeave={handleMouseLeave}
                        onClick={() => handleClick(index + 1)}
                    />
                ))}
            </div>
            <div className="absolute flex">
                {[...Array(maxStars)].map((_, index) => (
                    <IconStarFilled
                        key={index}
                        size={size}
                        className="text-yellow-200 cursor-pointer"
                        onMouseEnter={() => handleMouseEnter(index + 1)}
                        onMouseLeave={handleMouseLeave}
                        onClick={() => handleClick(index + 1)}
                    />
                ))}
            </div>
        </div>
    );
} 