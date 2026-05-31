import { motion } from 'framer-motion'
import { Flex } from './Flex'
import { Text } from './Text'
import type { MenuItem } from '../data/menuData'
import { formatPrice } from '../data/menuData'

interface MenuItemRowProps {
  item: MenuItem
  index: number
}

export function MenuItemRow({ item, index }: MenuItemRowProps) {
  return (
    <motion.div
      className={`menu-item${item.highlight ? ' menu-item--highlight' : ''}`}
      initial={{ opacity: 0, x: -24 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ x: 6 }}
    >
      <Flex direction="row" align="flex-start" justify="space-between" gap="1.5rem" className="menu-item__row">
        <Flex gap="0.35rem" className="menu-item__content">
          <Text variant="item" as="h3">
            {item.name}
          </Text>
          {item.description && (
            <Text variant="detail" as="p">
              {item.description}
            </Text>
          )}
          {item.prices && (
            <Flex direction="row" wrap="wrap" gap="0.75rem 1.5rem" className="menu-item__variants">
              {item.prices.map((option) => (
                <Flex key={option.label} direction="row" align="center" gap="0.5rem">
                  <Text variant="detail" as="span">
                    {option.label}
                  </Text>
                  <Text variant="price" as="span">
                    {formatPrice(option.price)}
                  </Text>
                </Flex>
              ))}
            </Flex>
          )}
        </Flex>
        {item.price !== undefined && (
          <Text variant="price" as="span" className="menu-item__price">
            {formatPrice(item.price)}
          </Text>
        )}
      </Flex>
    </motion.div>
  )
}
