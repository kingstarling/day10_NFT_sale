// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "forge-std/Script.sol";
import "../src/MyToken.sol";
import "../src/MyNFT.sol";
import "../src/NFTMarket.sol";

contract DeployScript is Script {
    function run() external {
        uint256 deployerPrivateKey = vm.envUint("PRIVATE_KEY");
        vm.startBroadcast(deployerPrivateKey);

        MyToken token = new MyToken();
        MyNFT nft = new MyNFT();
        NFTMarket market = new NFTMarket(address(token));

        console.log("MyToken:", address(token));
        console.log("MyNFT:", address(nft));
        console.log("NFTMarket:", address(market));

        vm.stopBroadcast();
    }
}

