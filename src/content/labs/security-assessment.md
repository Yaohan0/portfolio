---
title: Security Assessment Case Study
slug: security-assessment
order: 40
status: Completed
type: Academic project
description: I documented an exposed internal notice in a training lab and contributed to a team report explaining security findings, their impact and recommended fixes.
tools:
  - EC-Council labs
  - Linux
  - OWASP ZAP
topics:
  - Access control
  - Network services
  - Web security
  - SQL injection prevention
  - CVSS v3.1
  - Security reporting
---

## What an internal notice taught me

In one of my Ethical Hacking & Intrusion Prevention (EHIP) labs, I found that an anonymous visitor could read an internal staff notice on a file server. My notes also showed a web server listing the contents of a directory. At first glance, both looked like examples of the same problem. But I only had evidence of **internal information being disclosed** in one of them.

That distinction shaped how I approached the rest of the module. I learnt to ask three questions before writing a finding: **Who had access? What could they actually do? What should they have been allowed to do?**

## How I assessed the evidence

### Defining the scope

The coursework used authorised training environments. Before an assessment, I needed to understand which systems were in scope, what the owner had permitted and what evidence I could keep. A public DNS record might tell me something about an organisation’s infrastructure, but it tells me nothing about my permission to test it.

The networking labs helped me distinguish **footprinting, scanning and enumeration**. They answered different questions about the lab: what information was already public, which services were reachable, and what those services made available to a particular user. I used those distinctions to decide how much I could reasonably claim in my notes.

### Writing up the file-sharing example

I’d describe the finding as **“Internal staff notice readable without signing in.”** That tells the person responsible for the server more than a heading like “FTP enabled”.

- **Evidence:** The file service allowed anonymous access to a notice intended for staff. My notes recorded what the visitor could read.
- **Impact:** The notice disclosed internal account-management information. The read access alone did not establish that a visitor could change files or administer the server.
- **Recommendation:** Move staff notices into a restricted area. If the organisation needs public downloads, keep them separate and limit that area to approved files.
- **How I’d verify the fix:** An anonymous visitor should no longer be able to read the notice. An authorised staff member should still be able to read it, and any intended public downloads should still work.

For the web directory, I could document that the listing was visible. I hadn’t established that it contained private files, so I wouldn’t report a second disclosure on that evidence alone.

## What I learnt about prevention

### Linux accounts and permissions

Linux file ownership made more sense to me once I connected it to the account running a process. A scheduled task might need elevated privileges, but that doesn’t mean everyone should be able to edit the file it runs. I learnt to consider both **who runs the task** and **who can change its inputs**.

The privilege escalation lessons covered delegated administrator rights, special permissions on executables and scheduled jobs. My takeaway was to look for a specific responsibility behind every elevated permission. If a service only needs to read a report, I should be able to explain why it also has permission to overwrite it.

### Web servers, applications and databases

The web labs helped me separate a server configuration issue from a mistake in application code. A directory listing is a question about what the server publishes. For a file upload, the application also has to decide who may upload a file, which types it accepts and who can retrieve the result.

**SQL injection** gave me a concrete example of a different boundary: the one between a database instruction and a value supplied by a user. Think of a student directory searching for a surname like *O’Connor*. The apostrophe belongs in the name. Rejecting names with punctuation would make the search less useful and leave the underlying query design unchanged.

With a **parameterised query**, the application defines the SQL statement and passes the surname separately as a value. I’d also limit the database account to the permissions the search feature needs. The first measure keeps the input separate from the instruction; the second limits what the account can do.

## How I contributed to the team report

I helped document findings from an authorised coursework lab, explain their impact and recommend defensive changes. The reporting exercises gave me a way to check my writing: if I removed the screenshot, would a reader still understand what happened, who was affected and what needed to change?

We studied **CVSS v3.1** to describe technical severity. I learnt to check that the written impact, the metric choices in the scoring vector and the final rating agreed. In the file-sharing example, reading an internal document supports a confidentiality impact. I’d need separate evidence to claim that someone could alter it or interrupt the service.

Severity also leaves out a question the owner needs answered: *how important is this particular resource?* A public timetable and a private staff notice might sit on the same server, but exposing them has different consequences. That context belongs in the report alongside the score.

The biggest change in how I write now is how I finish a finding. Instead of ending with “restrict access”, I describe **what should stop working and what must keep working**. That gives the person making the change a practical way to check it.

## References

- [FIRST: CVSS v3.1 User Guide](https://www.first.org/cvss/v3.1/user-guide) — the difference between severity and risk.
- [OWASP: SQL Injection Prevention](https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html) — parameterised queries and database permissions.
