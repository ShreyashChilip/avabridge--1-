// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "./interfaces/IChainlinkAggregator.sol";

/**
 * @title PriceOracle
 * @dev Production-ready price oracle using Chainlink feeds on Avalanche
 * Provides real-time price data for AVAX and other assets
 */
contract PriceOracle {
    // Events
    event PriceUpdated(address indexed asset, uint256 price, uint256 timestamp);
    event FeedAdded(address indexed asset, address indexed feed, string description);
    event StalenessThresholdUpdated(uint256 oldThreshold, uint256 newThreshold);

    // State variables
    address public owner;
    uint256 public stalenessThreshold = 3600; // 1 hour in seconds
    
    // Avalanche Mainnet Chainlink Price Feeds
    mapping(address => address) public priceFeeds;
    mapping(address => string) public assetNames;
    
    // Asset addresses on Avalanche
    address public constant WAVAX = 0xB31f66AA3C1e785363F0875A1B74E27b85FD66c7;
    address public constant USDC = 0xB97EF9Ef8734C71904D8002F8b6Bc66Dd9c48a6E;
    address public constant USDT = 0x9702230A8Ea53601f5cD2dc00fDBc13d4dF4A8c7;
    address public constant WETH = 0x49D5c2BdFfac6CE2BFdB6640F4F80f226bc10bAB;
    address public constant WBTC = 0x50b7545627a5162F82A992c33b87aDc75187B218;
    
    modifier onlyOwner() {
        require(msg.sender == owner, "Only owner can call this function");
        _;
    }
    
    constructor() {
        owner = msg.sender;
        
        // Initialize Avalanche Mainnet Chainlink price feeds
        _initializePriceFeeds();
    }
    
    /**
     * @dev Initialize price feeds for major assets on Avalanche
     */
    function _initializePriceFeeds() internal {
        // AVAX/USD
        priceFeeds[WAVAX] = 0x0A77230d17318075983913bC2145DB16C7366156;
        assetNames[WAVAX] = "AVAX";
        
        // USDC/USD
        priceFeeds[USDC] = 0xF096872672F44d6EBA71458D74fe67F9a77a23B9;
        assetNames[USDC] = "USDC";
        
        // USDT/USD
        priceFeeds[USDT] = 0xEBE676ee90Fe1112671f19b6B7459bC678B67e8a;
        assetNames[USDT] = "USDT";
        
        // ETH/USD
        priceFeeds[WETH] = 0x976B3D034E162d8bD72D6b9C989d545b839003b0;
        assetNames[WETH] = "ETH";
        
        // BTC/USD
        priceFeeds[WBTC] = 0x2779D32d5166BAaa2B2b658333bA7e6Ec0C65743;
        assetNames[WBTC] = "BTC";
    }
    
    /**
     * @dev Get the latest price for an asset
     * @param asset The asset address
     * @return price The latest price (8 decimals for USD pairs)
     * @return timestamp The timestamp of the price update
     */
    function getPrice(address asset) external view returns (uint256 price, uint256 timestamp) {
        address feedAddress = priceFeeds[asset];
        require(feedAddress != address(0), "Price feed not available for asset");
        
        IChainlinkAggregator priceFeed = IChainlinkAggregator(feedAddress);
        
        (, int256 answer, , uint256 updatedAt, ) = priceFeed.latestRoundData();
        
        require(updatedAt > block.timestamp - stalenessThreshold, "Price data is stale");
        require(answer > 0, "Invalid price data");
        
        return (uint256(answer), updatedAt);
    }
    
    /**
     * @dev Get AVAX price in USD
     * @return price AVAX price in USD (8 decimals)
     * @return timestamp Timestamp of price update
     */
    function getAVAXPrice() external view returns (uint256 price, uint256 timestamp) {
        return this.getPrice(WAVAX);
    }
    
    /**
     * @dev Get multiple asset prices in a single call
     * @param assets Array of asset addresses
     * @return prices Array of prices
     * @return timestamps Array of timestamps
     */
    function getMultiplePrices(address[] calldata assets) 
        external 
        view 
        returns (uint256[] memory prices, uint256[] memory timestamps) 
    {
        uint256 length = assets.length;
        prices = new uint256[](length);
        timestamps = new uint256[](length);
        
        for (uint256 i = 0; i < length; i++) {
            (prices[i], timestamps[i]) = this.getPrice(assets[i]);
        }
        
        return (prices, timestamps);
    }
    
    /**
     * @dev Convert amount from one asset to USD value
     * @param asset The asset address
     * @param amount The amount of the asset
     * @param assetDecimals The decimals of the asset
     * @return usdValue The USD value (8 decimals)
     */
    function convertToUSD(address asset, uint256 amount, uint8 assetDecimals) 
        external 
        view 
        returns (uint256 usdValue) 
    {
        (uint256 price, ) = this.getPrice(asset);
        
        // Normalize amount to 18 decimals, then multiply by price (8 decimals)
        // Result will have 26 decimals, so divide by 1e18 to get 8 decimal USD value
        usdValue = (amount * price * 1e18) / (10 ** assetDecimals) / 1e18;
        
        return usdValue;
    }
    
    /**
     * @dev Get price feed info for an asset
     * @param asset The asset address
     * @return feedAddress The Chainlink feed address
     * @return description The feed description
     * @return decimals The price decimals
     */
    function getPriceFeedInfo(address asset) 
        external 
        view 
        returns (address feedAddress, string memory description, uint8 decimals) 
    {
        feedAddress = priceFeeds[asset];
        require(feedAddress != address(0), "Price feed not available for asset");
        
        IChainlinkAggregator priceFeed = IChainlinkAggregator(feedAddress);
        description = priceFeed.description();
        decimals = priceFeed.decimals();
        
        return (feedAddress, description, decimals);
    }
    
    /**
     * @dev Check if price data is fresh
     * @param asset The asset address
     * @return isFresh Whether the price data is within staleness threshold
     */
    function isPriceFresh(address asset) external view returns (bool isFresh) {
        address feedAddress = priceFeeds[asset];
        if (feedAddress == address(0)) return false;
        
        IChainlinkAggregator priceFeed = IChainlinkAggregator(feedAddress);
        (, , , uint256 updatedAt, ) = priceFeed.latestRoundData();
        
        return updatedAt > block.timestamp - stalenessThreshold;
    }
    
    /**
     * @dev Add a new price feed (owner only)
     * @param asset The asset address
     * @param feed The Chainlink feed address
     * @param name The asset name
     */
    function addPriceFeed(address asset, address feed, string calldata name) external onlyOwner {
        require(asset != address(0), "Invalid asset address");
        require(feed != address(0), "Invalid feed address");
        
        priceFeeds[asset] = feed;
        assetNames[asset] = name;
        
        emit FeedAdded(asset, feed, name);
    }
    
    /**
     * @dev Update staleness threshold (owner only)
     * @param newThreshold New staleness threshold in seconds
     */
    function updateStalenessThreshold(uint256 newThreshold) external onlyOwner {
        require(newThreshold > 0, "Threshold must be greater than 0");
        require(newThreshold <= 86400, "Threshold too high (max 24 hours)");
        
        uint256 oldThreshold = stalenessThreshold;
        stalenessThreshold = newThreshold;
        
        emit StalenessThresholdUpdated(oldThreshold, newThreshold);
    }
    
    /**
     * @dev Get all supported assets
     * @return assets Array of supported asset addresses
     * @return names Array of asset names
     */
    function getSupportedAssets() external view returns (address[] memory assets, string[] memory names) {
        // For simplicity, return the main assets we support
        assets = new address[](5);
        names = new string[](5);
        
        assets[0] = WAVAX;
        assets[1] = USDC;
        assets[2] = USDT;
        assets[3] = WETH;
        assets[4] = WBTC;
        
        names[0] = assetNames[WAVAX];
        names[1] = assetNames[USDC];
        names[2] = assetNames[USDT];
        names[3] = assetNames[WETH];
        names[4] = assetNames[WBTC];
        
        return (assets, names);
    }
}
