// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "./RealDeFiAdapter.sol";

/**
 * @title Receiver
 * @dev Smart contract on C-Chain that receives ICM messages and interacts with real DeFi protocols
 * This contract handles the actual yield generation using Aave V3 and Benqi protocols
 */
contract Receiver {
    // Events
    event MessageReceived(
        bytes32 indexed messageId,
        address indexed user,
        uint256 amount,
        address indexed senderContract
    );
    
    event YieldGenerated(
        bytes32 indexed messageId,
        address indexed user,
        uint256 originalAmount,
        uint256 yieldAmount,
        uint256 totalAmount
    );
    
    event FundsDeposited(
        address indexed protocol,
        uint256 amount,
        uint256 timestamp
    );
    
    event ConfirmationSent(
        bytes32 indexed messageId,
        address indexed destinationContract,
        uint256 totalAmount
    );

    event ProtocolSelected(
        bytes32 indexed messageId,
        address indexed user,
        RealDeFiAdapter.Protocol protocol,
        uint256 expectedAPY
    );

    // State variables
    address public owner;
    address public icmReceiver;
    RealDeFiAdapter public defiAdapter;
    
    mapping(bytes32 => ProcessedMessage) public processedMessages;
    mapping(bytes32 => bool) public claimedMessages;
    /**
     * @dev User claims their processed funds (principal + yield) after message is processed
     */
    function claim(bytes32 messageId) external {
        ProcessedMessage storage msgData = processedMessages[messageId];
        require(msgData.processed, "Message not processed");
        require(msgData.user == msg.sender, "Not message owner");
        require(!claimedMessages[messageId], "Already claimed");
        require(msgData.totalAmount > 0, "Nothing to claim");

        claimedMessages[messageId] = true;

        (bool sent, ) = payable(msg.sender).call{value: msgData.totalAmount}("");
        require(sent, "Claim transfer failed");
    }
    mapping(address => uint256) public totalProcessed;
    mapping(address => uint256) public totalYieldGenerated;
    
    struct ProcessedMessage {
        address user;
        uint256 originalAmount;
        uint256 yieldAmount;
        uint256 totalAmount;
        uint256 timestamp;
        bool processed;
        RealDeFiAdapter.Protocol protocol;
        uint256 avaxPriceAtDeposit;
    }
    
    // Modifiers
    modifier onlyOwner() {
        require(msg.sender == owner, "Only owner can call this function");
        _;
    }
    
    modifier onlyICMReceiver() {
        require(msg.sender == icmReceiver, "Only ICM receiver can call this function");
        _;
    }
    
    constructor(address _icmReceiver, address _wavax) {
        owner = msg.sender;
        icmReceiver = _icmReceiver;
        defiAdapter = new RealDeFiAdapter(_wavax);
    }
    
    /**
     * @dev Receive ICM message and process yield generation with real DeFi protocols
     * In production, this would be called by the ICM protocol
     */
    function receiveMessage(
        bytes32 messageId,
        address senderContract,
        bytes calldata message
    ) external payable {
        (address user, uint256 amount, bytes32 originalMessageId, uint256 timestamp, uint8 protocolPreference) = 
            abi.decode(message, (address, uint256, bytes32, uint256, uint8));
        
        require(!processedMessages[messageId].processed, "Message already processed");
        require(msg.value >= amount, "Insufficient funds sent");
        
        emit MessageReceived(messageId, user, amount, senderContract);
        
        RealDeFiAdapter.Protocol selectedProtocol = _selectOptimalProtocol(protocolPreference);
        uint256 expectedAPY = defiAdapter.getProtocolAPY(selectedProtocol);
        uint256 avaxPrice = defiAdapter.getAVAXPrice();
        
        emit ProtocolSelected(messageId, user, selectedProtocol, expectedAPY);
        
        uint256 totalAmount = _generateYieldWithRealDeFi(amount, selectedProtocol);
        uint256 yieldAmount = totalAmount - amount;
        
        // Store processed message
        processedMessages[messageId] = ProcessedMessage({
            user: user,
            originalAmount: amount,
            yieldAmount: yieldAmount,
            totalAmount: totalAmount,
            timestamp: block.timestamp,
            processed: true,
            protocol: selectedProtocol,
            avaxPriceAtDeposit: avaxPrice
        });
        
        // Update statistics
        totalProcessed[user] += amount;
        totalYieldGenerated[user] += yieldAmount;
        
        emit YieldGenerated(messageId, user, amount, yieldAmount, totalAmount);
        
        // Send confirmation back to sender (simulated)
        _sendConfirmation(messageId, senderContract, totalAmount);
    }
    
    /**
     * @dev Generate yield by interacting with real DeFi protocols (Aave V3 or Benqi)
     */
    function _generateYieldWithRealDeFi(uint256 amount, RealDeFiAdapter.Protocol protocol) internal returns (uint256) {
        bool success = defiAdapter.deposit{value: amount}(protocol);
        require(success, "DeFi protocol deposit failed");
        
        // Get current balance including any immediate yield
        uint256 totalAmount = defiAdapter.getUserBalance(address(this));
        
        emit FundsDeposited(_getProtocolAddress(protocol), amount, block.timestamp);
        
        return totalAmount;
    }
    
    /**
     * @dev Select optimal protocol based on APY and user preference
     */
    function _selectOptimalProtocol(uint8 protocolPreference) internal view returns (RealDeFiAdapter.Protocol) {
        if (protocolPreference == 0) {
            // Auto-select based on highest APY
            uint256 aaveAPY = defiAdapter.getProtocolAPY(RealDeFiAdapter.Protocol.AAVE);
            uint256 benqiAPY = defiAdapter.getProtocolAPY(RealDeFiAdapter.Protocol.BENQI);
            
            return aaveAPY >= benqiAPY ? RealDeFiAdapter.Protocol.AAVE : RealDeFiAdapter.Protocol.BENQI;
        } else if (protocolPreference == 1) {
            return RealDeFiAdapter.Protocol.AAVE;
        } else {
            return RealDeFiAdapter.Protocol.BENQI;
        }
    }
    
    /**
     * @dev Get protocol address for events
     */
    function _getProtocolAddress(RealDeFiAdapter.Protocol protocol) internal pure returns (address) {
        if (protocol == RealDeFiAdapter.Protocol.AAVE) {
            return 0x794a61358D6845594F94dc1DB02A252b5b4814aD; // Aave V3 Pool
        } else {
            return 0x5C0401e81Bc07Ca70fAD469b451682c0d747Ef1c; // Benqi qiAVAX
        }
    }
    
    /**
     * @dev Send confirmation message back to sender
     */
    function _sendConfirmation(
        bytes32 messageId,
        address destinationContract,
        uint256 totalAmount
    ) internal {
        // In production, this would use ICM to send confirmation back
        // For demo, we emit an event
        emit ConfirmationSent(messageId, destinationContract, totalAmount);
    }
    
    /**
     * @dev Get processed message details
     */
    function getProcessedMessage(bytes32 messageId) external view returns (ProcessedMessage memory) {
        return processedMessages[messageId];
    }
    
    /**
     * @dev Get user statistics
     */
    function getUserStats(address user) external view returns (uint256 totalProcessedAmount, uint256 totalYield) {
        return (totalProcessed[user], totalYieldGenerated[user]);
    }
    
    /**
     * @dev Get DeFi adapter address
     */
    function getDeFiAdapter() external view returns (address) {
        return address(defiAdapter);
    }
    
    /**
     * @dev Get current protocol APYs
     */
    function getProtocolAPYs() external view returns (uint256 aaveAPY, uint256 benqiAPY) {
        aaveAPY = defiAdapter.getProtocolAPY(RealDeFiAdapter.Protocol.AAVE);
        benqiAPY = defiAdapter.getProtocolAPY(RealDeFiAdapter.Protocol.BENQI);
    }
    
    /**
     * @dev Get current AVAX price from Chainlink
     */
    function getCurrentAVAXPrice() external view returns (uint256) {
        return defiAdapter.getAVAXPrice();
    }
    
    /**
     * @dev Withdraw funds from DeFi protocol (owner only)
     */
    function withdrawFromProtocol(uint256 amount) external onlyOwner {
        bool success = defiAdapter.withdraw(amount);
        require(success, "Protocol withdrawal failed");
    }
    
    /**
     * @dev Update DeFi adapter (owner only)
     */
    function updateDeFiAdapter(address _defiAdapter) external onlyOwner {
        defiAdapter = RealDeFiAdapter(payable(_defiAdapter));
    }
    
    /**
     * @dev Emergency withdrawal (owner only)
     */
    function emergencyWithdraw() external onlyOwner {
        uint256 balance = address(this).balance;
        require(balance > 0, "No funds to withdraw");
        
        (bool success, ) = payable(owner).call{value: balance}("");
        require(success, "Emergency withdrawal failed");
    }
    
    // Receive function to accept AVAX
    receive() external payable {
        // Allow contract to receive AVAX
    }
}
