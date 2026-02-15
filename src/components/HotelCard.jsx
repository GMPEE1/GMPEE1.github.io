import { useState } from "react";

/* =========================
   Favorite Button
========================= */
function FavoriteButton({ liked, onToggle }) {
  return (
    <button
      onClick={onToggle}
      className="
        absolute top-4 right-4
        bg-white/90 dark:bg-slate-800/90
        backdrop-blur-md
        p-2 rounded-full
        shadow-md
        transition-all duration-300
        hover:scale-110 hover:shadow-lg
      "
    >
      <span
        className={`
          material-symbols-outlined
          transition-all duration-300
          ${liked ? "text-rose-500 scale-110" : "text-slate-400"}
        `}
      >
        favorite
      </span>
    </button>
  );
}

/* =========================
   Rating Stars
========================= */
function RatingStars({ rating }) {
  const stars = Math.round(rating / 2);

  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <span
          key={i}
          className={`material-symbols-outlined text-base ${
            i <= stars
              ? "text-amber-400 drop-shadow-sm"
              : "text-slate-300"
          }`}
        >
          star
        </span>
      ))}
    </div>
  );
}

/* =========================
   Price Section
========================= */
function PriceSection({ price}) {
  const format = (num) =>
    new Intl.NumberFormat("th-TH").format(num);

  return (
    <div className="text-right">

      <div className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
        THB {format(price)}
      </div>

      <div className="text-xs text-slate-400">
        ต่อคืน
      </div>
    </div>
  );
}

/* =========================
   Main Card
========================= */
export default function HotelCard({ hotel }) {
  const {
    name,
    image,
    location,
    rating,
    reviews,
    price,
    soldOut,
    type,
    description,
  } = hotel;

  const [liked, setLiked] = useState(false);

  return (
    <div
      className={`
        group relative
        bg-white dark:bg-slate-900
        border border-slate-200 dark:border-slate-800
        rounded-3xl
        overflow-hidden
        flex flex-col md:flex-row
        transition-all duration-500

        ${
          soldOut
            ? "opacity-60 grayscale"
            : `
              hover:shadow-2xl
              hover:-translate-y-2
              hover:border-blue-300
            `
        }
      `}
    >
      {/* IMAGE */}
      <div className="relative w-full md:w-[420px] h-64 md:h-auto overflow-hidden">

        <img
          src={image}
          alt={name}
          className="
            w-full h-full object-cover
            transition duration-700
            group-hover:scale-110
          "
        />

        {/* gradient overlay */}
        <div className="
          absolute inset-0
          bg-gradient-to-t
          from-black/40
          via-black/10
          to-transparent
        " />

        <FavoriteButton
          liked={liked}
          onToggle={() => setLiked(!liked)}
        />

        {/* rating badge */}
        <div className="
          absolute bottom-4 left-4
          bg-white dark:bg-slate-800
          px-3 py-1.5
          rounded-full
          shadow-md
          text-sm font-semibold
        ">
          ⭐ {rating}
        </div>

        {soldOut && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <span className="bg-white text-black px-6 py-2 rounded-full font-medium shadow-lg">
              Sold Out
            </span>
          </div>
        )}
      </div>

      {/* CONTENT */}
      <div className="flex flex-col justify-between flex-1 p-8">

        {/* TOP */}
        <div>

          <div className="flex justify-between">

            <div>
              <h3 className="
                text-2xl font-bold
                group-hover:text-blue-600
                transition
              ">
                {name}
              </h3>

              <RatingStars rating={rating} />

              <div className="text-sm text-slate-400 mt-1">
                {reviews} รีวิว
              </div>
            </div>

          </div>

          {/* location */}
          <div className="
            flex items-center gap-1
            text-slate-500 text-sm mt-3
          ">
            <span className="material-symbols-outlined text-base">
              location_on
            </span>
            {location}
          </div>
          
          {/* description */}
          <p className="
            text-sm text-slate-500
            mt-4 leading-relaxed
            line-clamp-2
          ">
            {description}
          </p>

        </div>

        {/* BOTTOM */}
        <div className="flex justify-between items-end mt-8">

          <PriceSection
            price={price}
          />

          <button
            disabled={soldOut}
            className={`
              px-7 py-3
              rounded-full
              font-semibold
              text-sm
              transition-all duration-300

              ${
                soldOut
                  ? "bg-slate-300 text-slate-500"
                  : `
                    bg-gradient-to-r
                    from-blue-600 to-indigo-600
                    text-white

                    hover:scale-105
                    hover:shadow-lg
                  `
              }
            `}
          >
            จองเลย
          </button>

        </div>

      </div>

    </div>
  );
}
