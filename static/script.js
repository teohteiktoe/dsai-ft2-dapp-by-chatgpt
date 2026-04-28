let provider;
let signer;
let contract;
let contractAddress;
let contractABI;

const SEPOLIA_CHAIN_ID = "0xaa36a7";

const connectBtn = document.getElementById("connectBtn");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const walletBox = document.getElementById("walletBox");
const walletAddress = document.getElementById("walletAddress");
const voteStatus = document.getElementById("voteStatus");
const voteResult = document.getElementById("voteResult");
const voterAddress = document.getElementById("voterAddress");
const statusMessage = document.getElementById("statusMessage");

yesBtn.disabled = true;
noBtn.disabled = true;

async function loadConfig() {
    const response = await fetch("/config");
    const config = await response.json();

    contractAddress = config.contractAddress;
    contractABI = config.contractABI;

    if (contractAddress.includes("0xfc7f0d9921ca0f043d28a9c9c6eb5191edc5a67f")) {
        statusMessage.innerText = "Please paste your Sepolia contract address in app.py.";
    }
}

async function switchToSepolia() {
    const currentChainId = await window.ethereum.request({ method: "eth_chainId" });

    if (currentChainId !== SEPOLIA_CHAIN_ID) {
        await window.ethereum.request({
            method: "wallet_switchEthereumChain",
            params: [{ chainId: SEPOLIA_CHAIN_ID }]
        });
    }
}

async function connectWallet() {
    if (!window.ethereum) {
        alert("Please install MetaMask first.");
        return;
    }

    try {
        statusMessage.innerText = "Connecting wallet...";

        await switchToSepolia();

        provider = new ethers.BrowserProvider(window.ethereum);
        await provider.send("eth_requestAccounts", []);
        signer = await provider.getSigner();

        const address = await signer.getAddress();
        walletAddress.innerText = address;
        walletBox.classList.remove("hidden");

        contract = new ethers.Contract(contractAddress, contractABI, signer);

        statusMessage.innerText = "Wallet connected on Sepolia.";
        await loadResult();

    } catch (error) {
        console.error(error);
        statusMessage.innerText = "Connection failed. Please check MetaMask and Sepolia.";
    }
}

async function loadResult() {
    if (!contract) return;

    try {
        const voted = await contract.hasVoted();
        const selectedVote = await contract.vote();
        const voter = await contract.voter();

        if (voted) {
            voteStatus.innerText = "Voting closed";
            voteResult.innerText = selectedVote ? "YES" : "NO";
            voterAddress.innerText = voter;
            yesBtn.disabled = true;
            noBtn.disabled = true;
        } else {
            voteStatus.innerText = "Open";
            voteResult.innerText = "No vote yet";
            voterAddress.innerText = "-";
            yesBtn.disabled = false;
            noBtn.disabled = false;
        }

    } catch (error) {
        console.error(error);
        statusMessage.innerText = "Could not load result. Check contract address and network.";
    }
}

async function submitVote(choice) {
    if (!contract) {
        alert("Please connect MetaMask first.");
        return;
    }

    try {
        yesBtn.disabled = true;
        noBtn.disabled = true;

        statusMessage.innerText = choice ? "Submitting YES vote..." : "Submitting NO vote...";

        const tx = choice ? await contract.voteYes() : await contract.voteNo();
        await tx.wait();

        statusMessage.innerText = "Vote submitted successfully.";
        await loadResult();

    } catch (error) {
        console.error(error);
        statusMessage.innerText = "Vote failed. The contract may already have one vote.";
        await loadResult();
    }
}

connectBtn.addEventListener("click", connectWallet);
yesBtn.addEventListener("click", () => submitVote(true));
noBtn.addEventListener("click", () => submitVote(false));

loadConfig();
