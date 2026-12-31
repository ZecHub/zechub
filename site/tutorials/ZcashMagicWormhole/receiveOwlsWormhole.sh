#!/bin/bash

# Receiving side of the Magic-Wormhole memo demo, ported from zcashd to Zallet.
#
# Needs a running Zallet (v0.1.0-beta.5 or later) synced against Zebra, plus
# jq and the wormhole CLI. Each time the wallet scans a new block, the script
# reads the memo of the newest shielded note the wallet has received and
# offers to use it as a Magic-Wormhole code.
#
# zallet rpc finds Zallet's default data directory. If yours is elsewhere, run:
#   ZALLET="zallet --datadir /path/to/zallet" bash receiveOwlsWormhole.sh
#
# Guide: https://zechub.wiki/using-zcash/memos

set -o pipefail

ZALLET="${ZALLET:-zallet}"

# zcashd's getbestblockhash/getblock are node RPCs that Zallet does not have.
# getwalletstatus reports the height the wallet has fully scanned to instead
# (its wallet_tip can run ahead of the scan).
wallet_height() {
    $ZALLET rpc getwalletstatus 2>/dev/null | jq -r '.fully_synced_height // empty'
}

current_block=$(wallet_height)
last_note=""

while true
do
    # Get the wallet's latest scanned block
    latest_block=$(wallet_height)

    # Check if latest block is greater than current block
    if [ -n "$latest_block" ] && [ "$latest_block" -gt "${current_block:-0}" ]
    then
        # Newest shielded note that carries a text memo. Zallet's z_listunspent
        # also lists transparent outputs, which have no memo, and leaves memoStr
        # out until it has fetched the full transaction. It returns an error
        # while the wallet is catching up, so that block is simply retried.
        if note=$($ZALLET rpc z_listunspent 2>/dev/null | jq -c '[.[] | select(.memoStr != null)] | sort_by(.confirmations) | first // empty')
        then
            current_block=$latest_block
            note_id=$(jq -r '"\(.txid):\(.pool):\(.outindex)"' <<<"$note")
            if [ -n "$note" ] && [ "$note_id" != "$last_note" ]
            then
                last_note=$note_id
                # A code is plain text, so drop control characters from the memo.
                result=$(jq -r '.memoStr | gsub("[[:cntrl:]]"; "")' <<<"$note")
                clear
                echo
                echo "Current Memo: $result"
                echo
                read -r -p "Use memo for Secret code? [y/N] " response
                case "$response" in
                    [yY][eE][sS]|[yY])
                        wormhole receive --accept-file -- "$result"
                        ;;
                    *)
                        clear
                        ;;
                esac
            fi
        fi
    fi
    # Wait for 5 seconds before checking again
    sleep 5

done
