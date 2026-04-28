// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract OneClickVote {

    bool public vote;        // true = YES, false = NO
    address public voter;    // who voted
    bool public hasVoted;

    function voteYes() public {
        require(!hasVoted, "Already voted");

        vote = true;
        voter = msg.sender;
        hasVoted = true;
    }

    function voteNo() public {
        require(!hasVoted, "Already voted");

        vote = false;
        voter = msg.sender;
        hasVoted = true;
    }
}
