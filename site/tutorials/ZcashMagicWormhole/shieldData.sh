#!/bin/bash

# Sending side of the Magic-Wormhole memo demo. It only calls wormhole: pick
# a code, run this, then send the code as a shielded memo to the receiver,
# who reads it with receiveOwlsWormhole.sh (Zallet).
#
# Usage: bash shieldData.sh <code> <file>
#
# Guide: https://zechub.wiki/using-zcash/memos

code="${1}"   #1 represent 1st argument
myfile="${2}"   #2 represent 2nd argument

output=$(wormhole send --code "$code" "$myfile")

echo $output
