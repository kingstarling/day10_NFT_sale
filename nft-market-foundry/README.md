# 🎨 NFT Marketplace

A decentralized NFT trading marketplace built on Ethereum, using ERC20 tokens as the payment method.

## 📋 Overview

This project implements a complete NFT marketplace featuring:
- 🪙 **ERC20 Token (MTK)** - Payment token system
- 🖼️ **ERC721 NFT** - Mintable and tradable NFTs
- 🛒 **NFT Market** - Decentralized trading platform
- 💻 **Web3 Frontend** - User-friendly interface

## 🛠️ Tech Stack

### Smart Contracts
- **Solidity** ^0.8.20
- **Foundry** - Development framework
- **OpenZeppelin** - Contract library

### Frontend
- **React** + **Vite**
- **ethers.js** v6
- **Reown AppKit** - Wallet connection

## 📁 Project Structure

nft-market-foundry/
├── src/
│   ├── MyToken.sol        # ERC20 token contract
│   ├── MyNFT.sol          # ERC721 NFT contract
│   └── NFTMarket.sol      # Marketplace contract
├── script/
│   └── Deploy.s.sol       # Deployment script
├── test/
│   └── NFTMarket.t.sol    # Test suite
├── frontend/
│   ├── src/
│   │   ├── App.jsx        # Main application
│   │   ├── config.js      # Contract configuration
│   │   └── main.jsx       # Entry point
│   └── package.json
└── foundry.toml

复制

## 🚀 Quick Start

### 1. Prerequisites

