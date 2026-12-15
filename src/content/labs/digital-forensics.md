---
title: Digital Forensics Investigation
slug: digital-forensics
order: 50
status: Completed
type: Academic project
description: I found two deleted Word files in a disk image, traced a text file to sector 35 in HxD and compared email timestamps across time zones.
tools:
  - Forensic Toolkit (FTK)
  - HxD
  - VirtualBox
  - Kali Linux
  - MultiHasher
topics:
  - Disk imaging
  - FAT12
  - Email forensics
  - Image analysis
  - Chain of custody
  - Forensic reporting
---

## Why did the documents disappear?

In my first Forensics in Digital Security practical, I loaded a sample into **Forensic Toolkit (FTK)** as an individual file. The Documents category showed **0**. I started a second case with the same sample, this time telling FTK it was an acquired drive image.

FTK now showed a FAT12 file system. Under Documents, I could see two deleted Word files, including *Graphic sources.doc*. In the Graphics view, I could still open a deleted JPEG.

The difference was how FTK interpreted the sample. In the first case, I’d asked it to examine one file. In the second, it could follow the directory entries **inside** that file. If I’d stopped after the first pass, I might have reported that there were no documents on the disk.

## Finding a file by hand in HxD

In a separate practical, I used the HxD hex editor to work out where a text file started on a floppy disk image. I wanted to connect the filename in the directory to the bytes on disk.

### From a directory entry to sector 35

The boot sector gave me the layout. Each sector held **512 bytes**, and each cluster occupied one sector. The bytes for the sector size appeared as `00 02`. Reading them in little-endian order gave me `0x0200`, or 512 in decimal.

1. **Find the root directory.** The reserved sector and two nine-sector file allocation tables occupied sectors 0 to 18. The root directory started at sector 19.
2. **Find the data area.** The directory had room for 224 entries of 32 bytes each. That took up 7,168 bytes, or 14 sectors. The first data sector was therefore 19 + 14 = **33**.
3. **Locate the file.** The directory entry for `TestFile123.txt` pointed to cluster 4. FAT numbers the first data cluster as 2, so cluster 4 was two clusters into the data area: `33 + (4 − 2) × 1 = 35`.

### What changed when the file grew?

The worksheet compared two snapshots of the allocation table. In the first, cluster 4 held the end-of-chain marker `0xFFF`. When the file grew beyond 512 bytes, the entry for cluster 4 pointed to cluster 5 instead. Cluster 5 now held the end marker.

That example helped me understand **file slack**. If a file were 600 bytes long on this disk, it would occupy two clusters with a combined capacity of 1,024 bytes. The last 424 bytes would sit outside the file’s logical contents. I’d record anything found there separately from the text a reader would see when opening the file.

## Preserving and checking a copy

The acquisition exercise used a 200 MB virtual source disk and a 300 MB destination. It made me think carefully about what I was comparing when I checked a hash.

- **Acquisition:** The lab compared the source disk with its bit-for-bit image. Both inputs covered the same range of bytes.
- **Reconstruction:** After restoring the image to the larger disk, the check compared the original text file with its restored copy. A whole-disk comparison would also include the extra space on the destination.

The exercise used MD5 for those comparisons. For a new investigation, I’d also record a SHA-256 digest because [MD5 has known collision weaknesses](https://www.rfc-editor.org/rfc/rfc6151.html#section-2). I’d keep the original separate from my working copy and log who handled it, when and why. A hash helps me check the bytes; the **chain of custody** documents how the evidence got to me.

## When two pictures look identical

In the image forensics practical, I compared a bitmap with a version containing a hidden message. My answer to the side-by-side comparison was simple: I couldn’t see a difference.

A hash comparison answers a narrower question. Different hashes tell me the files differ, but they don’t tell me why. A metadata edit could also change the bytes without changing the visible picture. I’d need evidence of the message itself before attributing a difference to steganography.

## An email that looked an hour late

In the email practical, I recorded two timestamps from a sample message. The clock times looked more than an hour apart until I accounted for their UTC offsets.

- **Message date:** 14 Jan 2008, 22:35:39 at UTC−08:00 → **15 Jan, 14:35:39** in Singapore.
- **Delivery date:** 14 Jan 2008, 23:35:49 at UTC−07:00 → **15 Jan, 14:35:49** in Singapore.

The recorded times were **10 seconds apart**. I’d keep the original values alongside the converted times so another examiner could check both the offsets and the change of date.

I wouldn’t report that the email took exactly 10 seconds to travel. The [email Date field](https://www.rfc-editor.org/rfc/rfc5322.html#section-3.6.1) represents when the sender considered the message ready to send. To reconstruct its route, I’d compare the receiving servers’ timestamps with available mail logs and use the Message-ID to look for corresponding records.

## How I’d report the findings

I’d bookmark relevant items in FTK and include the evidence identifier, path, viewing method and time zone in my notes. The most useful detail in my first practical turned out to be the import option. Without it, someone repeating my work could get a completely different result.

My finding would read: **“FTK listed two deleted Word documents in the FAT12 drive image.”** The directory entries support that statement. They don’t establish who deleted the files or why.
