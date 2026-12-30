<a href="https://github.com/Zechub/zechub/edit/main/site/ZFAV_Club/Guides_for_Creators/IPFS_File_Sharing.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# P2P File Sharing with IPFS Desktop

We can use IPFS to share large media files between us in a peer-to-peer way.

**You need**: [IPFS Desktop](https://docs.ipfs.tech/install/ipfs-desktop/) on both computers, the sender's and the receiver's. Brave can no longer open IPFS files by itself: it [removed its IPFS support](https://brave.com/ipfs-support/) in August 2024. Public gateways such as `ipfs.io` are [being limited](https://blog.ipfs.tech/2026-08-beyond-sponsored-gateways/) and are not meant for this.

Everything you add to IPFS is public. Your node [announces the CIDs it holds](https://docs.ipfs.tech/concepts/privacy-and-encryption/), so a CID is not a password. Encrypt private files first.

## Share a file

1. Open IPFS Desktop and go to **Files**.
2. Click **Import**, then **File**, and choose your file.
3. Click the three dots next to the file and choose **Copy CID**.
4. Send the CID and the file's name (with its ending, such as `.mp4`) to the other person. Keep IPFS Desktop running until they have the file.

## Get a file

1. In IPFS Desktop, go to **Files**, click **Import**, then **From IPFS**.
2. Paste the CID. In the **Name** field, type the file's name with its ending, such as `video.mp4`. Without it, the file is named after its CID. Click **Import**. This adds a pointer, not the whole file yet.
3. Click the three dots next to the file and choose **Download**. Your web browser opens to save the file.

## Keep a file online

If the first computer goes offline, the file stays available only if another node holds it. To hold a copy, click the three dots next to the file, choose **Set pinning**, tick **Local node** and click **Apply**. Do this while the first computer is still online, and wait until the pin is complete. Leave IPFS Desktop running.
