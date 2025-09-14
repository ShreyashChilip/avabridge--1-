// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

/**
 * @title IChainlinkAggregator
 * @dev Interface for Chainlink price feed aggregators
 */
interface IChainlinkAggregator {
    /**
     * @dev Returns the latest price data
     * @return roundId The round ID
     * @return answer The price
     * @return startedAt Timestamp of when the round started
     * @return updatedAt Timestamp of when the round was updated
     * @return answeredInRound The round ID of the round in which the answer was computed
     */
    function latestRoundData()
        external
        view
        returns (
            uint80 roundId,
            int256 answer,
            uint256 startedAt,
            uint256 updatedAt,
            uint80 answeredInRound
        );

    /**
     * @dev Returns the number of decimals in the response
     */
    function decimals() external view returns (uint8);

    /**
     * @dev Returns the description of the aggregator
     */
    function description() external view returns (string memory);
}
