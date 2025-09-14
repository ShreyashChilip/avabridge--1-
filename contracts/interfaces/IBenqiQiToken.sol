// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

/**
 * @title IBenqiQiToken
 * @dev Interface for Benqi QiToken contracts
 * Based on Compound-style cToken interface used by Benqi
 */
interface IBenqiQiToken {
    /**
     * @dev Supply assets to the market and receive qiTokens in exchange
     * @return 0 on success, otherwise an Error code
     */
    function mint() external payable returns (uint256);

    /**
     * @dev Redeem qiTokens for underlying assets
     * @param redeemTokens The number of qiTokens to redeem into underlying
     * @return 0 on success, otherwise an Error code
     */
    function redeem(uint256 redeemTokens) external returns (uint256);

    /**
     * @dev Redeem underlying assets from qiTokens
     * @param redeemAmount The amount of underlying to redeem
     * @return 0 on success, otherwise an Error code
     */
    function redeemUnderlying(uint256 redeemAmount) external returns (uint256);

    /**
     * @dev Get the underlying balance of the `owner`
     * @param owner The address of the account to query
     * @return The amount of underlying owned by `owner`
     */
    function balanceOfUnderlying(address owner) external returns (uint256);

    /**
     * @dev Get the token balance of the `owner`
     * @param owner The address of the account to query
     * @return The number of tokens owned by `owner`
     */
    function balanceOf(address owner) external view returns (uint256);

    /**
     * @dev Get the current exchange rate
     * @return The current exchange rate as an unsigned integer, scaled by 1e18
     */
    function exchangeRateCurrent() external returns (uint256);

    /**
     * @dev Get the stored exchange rate
     * @return The stored exchange rate as an unsigned integer, scaled by 1e18
     */
    function exchangeRateStored() external view returns (uint256);

    /**
     * @dev Get the supply rate per block
     * @return The supply rate per block as an unsigned integer, scaled by 1e18
     */
    function supplyRatePerBlock() external view returns (uint256);
}
