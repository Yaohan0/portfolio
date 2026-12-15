---
title: IT Security Management and Audit
slug: it-security-management-and-audit
order: 2
status: Y2S2
type: Revision notes
description: How I use Bash to check Ubuntu settings against a CIS benchmark, interpret the output and write a finding someone else can verify.
tools:
  - Bash
  - Ubuntu 24.04 LTS
  - GNU grep
  - awk
  - systemd
  - auditd
topics:
  - ITSMA
  - CIS Benchmarks
  - Linux auditing
  - SSH and privileges
  - Logging
  - Governance
---

## What does a blank result mean?

Suppose a script searches a policy file and prints nothing. Did the system pass? That depends on what I was looking for.

- If I searched for a **prohibited setting** and found none, the check may pass.
- If I searched for a **required setting** and found none, the check may fail.
- If I couldn’t **read the file**, I don’t have enough evidence for either verdict.

That distinction is why I keep the command’s result separate from the audit verdict. These are practice examples from my ITSMA coursework, using the **CIS Ubuntu Linux 24.04 LTS Benchmark v2.0.0**.

## Choosing the right baseline

The **CIS Controls** describe security practices across an organisation. A **CIS Benchmark** gives configuration recommendations for a particular product. I record the version and profile alongside a finding so another person can apply the same criteria.

**Level 1** is the starting baseline. **Level 2** adds restrictions that may affect functionality or performance. I also check whether I’m reviewing a server or workstation. A printing service might have a clear purpose on a desktop but no approved use on a web server.

Three principles help me remember what the checks are trying to achieve:

- **Least privilege:** Give an account only the permissions its job requires.
- **Least functionality:** Keep only the services and features the machine needs.
- **Defence in depth:** Combine controls. File permissions limit access, AppArmor can restrict a program further, and audit records help explain what happened.

## Week 1: writing read-only Bash checks

The lab separates **auditing** from **remediation**. My check records the current state. Changing a setting while measuring it would make it harder to show what was originally wrong.

1. **Record the context.** Capture the hostname, kernel release, auditor and timestamp in a dated log.
2. **Collect the evidence.** Use `stat` for permissions and ownership, `awk` for fields such as the numeric user ID, and `grep` for matching lines. Check for read errors before interpreting the output.
3. **Compare with the requirement.** Use a function for a repeated test and a loop over an array of files or modules. Quote variables so a path containing spaces stays intact.
4. **Report the result.** Include the expected and observed values. The lab scripts use `0` for PASS, `1` for FAIL and `2` for ERROR. The runner captures each result immediately and uses `tee` to show and save the output.

**Counting matters:** one script can check several filesystem modules. A runner counting script exit codes tells me how many scripts passed, not how many individual recommendations passed.

### Worked example: “644 or more restrictive”

The digits describe the owner, group and everyone else. Read is worth 4, write 2 and execute 1. I compare the permissions each digit grants, not just the size of the number.

- **644 → PASS.** The owner can read and write. The group and others can only read.
- **600 → PASS.** The group and others have lost read access. No new permission was added.
- **611 → FAIL.** Although 611 is smaller than 644, the group and others gained execute access.

Ownership is a separate check. A correct mode doesn’t tell me whether the right account owns the file.

## What I check on Ubuntu

### Initial setup · Section 1

- **Accounts and modules:** Check that only the expected root account has UID 0. For an unused filesystem module, distinguish whether it’s available, loaded now or prevented from loading later.
- **Mounts:** Check the mount point itself and its options. In the lab, a separate `/tmp` requires `nodev`, `nosuid` and `noexec`. They restrict device files, privilege changes through special permission bits and direct execution respectively.
- **System settings:** Compare running kernel settings with the saved configuration. Review bootloader protection, login banners and whether AppArmor profiles are enforcing restrictions or only recording violations.
- **Packages:** Compare repositories and signing keys with the approved list. An automated inventory can tell me what’s present; I need the organisation’s policy to decide whether it belongs there.

### Services and scheduling · Section 2

I distinguish an **installed package**, an **active service** and a service **enabled at boot**. A stopped service can still have an enabled socket that starts it when a request arrives. The verdict depends on whether policy requires removal or simply prohibits use.

I also check whether listening services have a documented purpose, whether one approved time synchronisation service is active and who can schedule jobs through cron or at. Consistent clocks matter when I compare events across machines.

### SSH and administrative access · Sections 5.1 and 5.2

For SSH, I compare the effective configuration with the benchmark. An included file can set a value before the main file does. Reading one line in isolation can give me the wrong answer. I review direct root login, permitted users and groups, key file permissions and session limits.

For local administration, **sudo** delegates commands under a policy, while **su** switches user identity. I review who can use each, when authentication is required and whether privileged actions leave a record.

### Logging and auditing · Section 6

- **journald and rsyslog:** Collect, store or forward system messages. I check retention, access to log files and where the records go.
- **auditd:** Records events selected by audit rules. I compare loaded rules with the saved set. The audit login ID (`auid`) helps link a privileged action to the original login session.
- **AIDE:** Compares file attributes and hashes with a baseline. A change calls for investigation; it might also be an authorised update.

## Turning a result into a finding

**Practice scenario:** The lab requires the audit log directory to have mode 750 or stricter. The observed mode is 755.

- **Verdict:** FAIL. The final 5 gives other users read and traversal permissions on the directory. It doesn’t prove they can read every log file inside.
- **Evidence to record:** The path, observed mode, owner, group, timestamp and applicable benchmark requirement.
- **Follow-up:** Check for an approved exception. If none applies, recommend that the system owner restrict access and then repeat the check.

A **technical finding** describes a configuration gap. A **governance finding** describes a process gap. The directory permissions could pass while nobody has responsibility for reviewing the logs. Those problems need different fixes.

## Test yourself

<details>
<summary>GNU grep returns 1 when looking for a forbidden setting. Is that a FAIL?</summary>
<p><strong>Not automatically.</strong> The search found no matching line. If the source was readable and the search covered the whole policy, that supports a PASS for this check. The lab script’s verdict codes are separate from grep’s exit codes.</p>
</details>

<details>
<summary>The running kernel value is correct, but the required saved setting is absent. Pass or fail?</summary>
<p><strong>FAIL for persistence.</strong> The running value meets the requirement today, but the audit also requires evidence that the setting will be reapplied at boot.</p>
</details>

<details>
<summary>A service is inactive, but its activation socket is enabled. Can I mark it unused?</summary>
<p><strong>No.</strong> A request could start the service. Check both units against the rule before recording a verdict.</p>
</details>

<details>
<summary>Every automated check passes. Is the audit complete?</summary>
<p><strong>No.</strong> I still need to review manual controls, business approvals, exceptions and evidence that someone actually reviews the logs.</p>
</details>

## References

- [CIS Ubuntu Linux Benchmarks](https://www.cisecurity.org/benchmark/ubuntu_linux)
- [GNU grep exit status](https://www.gnu.org/software/grep/manual/html_node/Exit-Status.html)
- [Ubuntu OpenSSH server configuration](https://documentation.ubuntu.com/server/how-to/security/openssh-server/)
