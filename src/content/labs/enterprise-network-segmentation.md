---
title: Enterprise Network Segmentation
slug: enterprise-network-segmentation
order: 20
status: Completed
type: Academic project
description: Planned a campus network with VLSM, verified Windows DNS on AWS, and implemented the same topology in Packet Tracer with VLANs, multi-area OSPF and a tested backup WAN path.
tools:
  - Cisco Packet Tracer
  - Cisco IOS
  - Windows Server
  - AWS EC2
topics:
  - VLSM and IPv4 addressing
  - DNS zones and A records
  - VLANs and inter-VLAN routing
  - DHCP relay and wireless LANs
  - Multi-area OSPF
  - Network failover
files:
  - name: "Enterprise Networking Proposal — Portfolio Edition"
    type: "Word report"
    url: "/downloads/enterprise-networking-proposal.docx"
  - name: "Enterprise Networking Implementation — Portfolio Edition"
    type: "Word report"
    url: "/downloads/enterprise-networking-implementation.docx"
---

## Project overview

This coursework had two parts. First I planned the addressing for a campus network with staff, student, guest and departmental segments, and tested a DNS service on a Windows Server EC2 instance. Then I took the same campus topology into Cisco Packet Tracer, configured its network and services, and tested what happened when its primary link failed.

![Simplified Topology Y: three campus OSPF areas connect to a shared backbone, with primary and backup routes to simulated external services](../../assets/ennk-topology.svg)

*Topology Y, simplified from my proposal. The diagram shows the logical network without the original addresses or device credentials.*

## Part 1 — Network proposal and AWS DNS

### Turning the topology into an addressing plan

I listed the required host count for every LAN and VLAN, then allocated subnets from largest to smallest using **Variable Length Subnet Masking (VLSM)**. Starting with the largest networks made it easier to keep contiguous blocks available. For example, Network F needed **854 hosts**. A /23 would give 510 usable addresses, so I moved up to a /22, which gives 1,022. Point-to-point router links needed just two usable addresses, so I assigned /30s instead.

I recorded each subnet’s prefix, usable range, broadcast address and planned gateway, then annotated Topology Y to show where each subnet belonged. I kept the unused range for future expansion. The table became my reference when I assigned interfaces and DHCP pools in Packet Tracer; I didn’t have to work out the addressing again at each device.

### Building and testing Windows DNS on AWS

I launched a Windows Server instance in AWS EC2 for a separate proof of concept. In Server Manager, I installed the **DNS Server** role and its management tools. In DNS Manager, I created a primary forward lookup zone and added an IPv4 host **A record** for the project’s test hostname. I checked the record locally on the server first, which helped separate a bad zone or record from any problem reaching the server over the network.

![Windows DNS Manager confirming successful creation of the test host record](../../assets/ennk-dns-record.png)

*Proposal report: Windows DNS Manager confirms that the A record was created in the lab’s forward lookup zone.*

I set my laptop to use the EC2 DNS service and ran **nslookup**. The response came from the EC2 resolver and matched the IPv4 address I had entered in the record. I then pinged the test hostname from the laptop: it resolved to the same address and returned **four replies out of four**. These were two different checks. The lookup showed that the EC2 DNS service could answer the query; the ping showed that the address returned in the record was reachable. The ping was not a test of the EC2 instance itself.

## Part 2 — Building the topology in Packet Tracer

### Establishing the base network and securing management

I carried the proposal’s addressing table into Packet Tracer and assigned router LAN and WAN interfaces, default gateways, and the simulated public DNS, HTTP, mail and DHCP servers. I set static addresses on the **internal DHCP servers** too. The routers needed stable destinations for DHCP relay even though the end devices would get addresses dynamically.

I applied the management baseline to the routers and switches: meaningful hostnames, protected local credentials and **SSHv2** for remote management. I restricted the remote access lines to SSH with local authentication rather than allowing Telnet. I checked a representative router and switch for interface state and SSH version, then checked their saved settings to confirm the SSH-only configuration.

### From switch port to gateway: VLANs and automatic addressing

I assigned endpoint ports to their **access VLANs** and configured **802.1Q trunks** on links that needed to carry multiple VLANs. In the engineering and computer science segments, for example, the trunk carried VLANs 100, 200 and 300 to a single router interface. With **router-on-a-stick**, that physical port had no IPv4 address of its own; each tagged subinterface had the gateway for its VLAN. I checked that the switch trunk carried the expected VLANs and that the gateway subinterfaces were up.

I gave each client network its own **DHCP pool** with the correct mask, gateway and DNS server, keeping addresses already assigned to network infrastructure outside the pool. When the DHCP server was in a different subnet, I configured **DHCP relay** on the client-facing router interface. This let the server select the right pool even though the client’s initial request was a local broadcast. I checked the address, gateway and DNS settings the client actually received rather than relying on the pool configuration alone.

### Keeping student and warden Wi-Fi on separate VLANs

I configured a **Cisco 3504 Wireless LAN Controller (WLC)** and checked that all six lightweight access points registered. I mapped the warden and student WLANs to **VLANs 800 and 900** respectively, with separate gateways and DHCP pools. The switch trunk carried both networks, and the controller used a separate logical interface for the student WLAN.

Access-point registration only showed that the controller could manage the APs. To check that clients actually worked, I joined each WLAN with a test client, verified that it received a lease from the expected pool, and checked that it could reach its own gateway.

### Joining the campus areas and providing two WAN exits

I used **multi-area OSPF** inside the campus. Area 0 was the backbone, and area border routers connected Areas 100, 200 and 300. I kept OSPF off the simulated ISP connection and made end-user LAN interfaces passive so the router could advertise those networks without trying to form adjacencies with clients. I verified router adjacencies and learned routes before testing across networks.

At the edge, I used a primary static default route and a **floating static default route** on the backup router. Under normal operation the primary edge advertised the default route into OSPF. The backup static route was less preferred and stayed inactive while the primary route was available. I configured **dynamic Port Address Translation (PAT)** at both exits so private clients could reach the simulated external services whichever exit was active. I also set static return routes on the ISP side for both translation pools.

### Verifying client services

I first checked each layer: interface status and VLANs, client addressing, learned routes, and then application services. An internal client resolved the simulated public web server by name and loaded its page. That checked DNS and HTTP, not just whether ICMP got through. I also sent a test email and verified it in the receiving client’s inbox.

![Packet Tracer client displaying the simulated public website after resolving its hostname](../../assets/ennk-web-verification.png)

*Implementation report: a campus client successfully loads the simulated public web service by hostname.*

### Testing failover and recovery

1. **Baseline:** I confirmed that an internal client could reach the external DNS and web server addresses. I checked the translations on the primary edge to verify which router was carrying the traffic.
2. **Failure:** I disabled the primary WAN link in Packet Tracer. The primary edge withdrew its default advertisement. After OSPF reconverged, the backup router installed and advertised its floating static route, and the internal router’s default next hop changed.
3. **Backup and recovery:** With the primary link still down, I repeated the connectivity tests and checked that new PAT translations appeared on the backup edge. I then restored the link and verified that the primary path became preferred again. This demonstrated route recovery in the simulation; I didn’t measure convergence time or assume that existing sessions would survive the transition.

### What I would improve next

I proposed least-privilege **access control lists (ACLs)** for student, guest and management traffic, plus quality-of-service changes for the WAN links. I did not implement or test these proposals. VLANs separated broadcast domains, but the router still routed between them; I would need to verify the intended allow and deny rules separately before claiming that the user groups were isolated.
