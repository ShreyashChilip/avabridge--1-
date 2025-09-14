// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

/**
 * @title IAToken
 * @dev Interface for Aave aTokens (interest-bearing tokens)
 */
interface IAToken {
    /**
     * @dev Returns the amount of tokens owned by `account`.
     */
    function balanceOf(address account) external view returns (uint256);

    /**
     * @dev Returns the scaled balance of the user and the scaled total supply.
     * @param user The address of the user
     * @return The scaled balance of the user
     * @return The scaled total supply
     */
    function getScaledUserBalanceAndSupply(address user)
        external
        view
        returns (uint256, uint256);
}