```bash
# Install Foundry
curl -L https://foundry.paradigm.xyz | bash
foundryup

# Clone the project
cd ~/Desktop/ETHChingMai/day10/nft-market-foundry

# Install dependencies
forge install
2. Environment Setup
Create a .env file:

复制
SEPOLIA_RPC_URL=https://eth-sepolia.g.alchemy.com/v2/YOUR_API_KEY
PRIVATE_KEY=your_private_key_here
ETHERSCAN_API_KEY=your_etherscan_api_key
3. Compile Contracts
复制
forge build
4. Run Tests
复制
forge test
forge test -vvv  # Verbose output
5. Deploy Contracts
复制
source .env
forge script script/Deploy.s.sol:DeployScript \
  --rpc-url $SEPOLIA_RPC_URL \
  --private-key $PRIVATE_KEY \
  --broadcast
6. Launch Frontend
复制
cd frontend

# Install dependencies
npm install

# Update contract addresses
nano src/config.js

# Start development server
npm run dev
Visit http://localhost:5173

📝 Smart Contract Documentation
MyToken.sol (ERC20)
Test token used for marketplace transactions.

Key Features:

✅ Standard ERC20 functionality
✅ claim() - Mint 1000 MTK per call (for testing)
复制
function claim() external {
    _mint(msg.sender, 1000 * 10**18);
}
MyNFT.sol (ERC721)
NFT contract with minting and metadata support.

Key Features:

✅ Standard ERC721 functionality
✅ mint() - Mint new NFTs
✅ Auto-generated tokenURI
复制
function mint() external returns (uint256) {
    uint256 tokenId = _tokenIdCounter;
    _tokenIdCounter++;
    _safeMint(msg.sender, tokenId);
    _setTokenURI(tokenId, uri);
    return tokenId;
}
NFTMarket.sol
Decentralized NFT trading marketplace.

Key Functions:

List NFT
复制
function list(address nftAddr, uint256 tokenId, uint256 price) external
Requires: Must be NFT owner
Requires: NFT approved to marketplace
Effect: Lists NFT for sale
Buy NFT
复制
function buyNFT(address nftAddr, uint256 tokenId) external
Automatically transfers MTK to seller
Automatically transfers NFT to buyer
Removes listing
Delist NFT
复制
function delist(address nftAddr, uint256 tokenId) external
Only seller can delist
Removes listing information
Get Listing
复制
function getListing(address nftAddr, uint256 tokenId) 
    external view returns (address seller, uint256 price)
💡 User Guide
Seller Workflow
Claim Tokens

复制
Click "Claim 1000 MTK"
Mint NFT

复制
Click "Mint NFT"
Approve NFT

复制
In "My NFTs", click "Approve for Listing"
List NFT

复制
Click "List for Sale"
Enter price (e.g., 100)
Confirm transaction
Buyer Workflow
Claim Tokens

复制
Click "Claim 1000 MTK"
Browse Market

复制
Check "NFTs for Sale" section
Purchase NFT

复制
Click "Buy NFT"
Confirm transaction (auto-approves MTK and purchases)
🔍 Contract Addresses (Sepolia Testnet)
复制
export const CONTRACTS = {
  TOKEN: '0xYourTokenAddress',
  NFT: '0xYourNFTAddress',
  MARKET: '0xYourMarketAddress'
}
📌 Update addresses in frontend/src/config.js after deployment

🧪 Testing
Run All Tests
复制
forge test
Coverage Report
复制
forge coverage
Gas Report
复制
forge test --gas-report
📊 Events
NFTListed
复制
event NFTListed(
    address indexed seller,
    address indexed nftAddr,
    uint256 indexed tokenId,
    uint256 price
);
NFTBought
复制
event NFTBought(
    address indexed buyer,
    address indexed nftAddr,
    uint256 indexed tokenId,
    uint256 price
);
⚠️ Security Considerations
Approval Check - NFT must be approved before listing
Price Validation - Price must be greater than 0
Ownership Verification - Only owner can list NFT
Reentrancy Protection - State deleted before external calls
Token Approval - Buyer must approve sufficient MTK
🐛 Troubleshooting
Q: Why is "NFTs for Sale" empty?
A: This is normal! This section only shows NFTs listed by other users, not your own.

Q: Listing failed with "Market not approved"?
A: Click "Approve for Listing" first to approve the NFT.

Q: Purchase failed with "Payment failed"?
A: Ensure you have enough MTK and have approved the marketplace contract.

Q: How to get test ETH?
A: Visit Sepolia Faucet

🔗 Resources
Foundry Documentation
OpenZeppelin Contracts
ethers.js Documentation
Sepolia Testnet
📈 Future Improvements
 Auction functionality
 Multi-token payment support
 Royalty distribution
 NFT image preview
 Batch listing
 Price history tracking
 Offer system
📄 License
MIT License

👨‍💻 Author
ETH ChiangMai Bootcamp - Day 10 Project

🙏 Acknowledgments
OpenZeppelin for secure contract libraries
Foundry team for excellent development tools
Ethereum community for support
⭐ If this project helps you, please give it a Star!

📸 Screenshots
Main Interface
复制
🎨 NFT Market
├── 💰 My Balances
│   ├── MTK Balance: 1001000.0
│   └── NFT Balance: 1
├── 🖼️ My NFTs
│   └── NFT #0 (Listed for 100.0 MTK)
└── 🛒 NFTs for Sale
    └── (NFTs from other users)
🎓 Learning Objectives
ERC20 Token Standard - Fungible token implementation
ERC721 NFT Standard - Non-fungible token implementation
Smart Contract Interaction - Cross-contract calls and approvals
Event Listening - Tracking on-chain activities
Web3 Frontend Development - Using ethers.js
Wallet Integration - MetaMask connection and transaction signing
📚 Further Reading
ERC20 Standard
ERC721 Standard
Solidity Documentation
Smart Contract Best Practices
🌐 Multi-Language Support
中文文档
English Documentation
🔐 Security Audit Checklist
 Reentrancy protection
 Access control
 Input validation
 Integer overflow protection (Solidity 0.8+)
 Proper use of transfer vs call
 Event emission for state changes
📊 Gas Optimization
The contracts are optimized for gas efficiency:

Using delete to clear storage
Efficient data structures
Minimal storage operations
Batch operations where possible
🧩 Architecture
复制
┌─────────────┐
│   Frontend  │
│   (React)   │
└──────┬──────┘
       │
       ├──────────────┬──────────────┬──────────────┐
       │              │              │              │
       ▼              ▼              ▼              ▼
┌──────────┐   ┌──────────┐   ┌──────────┐   ┌──────────┐
│ MyToken  │   │  MyNFT   │   │NFTMarket │   │ Wallet   │
│ (ERC20)  │   │ (ERC721) │   │          │   │(MetaMask)│
└──────────┘   └──────────┘   └──────────┘   └──────────┘
🎯 Key Features
For Users
✅ Easy wallet connection
✅ One-click token claiming
✅ Simple NFT minting
✅ Intuitive listing interface
✅ Seamless buying experience
For Developers
✅ Clean contract architecture
✅ Comprehensive test coverage
✅ Well-documented code
✅ Easy deployment process
✅ Modular design
🚦 Development Workflow
Write Tests → forge test
Implement Features → Edit contracts
Run Tests → Verify functionality
Deploy to Testnet → Test in real environment
Frontend Integration → Connect UI
User Testing → Gather feedback
Deploy to Mainnet → Production release
📈 Performance Metrics
Operation	Gas Cost (approx.)
Claim Tokens	~50,000
Mint NFT	~150,000
Approve NFT	~50,000
List NFT	~80,000
Buy NFT	~120,000
🛡️ Testing Strategy
Unit Tests - Individual function testing
Integration Tests - Contract interaction testing
Fuzz Testing - Random input testing
Gas Optimization - Cost analysis
🌟 Best Practices Implemented
Check-Effects-Interactions pattern
Pull over Push for payments
Fail early and fail loud
Proper error messages
Event emission for all state changes
Access control modifiers
💻 Development Commands
复制
# Compile
forge build

# Test
forge test

# Test with gas report
forge test --gas-report

# Coverage
forge coverage

# Format code
forge fmt

# Deploy
forge script script/Deploy.s.sol --broadcast

# Verify on Etherscan
forge verify-contract <address> <contract> --chain sepolia
🤝 Contributing
Contributions are welcome! Please follow these steps:

Fork the repository
Create a feature branch
Commit your changes
Push to the branch
Open a Pull Request
📞 Support
Issues: GitHub Issues
Discussions: GitHub Discussions
Email: your-email@example.com
🎉 Milestones
 Basic ERC20 token
 Basic ERC721 NFT
 Marketplace contract
 Frontend interface
 Testing suite
 Documentation
 Mainnet deployment
 Advanced features
🚀 Happy Building!

Made with ❤️ by ETH ChiangMai Bootcamp


# 🎨 NFT 市场项目

一个基于以太坊的去中心化 NFT 交易市场，使用 ERC20 代币作为支付方式。

## 📋 项目简介

本项目实现了一个完整的 NFT 市场，包括：
- 🪙 **ERC20 代币 (MTK)** - 用于支付的代币系统
- 🖼️ **ERC721 NFT** - 可铸造和交易的 NFT
- 🛒 **NFT 市场** - 去中心化的交易市场
- 💻 **Web3 前端** - 用户友好的交互界面

## 🛠️ 技术栈

### 智能合约
- **Solidity** ^0.8.20
- **Foundry** - 开发框架
- **OpenZeppelin** - 合约库

### 前端
- **React** + **Vite**
- **ethers.js** v6
- **Reown AppKit** - 钱包连接

## 📁 项目结构

nft-market-foundry/
├── src/
│   ├── MyToken.sol        # ERC20 代币合约
│   ├── MyNFT.sol          # ERC721 NFT 合约
│   └── NFTMarket.sol      # 市场合约
├── script/
│   └── Deploy.s.sol       # 部署脚本
├── test/
│   └── NFTMarket.t.sol    # 测试文件
├── frontend/
│   ├── src/
│   │   ├── App.jsx        # 主应用
│   │   ├── config.js      # 合约配置
│   │   └── main.jsx       # 入口文件
│   └── package.json
└── foundry.toml

复制

## 🚀 快速开始

### 1. 环境准备

```bash
# 安装 Foundry
curl -L https://foundry.paradigm.xyz | bash
foundryup

