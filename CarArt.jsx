// Vizaton makinën sipas kategorisë. Nëse ka foto (image), shfaq foton.
const HATCH = ['M46 134Q38 130 40 112Q42 92 56 84L78 52Q84 44 98 43L196 42Q214 42 228 52L268 82L328 91Q356 96 358 114V128Q357 134 348 134Z', 'M84 80L98 57Q101 52 108 52H162V80ZM170 52H196Q208 52 218 59L248 80H170Z'];
const SHAPES = {
  Sedan: ['M36 134Q30 130 31 112Q32 92 44 88L88 82L122 52Q132 44 148 43H204Q220 43 233 52L272 82L336 91Q364 96 366 114V128Q365 134 356 134Z', 'M104 80L130 57Q135 52 144 52H172V80ZM180 52H203Q214 52 223 59L251 80H180Z'],
  SUV: ['M42 130Q34 126 35 102Q36 82 46 74L64 38Q69 28 84 27L206 26Q222 26 234 36L274 72L336 80Q362 85 364 105V122Q363 130 354 130Z', 'M72 69L86 42Q89 37 96 37H112V69ZM120 37H174V69H120ZM182 37H205Q214 37 222 43L252 69H182Z'],
  Van: ['M34 134Q28 132 28 120L30 34Q31 20 48 19L236 18Q254 18 266 30L308 76L348 88Q368 94 369 113V128Q368 134 358 134Z', 'M44 32H116V68H44ZM126 32H202V68H126ZM212 32H238Q246 32 252 38L282 72H212Z'],
};

export default function CarArt({ car }) {
  const name = `${car.brand} ${car.model}`;
  if (car.image) return <img className="car-art" src={car.image} alt={name} />;
  const [body, glass] = SHAPES[car.category] || HATCH;
  return (
    <svg className="car-art" viewBox="0 0 400 165" role="img" aria-label={name}>
      <path d={body} fill={car.color} stroke="#1a2028" strokeWidth="2.5" />
      <path d={glass} fill="#4d6377" />
      <path d="M336 97L355 102V109L340 107Z" fill="#fff3c4" />
      {[98, 304].map((x) => (
        <g key={x}>
          <circle cx={x} cy="127" r="29" fill="#1a2028" />
          <circle cx={x} cy="127" r="16" fill="#c6ced7" />
        </g>
      ))}
    </svg>
  );
}
