type CardProps = {
  venueName: string
  imgSrc: string
}

export default function Card({ venueName, imgSrc }: CardProps) {
  return (
    <div className="w-[300px] rounded-[10px] overflow-hidden shadow-[0px_4px_10px_rgba(0,0,0,0.2)] my-5 mx-auto bg-white">
      
      <img
        src={imgSrc}
        alt={venueName}
            className="w-full h-[180px] object-cover"
      />

      <div
        className="p-4"
        >
        <h2>
          {venueName}
        </h2>

        <p>
          A perfect venue for weddings, conferences and celebrations.
        </p>
      </div>

    </div>
  )
}