# 克隆项目
cd ~/Desktop/ETHChingMai/day10/nft-market-foundry

# 安装依赖
forge install
2. 配置环境变量
创建 .env 文件：

复制
SEPOLIA_RPC_URL=https://eth-sepolia.g.alchemy.com/v2/YOUR_API_KEY
PRIVATE_KEY=your_private_key_here
ETHERSCAN_API_KEY=your_etherscan_api_key
3. 编译合约
复制
forge build
4. 运行测试
复制
forge test
forge test -vvv  # 详细输出
5. 部署合约
复制
source .env
forge script script/Deploy.s.sol:DeployScript \
  --rpc-url $SEPOLIA_RPC_URL \
  --private-key $PRIVATE_KEY \
  --broadcast
6. 启动前端
复制
cd frontend

# 安装依赖
npm install

# 更新合约地址
nano src/config.js

# 启动开发服务器
npm run dev
访问 http://localhost:5173

📝 智能合约说明
MyToken.sol (ERC20)
测试代币，用于市场交易。

主要功能：

✅ 标准 ERC20 功能
✅ claim() - 每次领取 1000 MTK（测试用）
复制
function claim() external {
    _mint(msg.sender, 1000 * 10**18);
}
MyNFT.sol (ERC721)
NFT 合约，支持铸造和元数据。

主要功能：

