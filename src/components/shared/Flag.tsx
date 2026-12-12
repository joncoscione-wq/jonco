// Banderas como imagen (Windows no muestra los emojis de banderas: aparecen como letras)
export const Flag = ({ code, size = 16, className = "" }: { code: string; size?: number; className?: string }) => (
  <img
    src={`https://flagcdn.com/w40/${code.toLowerCase()}.png`}
    alt={code.toUpperCase()}
    width={size}
    height={Math.round(size * 0.75)}
    className={`inline-block rounded-[2px] object-cover ${className}`}
    style={{ width: size, height: Math.round(size * 0.75) }}
    loading="lazy"
  />
);
