// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/**
 * @title CrowdFund
 * @notice Educational sample contract that mirrors the ChainRaise demo UI.
 *
 *         THIS IS NOT AUDITED SOFTWARE.
 *         Do not deploy to Ethereum mainnet or use with real funds.
 *         The React app is a localStorage demo; this file exists so students
 *         can read a straightforward create / contribute / withdraw / refund
 *         flow in Solidity.
 *
 * Lifecycle
 *   1. A creator opens a campaign with a goal (wei) and a duration in days.
 *   2. Anyone may `contribute` ETH before the deadline.
 *   3. After the deadline:
 *        - if pledged >= goal, the creator may `withdraw` the pot once
 *        - if pledged <  goal, each backer may `refund` their own pledge
 */
contract CrowdFund {
    struct Campaign {
        address payable creator;
        uint256 goal;
        uint256 pledged;
        uint32 deadline;
        bool withdrawn;
        bool exists;
    }

    uint256 public campaignCount;
    mapping(uint256 => Campaign) public campaigns;
    mapping(uint256 => mapping(address => uint256)) public pledges;

    event CampaignCreated(
        uint256 indexed id,
        address indexed creator,
        uint256 goal,
        uint32 deadline
    );
    event Contributed(
        uint256 indexed id,
        address indexed backer,
        uint256 amount
    );
    event Withdrawn(uint256 indexed id, uint256 amount);
    event Refunded(uint256 indexed id, address indexed backer, uint256 amount);

    error InvalidGoal();
    error InvalidDuration();
    error UnknownCampaign();
    error NotCreator();
    error CampaignClosed();
    error CampaignOpen();
    error GoalNotMet();
    error GoalMet();
    error AlreadyWithdrawn();
    error NothingToRefund();
    error TransferFailed();
    error ZeroContribution();

    function createCampaign(uint256 goal, uint256 durationDays)
        external
        returns (uint256 id)
    {
        if (goal == 0) revert InvalidGoal();
        if (durationDays == 0) revert InvalidDuration();

        id = campaignCount;
        campaignCount = id + 1;

        uint32 deadline = uint32(block.timestamp + durationDays * 1 days);
        campaigns[id] = Campaign({
            creator: payable(msg.sender),
            goal: goal,
            pledged: 0,
            deadline: deadline,
            withdrawn: false,
            exists: true
        });

        emit CampaignCreated(id, msg.sender, goal, deadline);
    }

    function contribute(uint256 id) external payable {
        Campaign storage campaign = campaigns[id];
        if (!campaign.exists) revert UnknownCampaign();
        if (block.timestamp > campaign.deadline) revert CampaignClosed();
        if (msg.value == 0) revert ZeroContribution();

        campaign.pledged += msg.value;
        pledges[id][msg.sender] += msg.value;
        emit Contributed(id, msg.sender, msg.value);
    }

    /// @notice Creator pulls the full pot after a successful raise.
    function withdraw(uint256 id) external {
        Campaign storage campaign = campaigns[id];
        if (!campaign.exists) revert UnknownCampaign();
        if (msg.sender != campaign.creator) revert NotCreator();
        if (block.timestamp <= campaign.deadline) revert CampaignOpen();
        if (campaign.pledged < campaign.goal) revert GoalNotMet();
        if (campaign.withdrawn) revert AlreadyWithdrawn();

        campaign.withdrawn = true;
        uint256 amount = campaign.pledged;

        (bool ok, ) = campaign.creator.call{value: amount}("");
        if (!ok) revert TransferFailed();

        emit Withdrawn(id, amount);
    }

    /// @notice Backer reclaims their pledge if the raise failed.
    function refund(uint256 id) external {
        Campaign storage campaign = campaigns[id];
        if (!campaign.exists) revert UnknownCampaign();
        if (block.timestamp <= campaign.deadline) revert CampaignOpen();
        if (campaign.pledged >= campaign.goal) revert GoalMet();

        uint256 amount = pledges[id][msg.sender];
        if (amount == 0) revert NothingToRefund();

        pledges[id][msg.sender] = 0;
        campaign.pledged -= amount;

        (bool ok, ) = payable(msg.sender).call{value: amount}("");
        if (!ok) revert TransferFailed();

        emit Refunded(id, msg.sender, amount);
    }
}