✅ 标准 ERC721 功能
✅ mint() - 铸造新 NFT
✅ 自动生成 tokenURI
复制
function mint() external returns (uint256) {
    uint256 tokenId = _tokenIdCounter;
    _tokenIdCounter++;
    _safeMint(msg.sender, tokenId);
    _setTokenURI(tokenId, uri);
    return tokenId;
}
NFTMarket.sol
去中心化 NFT 交易市场。

主要功能：

上架 NFT
复制
function list(address nftAddr, uint256 tokenId, uint256 price) external
要求：必须是 NFT 所有者
要求：NFT 已授权给市场合约
效果：NFT 上架，等待购买
购买 NFT
复制
function buyNFT(address nftAddr, uint256 tokenId) external
自动转账 MTK 给卖家
自动转移 NFT 给买家
删除上架信息
取消上架
复制
function delist(address nftAddr, uint256 tokenId) external
只有卖家可以取消
移除上架信息
查询上架信息
复制
function getListing(address nftAddr, uint256 tokenId) 
    external view returns (address seller, uint256 price)
💡 使用流程
卖家流程
领取代币

复制
点击 "Claim 1000 MTK"
铸造 NFT

复制
点击 "Mint NFT"
授权 NFT

复制
在 "My NFTs" 中点击 "Approve for Listing"
上架 NFT

复制
点击 "List for Sale"
输入价格（如：100）
确认交易
买家流程
领取代币

复制
点击 "Claim 1000 MTK"
浏览市场

复制
在 "NFTs for Sale" 查看可购买的 NFT
购买 NFT

复制
点击 "Buy NFT"
确认交易（会自动授权 MTK 并购买）
🔍 合约地址（Sepolia 测试网）
复制
export const CONTRACTS = {
  TOKEN: '0xYourTokenAddress',
  NFT: '0xYourNFTAddress',
  MARKET: '0xYourMarketAddress'
}
📌 部署后更新 frontend/src/config.js 中的地址

🧪 测试
运行所有测试
复制
forge test
测试覆盖率
复制
forge coverage
Gas 报告
复制
forge test --gas-report
📊 主要事件
NFTListed
复制
event NFTListed(
    address indexed seller,
    address indexed nftAddr,
    uint256 indexed tokenId,
    uint256 price
);
NFTBought
复制
event NFTBought(
    address indexed buyer,
    address indexed nftAddr,
    uint256 indexed tokenId,
    uint256 price
);
⚠️ 安全注意事项
授权检查 - 上架前必须授权 NFT 给市场合约
价格验证 - 价格必须大于 0
所有权验证 - 只有所有者可以上架
重入保护 - 使用 delete 先删除状态
代币授权 - 买家需要授权足够的 MTK
🐛 常见问题
Q: 为什么 "NFTs for Sale" 是空的？
A: 这是正常的！该区域只显示其他人上架的 NFT，不显示你自己的。

Q: 上架失败 "Market not approved"？
A: 需要先点击 "Approve for Listing" 授权 NFT。

Q: 购买失败 "Payment failed"？
A: 确保你有足够的 MTK，并且已授权市场合约。

Q: 如何获取测试 ETH？
A: 访问 Sepolia Faucet

🔗 相关链接
Foundry 文档
OpenZeppelin 合约
ethers.js 文档
Sepolia 测试网
📈 未来改进
 添加拍卖功能
 支持多种代币支付
 实现版税分成
 添加 NFT 图片预览
 实现批量上架
 添加价格历史记录
 实现报价系统
📄 许可证
MIT License

👨‍💻 作者
ETH ChiangMai Bootcamp - Day 10 项目

🙏 致谢
OpenZeppelin 提供的安全合约库
Foundry 团队的优秀开发工具
以太坊社区的支持
⭐ 如果这个项目对你有帮助，请给个 Star！

📸 项目截图
主界面
复制
🎨 NFT Market
├── 💰 My Balances
│   ├── MTK Balance: 1001000.0
│   └── NFT Balance: 1
├── 🖼️ My NFTs
│   └── NFT #0 (Listed for 100.0 MTK)
└── 🛒 NFTs for Sale
    └── (其他用户的 NFT)
🎓 学习要点
ERC20 代币标准 - 可替代代币的实现
ERC721 NFT 标准 - 非同质化代币的实现
智能合约交互 - 合约间的调用和授权
事件监听 - 使用事件追踪链上活动
Web3 前端开发 - ethers.js 的使用
钱包集成 - MetaMask 连接和交易签名
📚 扩展阅读
ERC20 标准
ERC721 标准
Solidity 文档
以太坊开发最佳实践
🚀 Happy Coding!