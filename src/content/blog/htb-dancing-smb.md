---
title: "HTB Dancing: What I Learned About SMB Permissions"
summary: "A learning note from Hack The Box Dancing on what SMB does and why a reachable file share isn't the same as an authorised one."
category: ctf
date: "2026-12-14"
tags: [Hack The Box, SMB, Networking, Access Control]
draft: false
---

## What is SMB?

SMB stands for **Server Message Block**. It lets computers use shared resources over a network, including files, printers, and named pipes. It follows a client–server model: the client asks to use a resource, and the server handles the request. A mapped network drive is a familiar example. The files live on another machine, but they show up much like a local folder.

## What Dancing helped me understand

The part I want to remember is the difference between **reachability**, **authentication**, and **authorisation**:

- **Reachability:** Can the client communicate with the server?
- **Authentication:** How does the server establish who the client is?
- **Authorisation:** What is that identity allowed to do with this particular share?

Those questions are related, but an answer to one doesn't settle the others. In particular, knowing that an SMB service is reachable doesn't tell me whether a given user should be able to read or change files. I need to think about the permissions on the resource itself, not only the fact that it's on the network.

## How I’d apply it defensively

If I were reviewing a shared folder for a project team, I’d start by asking who needs it and whether they need to read, write, or both. For example, a folder of final reports could be readable by the whole team, while only the people responsible for the reports can update them. When someone leaves the team, their access should be reviewed rather than left in place by default.

My takeaway from Dancing is simple: **knowing what a service does is the starting point; knowing who should be allowed to use it is the security question.**

[Further reading: Microsoft’s overview of SMB file sharing](https://learn.microsoft.com/en-us/windows-server/storage/file-server/file-server-smb-overview)
