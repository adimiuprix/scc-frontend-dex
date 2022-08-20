import { MenuEntry } from '@pancakeswap-libs/uikit'

const config: MenuEntry[] = [
  {
    label: 'Home',
    icon: 'HomeIcon',
    href: 'https://scc-frontend-dex.vercel.app/',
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
    href: 'https://scc-frontend-dex.vercel.app/farms',
  },
  {
    label: 'Mirai Pools',
    icon: 'PoolIcon',
    href: 'https://scc-frontend-dex.vercel.app/syrup',
  },
]
export default config
