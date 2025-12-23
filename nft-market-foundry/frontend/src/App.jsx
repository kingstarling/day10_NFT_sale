import { useState, useEffect } from 'react'
import { BrowserProvider, Contract, parseEther, formatEther } from 'ethers'
import { useAppKitAccount, useAppKitProvider } from '@reown/appkit/react'
import { CONTRACTS } from './config'
import './App.css'

// 合约 ABI
const TOKEN_ABI = [
  "function balanceOf(address) view returns (uint256)",
  "function approve(address spender, uint256 amount) external returns (bool)",
  "function allowance(address owner, address spender) view returns (uint256)",
  "function claim() external"
]

const NFT_ABI = [
  "function balanceOf(address) view returns (uint256)",
  "function tokenOfOwnerByIndex(address owner, uint256 index) view returns (uint256)",
  "function ownerOf(uint256 tokenId) view returns (address)",
  "function tokenURI(uint256 tokenId) view returns (string)",
  "function mint() external returns (uint256)",
  "function approve(address to, uint256 tokenId) external",
  "function getApproved(uint256 tokenId) view returns (address)"
]

const MARKET_ABI = [
  "function list(address nftAddr, uint256 tokenId, uint256 price) external",
  "function buyNFT(address nftAddr, uint256 tokenId) external",
  "function getListing(address nftAddr, uint256 tokenId) view returns (address seller, uint256 price)",
  "event NFTListed(address indexed seller, address indexed nftAddr, uint256 indexed tokenId, uint256 price)",
  "event NFTBought(address indexed buyer, address indexed nftAddr, uint256 indexed tokenId, uint256 price)"
]

