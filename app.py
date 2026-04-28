from flask import Flask, render_template, jsonify

app = Flask(__name__)

# Replace this with your deployed Sepolia contract address from Remix
CONTRACT_ADDRESS = "0xfc7f0d9921ca0f043d28a9c9c6eb5191edc5a67f"

CONTRACT_ABI = [
    {
        "inputs": [],
        "name": "voteYes",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "voteNo",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "vote",
        "outputs": [
            {
                "internalType": "bool",
                "name": "",
                "type": "bool"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "voter",
        "outputs": [
            {
                "internalType": "address",
                "name": "",
                "type": "address"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "hasVoted",
        "outputs": [
            {
                "internalType": "bool",
                "name": "",
                "type": "bool"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    }
]

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/config")
def config():
    return jsonify({
        "contractAddress": CONTRACT_ADDRESS,
        "contractABI": CONTRACT_ABI
    })

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=7860)
