# Building Zcash ZIP-321 Payment Requests & UFVK Audit Proofs in Python

Python is widely used across backend FinTech, ERP, and accounting platforms, yet developers often struggle to integrate shielded Zcash payments without exposing sensitive commercial pricing on a public ledger or taking custody of user spend keys.

This guide demonstrates how to build standards-compliant **[ZIP-321](https://z.cash) payment request URIs**, enforce Zcash's **512-byte shielded memo limit**, and verify selective-disclosure receipts using **Unified Full Viewing Keys (`UFVK`, [ZIP-316](https://z.cash))** using only Python's standard library.

---

## Why ZIP-321 + UFVK for Business & Accounting?

* **Commercial Privacy (`Orchard` + `512-Byte Encrypted Memos`):** In B2B invoicing and cross-border trade, transparent ledgers leak supplier prices, freight rates, and margins to competitors. Shielded Orchard transactions encrypt both the transfer amount and a 512-byte memo field.
* **Non-Custodial Selective Disclosure (`uview1...`):** By sharing a **Unified Full Viewing Key (`UFVK`)** with an external Certified Public Accountant (CPA) or auditor instead of a spend key, businesses allow third parties to verify specific invoice settlements without granting spending authority.
* **Wallet Interoperability (`ZIP-321`):** Encoding payment requests as `zcash:<unified_address>?amount=<zec>&memo=<base64url>` URIs lets merchants generate scannable QR codes compatible with modern Zcash wallets (such as Zashi, YWallet, and Zingo!).

---

## 1. Enforcing Zcash's 512-Byte Encrypted Memo Limit

Zcash shielded outputs allow up to **512 bytes** of arbitrary memo data. When embedding structured invoice or compliance metadata (such as a SHA-256 document commitment and invoice reference), serialize canonical JSON and validate its UTF-8 byte length **before** Base64URL-encoding it for a ZIP-321 URI:

```python
import base64
import hashlib
import json

MAX_ZCASH_MEMO_BYTES = 512

def compute_invoice_commitment(invoice_ref: str, jurisdiction: str, amount_fiat: float, currency: str) -> str:
    """Create a deterministic SHA-256 commitment for an off-chain invoice or tax receipt."""
    canonical = json.dumps(
        {
            "invoice_ref": invoice_ref.strip(),
            "jurisdiction": jurisdiction.strip().upper(),
            "amount_fiat": round(float(amount_fiat), 2),
            "currency": currency.strip().upper(),
        },
        sort_keys=True,
        separators=(",", ":"),
    )
    return hashlib.sha256(canonical.encode("utf-8")).hexdigest()

def encode_zip321_memo(payload: dict) -> str:
    """Serialize a dictionary to canonical JSON and Base64URL-encode it within 512 bytes."""
    raw_bytes = json.dumps(payload, sort_keys=True, separators=(",", ":")).encode("utf-8")
    if len(raw_bytes) > MAX_ZCASH_MEMO_BYTES:
        raise ValueError(f"Memo exceeds Zcash 512-byte consensus limit ({len(raw_bytes)} bytes)")
    return base64.urlsafe_b64encode(raw_bytes).rstrip(b"=").decode("ascii")

def decode_zip321_memo(memo_b64: str) -> dict:
    """Decode a Base64URL ZIP-321 memo string back into a Python dictionary."""
    padding = "=" * (-len(memo_b64) % 4)
    raw_bytes = base64.urlsafe_b64decode((memo_b64 + padding).encode("ascii"))
    if len(raw_bytes) > MAX_ZCASH_MEMO_BYTES:
        raise ValueError("Decoded memo exceeds 512 bytes")
    return json.loads(raw_bytes.decode("utf-8"))
```

---

## 2. Constructing a Standards-Compliant ZIP-321 Payment URI

Per **ZIP-321**, payment URIs format the recipient's Unified Address (`u1...` on Mainnet or `utest1...` on Testnet), decimal ZEC amount, Base64URL-encoded `memo`, and percent-encoded `label` / `message` parameters:

```python
from urllib.parse import quote

def build_zip321_uri(
    unified_address: str,
    amount_zec: float,
    memo_payload: dict,
    label: str = "",
    message: str = "",
) -> dict:
    """Build a ZIP-321 payment request URI with a 512-byte bounded memo."""
    addr = unified_address.strip()
    if not (addr.startswith("u1") or addr.startswith("utest1")):
        raise ValueError("Expected a Zcash Unified Address starting with 'u1' or 'utest1'")
    if amount_zec <= 0:
        raise ValueError("Payment amount must be greater than zero")

    memo_b64 = encode_zip321_memo(memo_payload)
    amount_str = f"{amount_zec:.8f}".rstrip("0").rstrip(".")

    params = [f"amount={amount_str}", f"memo={memo_b64}"]
    if label:
        params.append(f"label={quote(label, safe='')}")
    if message:
        params.append(f"message={quote(message, safe='')}")

    uri = f"zcash:{addr}?{'&'.join(params)}"
    return {
        "zip321_uri": uri,
        "recipient": addr,
        "amount_zec": amount_str,
        "memo_b64": memo_b64,
        "memo_bytes": len(json.dumps(memo_payload, sort_keys=True, separators=(",", ":")).encode("utf-8")),
    }
```

---

## 3. Verifying Selective-Disclosure Audit Proofs with a UFVK (`uview1...`)

Once a shielded transaction is confirmed and decrypted via `lightwalletd` / `zingo-cli` using the merchant's **Unified Full Viewing Key (`uview1...` / `uviewtest1...`)**, an auditor can verify that the on-chain memo commitment matches the off-chain invoice commitment without ever accessing spend keys:

```python
def verify_ufvk_audit_proof(ufvk: str, txid: str, decrypted_commitment: str, expected_commitment: str) -> dict:
    """Verify that a decrypted Orchard memo commitment matches an expected invoice commitment."""
    key = ufvk.strip()
    if not (key.startswith("uview1") or key.startswith("uviewtest1")):
        raise ValueError("Expected a valid Unified Full Viewing Key ('uview1...' or 'uviewtest1...')")

    clean_txid = txid.strip().lower()
    if len(clean_txid) != 64 or any(c not in "0123456789abcdef" for c in clean_txid):
        raise ValueError("Invalid 64-character Zcash transaction ID")

    verified = decrypted_commitment.strip().lower() == expected_commitment.strip().lower()
    return {
        "verified": verified,
        "txid": clean_txid,
        "ufvk_fingerprint": hashlib.sha256(key.encode("utf-8")).hexdigest()[:16],
        "commitment_sha256": expected_commitment.strip().lower(),
    }

# Example End-to-End Usage
if __name__ == "__main__":
    commitment = compute_invoice_commitment("INV-2026-0842", "UG", 1250.00, "USD")
    request = build_zip321_uri(
        unified_address="utest1exampleunifiedaddress000000000000000000000000000000000000000",
        amount_zec=2.5,
        memo_payload={"inv": "INV-2026-0842", "commit": commitment[:24]},
        label="Shielded B2B Settlement",
    )
    print("ZIP-321 URI:", request["zip321_uri"])
```

---

## Further Reading & Reference Implementation

* **[ZIP-321: Payment Request URIs](https://z.cash)**
* **[ZIP-316: Unified Addresses and Unified Viewing Keys](https://z.cash)**
* **[NorthLink Africa `zcash_shielded_trade` Open-Source Reference Implementation](https://github.com)**
