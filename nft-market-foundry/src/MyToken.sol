// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";

contract MyToken is ERC20 {
    // 记录每个地址是否已经领取过
    mapping(address => bool) public hasClaimed;

    constructor() ERC20("MyToken", "MTK") {
        // 给部署者铸造初始供应量
        _mint(msg.sender, 1000000 * 10 ** decimals());
    }

    // 领取函数：每个地址可以领取 1000 MTK
    function claim() external {
        require(!hasClaimed[msg.sender], "Already claimed");
        hasClaimed[msg.sender] = true;
        _mint(msg.sender, 1000 * 10 ** decimals());
    }
}
