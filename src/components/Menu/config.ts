import { MenuEntry } from '@pancakeswap-libs/uikit'

const config: MenuEntry[] = [
  {
    label: 'Home',
    icon: 'HomeIcon',
    href: 'https://mirai-dex.vercel.app/',
  },
  {
    label: 'Trade',
    icon: 'TradeIcon',
    initialOpenState: true,
    items: [
      {
        label: 'Exchange',
        href: '/swap',
      },
      {
        label: 'Liquidity',
        href: '/pool',
      },
    ],
  },
  {
    label: 'Mirai Farms',
    icon: 'FarmIcon',
    href: 'https://mirai-dex.vercel.app/farms',
  },
  {
    label: 'Mirai Pools',
    icon: 'PoolIcon',
    href: 'https://mirai-dex.vercel.app/syrup',
  },
]
export default config
