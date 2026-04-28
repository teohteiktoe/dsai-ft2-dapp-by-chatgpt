# One Click Vote DApp - Sepolia + Flask + Render

## 1. Deploy Solidity in Remix

Use `contracts/OneClickVote.sol`.

Compile with Solidity `0.8.20`.

Deploy using:
- Environment: Injected Provider - MetaMask
- Network: Sepolia

After deployment, copy the contract address.

## 2. Update app.py

Replace:

```text
PASTE_YOUR_SEPOLIA_CONTRACT_ADDRESS_HERE
```

with your deployed Sepolia contract address.

## 3. Run locally

```bash
pip install -r requirements.txt
python app.py
```

Open:

```text
http://localhost:7860
```

## 4. Deploy to Render

Build command:

```bash
pip install -r requirements.txt
```

Start command:

```bash
gunicorn app:app --bind 0.0.0.0:$PORT
```

## Important

This smart contract allows only ONE total vote. Once someone clicks YES or NO, voting is closed.
