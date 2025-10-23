const style = "text-start text-sm font-bold text-secondary uppercase";
export function ShoppingCartThead() {
  return (
    <thead className="pb-6">
      <tr>
        <th className={style}>produto</th>
        <th className={style}>qtd</th>
        <th className={style}>subtotal</th>
        <th className="w-8"></th>
      </tr>
    </thead>
  );
}
