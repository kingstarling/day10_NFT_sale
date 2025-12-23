// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC721/IERC721.sol";
import "@openzeppelin/contracts/token/ERC20/IERC20.sol";

contract NFTMarket {
    struct Listing {
        address seller;
        uint256 price;
    }

    IERC20 public paymentToken;
    
    // nftContract => tokenId => Listing
    mapping(address => mapping(uint256 => Listing)) public listings;

    event NFTListed(address indexed seller, address indexed nftAddr, uint256 indexed tokenId, uint256 price);
    event NFTBought(address indexed buyer, address indexed nftAddr, uint256 indexed tokenId, uint256 price);
    event NFTDelisted(address indexed seller, address indexed nftAddr, uint256 indexed tokenId);

    constructor(address _paymentToken) {
        paymentToken = IERC20(_paymentToken);
    }

    function list(address nftAddr, uint256 tokenId, uint256 price) external {
        require(price > 0, "Price must be greater than 0");
        
        IERC721 nft = IERC721(nftAddr);
        require(nft.ownerOf(tokenId) == msg.sender, "Not the owner");
        require(
            nft.getApproved(tokenId) == address(this) || 
            nft.isApprovedForAll(msg.sender, address(this)),
            "Market not approved"
        );

        listings[nftAddr][tokenId] = Listing({
            seller: msg.sender,
            price: price
        });

        emit NFTListed(msg.sender, nftAddr, tokenId, price);
    }

    function buyNFT(address nftAddr, uint256 tokenId) external {
        Listing memory listing = listings[nftAddr][tokenId];
        require(listing.price > 0, "Not listed");
        require(listing.seller != address(0), "Not listed");
        require(msg.sender != listing.seller, "Cannot buy your own NFT");

        // 删除上架信息
        delete listings[nftAddr][tokenId];

        // 转账 Token
        require(
            paymentToken.transferFrom(msg.sender, listing.seller, listing.price),
            "Payment failed"
        );

        // 转移 NFT
        IERC721(nftAddr).transferFrom(listing.seller, msg.sender, tokenId);

        emit NFTBought(msg.sender, nftAddr, tokenId, listing.price);
    }

    function delist(address nftAddr, uint256 tokenId) external {
        Listing memory listing = listings[nftAddr][tokenId];
        require(listing.seller == msg.sender, "Not the seller");

        delete listings[nftAddr][tokenId];

        emit NFTDelisted(msg.sender, nftAddr, tokenId);
    }

    function getListing(address nftAddr, uint256 tokenId) 
        external 
        view 
        returns (address seller, uint256 price) 
    {
        Listing memory listing = listings[nftAddr][tokenId];
        return (listing.seller, listing.price);
    }
}
