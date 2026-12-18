import { formatPrice, type MenuItem } from '../../data/menuData'

export function MenuItemRow({ item }: { item: MenuItem }) {
  return (
    <article>
      <h3>{item.name}</h3>
      {item.price !== undefined && <strong>{formatPrice(item.price)}</strong>}
      {item.description && <p>{item.description}</p>}
      {item.prices && (
        <dl>
          {item.prices.map(({ label, price }) => (
            <div key={label}><dt>{label}</dt><dd>{formatPrice(price)}</dd></div>
          ))}
        </dl>
      )}
    </article>
  )
}
