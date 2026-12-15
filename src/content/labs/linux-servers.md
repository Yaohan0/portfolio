---
title: Linux Server Administration and Security
slug: linux-servers
order: 60
status: Completed
type: Academic project
description: My team set up separate Linux servers for SSH and Apache. I helped troubleshoot access problems and tested both services from a client on the same network.
tools:
  - Linux
  - SSH
  - Apache HTTP Server
  - systemctl
  - NetworkManager
topics:
  - SSH access
  - Apache HTTP
  - Troubleshooting
  - Linux permissions
  - Service management
---

## Could a client actually use both servers?

For our Servers Administration & Security (SADS) project, my team built a small internal network with three machines. One Linux server handled remote logins over SSH. A second ran Apache and served a web page. The third was our client, where we could test both services from a user’s perspective.

My part was to help troubleshoot access and service faults and verify the connections from the client. The distinction that mattered most was between **reaching a machine** and **using the service it provides**. A reply to a ping answered the first question, but I still had to log in and load the page.

## How I checked the setup

### 1. Check the internal network

Our first test was whether the three machines could ping one another. The two servers needed stable addresses so the client could consistently reach the right machine. I learnt to compare the address on the active interface with the saved NetworkManager profile. A profile can contain the right settings while a different connection is active.

The Week 6 networking practical gave me three useful checks: `nmcli connection show --active` for the active profile, `ip address` for the address in use and `ip route` for the path to the destination. Since our client and servers shared an internal network, we could test both services without relying on Internet access.

### 2. Verify an SSH login

From the client terminal, I checked that I could sign in to the SSH server and reach a remote shell. An authentication prompt was only an intermediate result. The test passed when the intended account had a session on the correct host.

When troubleshooting, I’d distinguish a connection that never reached a login prompt from a login the server rejected. In the first case, I’d check the destination, the SSH service and its listening socket. In the second, I’d focus on the account and its permitted sign-in method. That distinction helped me decide what to check next without changing several settings at once.

### 3. Request the Apache page from the client

I opened the web server’s address in the client browser and checked for the expected Apache default page. Viewing it from the server itself would have missed any problem between the client and the server.

One useful distinction here is between a **timeout** and an **HTTP error**. If the browser receives a 403 response, a web server has answered the request. I’d check which resource it tried to serve and review the access rules, file permissions and [Apache error log](https://httpd.apache.org/docs/2.4/logs.html#errorlog). A timeout gives me less information, so I’d start by checking connectivity and whether the service was listening.

## What the Linux practicals added

### Running now versus starting at boot

In the services lab, I practised checking both `systemctl is-active` and `systemctl is-enabled`. They answer different questions. A service I start manually can work for the demonstration without being configured to start at boot. I’d repeat the client tests after a restart before reporting that the setup survives one.

### Shared directories and permissions

In the permissions lab, the aim was to let a project group share a directory while keeping other users out. Mode `770` gave the owner and group access. Adding the setgid bit, for `2770`, made new files inherit the directory’s group.

That still left a practical question: **could a second group member edit a file created by the first?** Group ownership alone doesn’t grant write access. I’d check the new file’s permissions and the creator’s default permission mask before widening access to the directory.

### Storage, backups and packages

- **Storage:** I practised creating logical volumes, formatting them with ext4 and mounting them. I compared the volume size with the space available in the mounted file system, since expanding one doesn’t necessarily expand the other.
- **Backups:** The scheduling exercise used a daily 2 am backup job. To verify a backup, I’d restore a sample file and compare it with the original. A scheduled job alone only tells me when it should run.
- **Packages:** In the local repository lab, I learnt to check which repositories DNF could use and query the installed Apache package with RPM. That separated three questions: was the software available, was it installed and was it running?

## What I’d keep in a test record

For this project, the clearest evidence of success was a remote shell on the SSH server and the expected web page in the client browser. In a handover, I’d pair each result with the client used, the destination, the expected behaviour and the change made before the retest. That would give a teammate enough detail to repeat the check if the same problem came back.
