import { createAppKit } from '@reown/appkit/react'
import { EthersAdapter } from '@reown/appkit-adapter-ethers'
import { sepolia } from '@reown/appkit/networks'

// 从 https://cloud.walletconnect.com 获取
export const projectId = '345e23798fb1293f14c5564bd8f42f91'

// 部署后填入合约地址
export const CONTRACTS = {
  TOKEN: '0x9eF0aCCe9E5680dE605E43e14b0D63Dd8c234030',
  NFT: '0xB63B8a5e525FE3014F1D64D52b15Df8A32BF7180',
  MARKET: '0x090592314f49e7F282b66730253CA34Ae30e1c93'
}

createAppKit({
  adapters: [new EthersAdapter()],
  networks: [sepolia],
  metadata: {
    name: 'NFT Market',
    description: 'NFT Marketplace',
    url: 'https://myapp.com',
    icons: ['https://avatars.githubusercontent.com/u/37784886']
  },
  projectId,
  features: {
    analytics: false
  }
})

