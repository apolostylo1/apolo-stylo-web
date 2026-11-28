type Props = {
  stock: boolean;
  className?: string;
};

export default function StockBadge({ stock, className = "" }: Props) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 text-xs font-medium ${
        stock ? "text-stock" : "text-nostock"
      } ${className}`}
    >
      <span
        aria-hidden="true"
        className={`size-1.5 rounded-full ${stock ? "bg-stock" : "bg-nostock"}`}
      />
      {stock ? "En stock" : "Sin stock"}
    </span>
  );
}
