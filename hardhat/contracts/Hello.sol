// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract Hello {
    event HelloEvent(address user);

    function sayHello() public returns (string memory) {
        emit HelloEvent(msg.sender);
        return "Hello, Everyone !";
    }
}