function App() {
  const { address, isConnected } = useAppKitAccount()
  const { walletProvider } = useAppKitProvider('eip155')

  const [tokenBalance, setTokenBalance] = useState('0')
  const [nftBalance, setNftBalance] = useState('0')
  const [myNFTs, setMyNFTs] = useState([])
  const [listedNFTs, setListedNFTs] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (isConnected && address) {
      loadBalances()
      loadNFTs()
      loadMarketListings()
    }
  }, [isConnected, address])

  const loadBalances = async () => {
    try {
      const provider = new BrowserProvider(walletProvider)
      const tokenContract = new Contract(CONTRACTS.TOKEN, TOKEN_ABI, provider)
      const nftContract = new Contract(CONTRACTS.NFT, NFT_ABI, provider)

      const tokenBal = await tokenContract.balanceOf(address)
      const nftBal = await nftContract.balanceOf(address)

      setTokenBalance(formatEther(tokenBal))
      setNftBalance(nftBal.toString())
    } catch (error) {
      console.error('Error loading balances:', error)
    }
  }

  const loadNFTs = async () => {
    try {
      const provider = new BrowserProvider(walletProvider)
      const nftContract = new Contract(CONTRACTS.NFT, NFT_ABI, provider)
      const marketContract = new Contract(CONTRACTS.MARKET, MARKET_ABI, provider)

      const balance = await nftContract.balanceOf(address)
      const nfts = []

      for (let i = 0; i < balance; i++) {
        const tokenId = await nftContract.tokenOfOwnerByIndex(address, i)
        const tokenURI = await nftContract.tokenURI(tokenId)
        const approved = await nftContract.getApproved(tokenId)

        // 检查是否已上架
        let listing
        try {
          listing = await marketContract.getListing(CONTRACTS.NFT, tokenId)
        } catch {
          listing = { seller: '0x0000000000000000000000000000000000000000', price: 0 }
        }

        nfts.push({
          tokenId: tokenId.toString(),
          tokenURI,
          approved,
          isListed: listing.seller !== '0x0000000000000000000000000000000000000000',
          price: listing.price ? formatEther(listing.price) : '0'
        })
      }

      setMyNFTs(nfts)
    } catch (error) {
      console.error('Error loading NFTs:', error)
    }
  }

  const loadMarketListings = async () => {
    try {
      const provider = new BrowserProvider(walletProvider)
      const marketContract = new Contract(CONTRACTS.MARKET, MARKET_ABI, provider)
      const nftContract = new Contract(CONTRACTS.NFT, NFT_ABI, provider)

      // 监听 NFTListed 事件获取所有上架的 NFT
      const filter = marketContract.filters.NFTListed()
      const events = await marketContract.queryFilter(filter, -10000) // 最近 10000 个块

      const listings = []
      for (const event of events) {
        const { seller, nftAddr, tokenId, price } = event.args

        // 检查是否还在售
        try {
          const currentOwner = await nftContract.ownerOf(tokenId)
          const listing = await marketContract.getListing(nftAddr, tokenId)

          if (listing.seller !== '0x0000000000000000000000000000000000000000' &&
              currentOwner !== address) {
            const tokenURI = await nftContract.tokenURI(tokenId)
            listings.push({
              tokenId: tokenId.toString(),
              seller,
              price: formatEther(price),
              tokenURI
            })
          }
        } catch (error) {
          // NFT 可能已被购买
          continue
        }
      }

      setListedNFTs(listings)
    } catch (error) {
      console.error('Error loading market listings:', error)
    }
  }

  const claimTokens = async () => {
    try {
      setLoading(true)
      const provider = new BrowserProvider(walletProvider)
      const signer = await provider.getSigner()
      const tokenContract = new Contract(CONTRACTS.TOKEN, TOKEN_ABI, signer)

      const tx = await tokenContract.claim()
      await tx.wait()

      alert('Successfully claimed 1000 MTK!')
      await loadBalances()
    } catch (error) {
      console.error('Error claiming tokens:', error)
      alert('Failed to claim tokens')
    } finally {
      setLoading(false)
    }
  }

  const mintNFT = async () => {
    try {
      setLoading(true)
      const provider = new BrowserProvider(walletProvider)
      const signer = await provider.getSigner()
      const nftContract = new Contract(CONTRACTS.NFT, NFT_ABI, signer)

      const tx = await nftContract.mint()
      await tx.wait()

      alert('NFT minted successfully!')
      await loadBalances()
      await loadNFTs()
    } catch (error) {
      console.error('Error minting NFT:', error)
      alert('Failed to mint NFT')
    } finally {
      setLoading(false)
    }
  }

  const approveNFT = async (tokenId) => {
    try {
      setLoading(true)
      const provider = new BrowserProvider(walletProvider)
      const signer = await provider.getSigner()
      const nftContract = new Contract(CONTRACTS.NFT, NFT_ABI, signer)

      const tx = await nftContract.approve(CONTRACTS.MARKET, tokenId)
      await tx.wait()

      alert('NFT approved for listing!')
      await loadNFTs()
    } catch (error) {
      console.error('Error approving NFT:', error)
      alert('Failed to approve NFT')
    } finally {
      setLoading(false)
    }
  }

  const listNFT = async (tokenId) => {
    const price = prompt('Enter price in MTK (e.g., 100):')
    if (!price || isNaN(price)) {
      alert('Invalid price')
      return
    }

    try {
      setLoading(true)
      const provider = new BrowserProvider(walletProvider)
      const signer = await provider.getSigner()
      const marketContract = new Contract(CONTRACTS.MARKET, MARKET_ABI, signer)

      const tx = await marketContract.list(
        CONTRACTS.NFT,
        tokenId,
        parseEther(price)
      )
      await tx.wait()

      alert('NFT listed successfully!')
      await loadNFTs()
      await loadMarketListings()
    } catch (error) {
      console.error('Error listing NFT:', error)
      alert('Failed to list NFT')
    } finally {
      setLoading(false)
    }
  }

  const buyNFT = async (tokenId, price) => {
    try {
      setLoading(true)
      const provider = new BrowserProvider(walletProvider)
      const signer = await provider.getSigner()
      const tokenContract = new Contract(CONTRACTS.TOKEN, TOKEN_ABI, signer)
      const marketContract = new Contract(CONTRACTS.MARKET, MARKET_ABI, signer)

      // 1. 先授权 Token
      const approveTx = await tokenContract.approve(
        CONTRACTS.MARKET,
        parseEther(price)
      )
      await approveTx.wait()

      // 2. 购买 NFT
      const buyTx = await marketContract.buyNFT(CONTRACTS.NFT, tokenId)
      await buyTx.wait()

      alert('NFT purchased successfully!')
      await loadBalances()
      await loadNFTs()
      await loadMarketListings()
    } catch (error) {
      console.error('Error buying NFT:', error)
      alert('Failed to buy NFT')
    } finally {
      setLoading(false)
    }
  }

  if (!isConnected) {
    return (
      <div className="App">
        <div className="connect-prompt">
          <h2>🎨 NFT Market</h2>
          <p>Please connect your wallet to continue</p>
          <appkit-button />
        </div>
      </div>
    )
  }

  return (
    <div className="App">
      <header>
        <h1>🎨 NFT Market</h1>
        <appkit-button />
      </header>

      <div className="container">
        {/* 余额部分 */}
        <div className="section">
          <h2>💰 My Balances</h2>
          <p>MTK Balance: {tokenBalance}</p>
          <p>NFT Balance: {nftBalance}</p>
          <button onClick={claimTokens} disabled={loading}>
            Claim 1000 MTK
          </button>
          <button onClick={mintNFT} disabled={loading}>
            Mint NFT
          </button>
        </div>

        {/* 我的 NFT */}
        <div className="section">
          <h2>🖼️ My NFTs</h2>
          {myNFTs.length === 0 ? (
            <p>No NFTs yet. Mint one!</p>
          ) : (
            <div className="nft-grid">
              {myNFTs.map((nft) => (
                <div key={nft.tokenId} className="nft-card">
                  <h3>NFT #{nft.tokenId}</h3>
                  <p>URI: {nft.tokenURI.substring(0, 30)}...</p>
                  {nft.isListed ? (
                    <div>
                      <span className="badge">Listed for {nft.price} MTK</span>
                    </div>
                  ) : (
                    <div>
                      {nft.approved === CONTRACTS.MARKET ? (
                        <button onClick={() => listNFT(nft.tokenId)} disabled={loading}>
                          List for Sale
                        </button>
                      ) : (
                        <button onClick={() => approveNFT(nft.tokenId)} disabled={loading}>
                          Approve for Listing
                        </button>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* 市场上架的 NFT */}
        <div className="section">
          <h2>🛒 NFTs for Sale</h2>
          {listedNFTs.length === 0 ? (
            <p>No NFTs listed for sale yet.</p>
          ) : (
            <div className="nft-grid">
              {listedNFTs.map((nft) => (
                <div key={nft.tokenId} className="nft-card">
                  <h3>NFT #{nft.tokenId}</h3>
                  <p>Seller: {nft.seller.substring(0, 10)}...</p>
                  <p>Price: {nft.price} MTK</p>
                  <button onClick={() => buyNFT(nft.tokenId, nft.price)} disabled={loading}>
                    Buy NFT
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default App
