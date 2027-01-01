## Understanding the Internet

<div class="note-detail">In detail: <a href="/notes/computer-networking/1-1">1.1 What Is the Internet?</a> and <a href="/notes/computer-networking/1-2">1.2 The Network Edge</a></div>

At its most fundamental level, the Internet is a network of interconnected networks.

The devices connected to it are called hosts or end systems. These include computers, smartphones, servers, and other Internet-connected devices.

Communication between these devices is governed by protocols. A protocol defines the format and order of messages exchanged between communicating entities, as well as the actions taken when those messages are transmitted or received.

I find it useful to divide the Internet into two main parts:

- **Network edge:** End systems and the applications running on them.
- **Network core:** Interconnected routers and communication links responsible for moving packets through the network.

Access networks connect end systems to their first router through technologies such as Ethernet, Wi-Fi, fiber, cable, and cellular networks.

Internet service providers (ISPs) interconnect to form the larger Internet.

## Packet switching and circuit switching

<div class="note-detail">In detail: <a href="/notes/computer-networking/1-3">1.3 The Network Core</a></div>

There are two fundamental approaches to moving data through a network.

### Circuit switching

Communication resources are reserved for the duration of a connection.

These resources can be allocated through:

- Frequency division multiplexing (FDM).
- Time division multiplexing (TDM).

Circuit switching provides predictable resource availability but can waste capacity when a connection is idle.

### Packet switching

Messages are divided into smaller units called packets, which share communication links with packets from other users.

Resources are allocated dynamically according to demand. This is known as statistical multiplexing.

Packet switching is particularly suitable for computer communication because network applications often transmit data in bursts.

However, sharing resources introduces the possibility of queueing delays, congestion, and packet loss.

Most packet switches use store-and-forward transmission, meaning they receive an entire packet before transmitting it onto the next link.

Dividing a large message into smaller packets also allows pipelining across multiple links.

### Forwarding versus routing

These are two distinct responsibilities of the network core.

- **Forwarding:** Moving an incoming packet to the appropriate outgoing interface using a forwarding table.
- **Routing:** Determining the paths packets should take through the network and establishing the information used for forwarding.

Forwarding is a local operation within a router. Routing is concerned with paths across the network.

## Network performance

<div class="note-detail">In detail: <a href="/notes/computer-networking/1-4">1.4 Delay, Loss and Throughput in Packet-Switched Networks</a></div>

There are four major sources of nodal delay:

| Delay | Meaning |
|---|---|
| Processing | Time spent examining the packet and determining how to handle it |
| Queueing | Time spent waiting for access to an outgoing link |
| Transmission | Time required to push all packet bits onto the link |
| Propagation | Time required for a signal to travel across the link |

The total nodal delay is

$$
d_{\text{nodal}}=
d_{\text{proc}}+
d_{\text{queue}}+
d_{\text{trans}}+
d_{\text{prop}}.
$$

### Transmission delay

$$
\boxed{d_{\text{trans}}=\frac{L}{R}}
$$

Where:

- $L$ is the packet length in bits.
- $R$ is the transmission rate in bits per second.

Transmission delay depends on packet size and link capacity.

### Propagation delay

$$
\boxed{d_{\text{prop}}=\frac{d}{s}}
$$

Where:

- $d$ is the length of the communication link.
- $s$ is the signal propagation speed.

Propagation delay depends on distance and the physical communication medium, not packet size.

A useful distinction to remember is that transmission delay concerns how long it takes to put bits onto a link, while propagation delay concerns how long those bits take to travel across it.

Increasing bandwidth reduces transmission delay but does not directly reduce propagation delay.

### Queueing and packet loss

Queueing delay depends on how much traffic is competing for an outgoing link.

Traffic intensity can be expressed as

$$
\boxed{\rho=\frac{La}{R}}
$$

where $a$ is the average packet arrival rate in packets per second.

As traffic intensity approaches one, queueing delays can increase significantly.

If packets arrive faster than they can be transmitted for a sustained period, the queue grows. Since router buffers have finite capacity, packets may eventually be dropped.

Unlike transmission and propagation delays under fixed conditions, queueing delay can vary considerably from packet to packet.

### Throughput and bottlenecks

Throughput measures the actual rate at which data is successfully transferred.

For a simple path with link transmission rates

$$
R_1,R_2,\ldots,R_n,
$$

the maximum achievable throughput, assuming no competing traffic or other limitations, is determined by the bottleneck link:

$$
\boxed{R_{\text{path}}=\min(R_1,R_2,\ldots,R_n)}
$$

Increasing the capacity of a link that is not the bottleneck does not necessarily improve end-to-end throughput.

### Bandwidth-delay product

$$
\boxed{\text{BDP}=R\,d_{\text{prop}}}
$$

For a single link, the bandwidth-delay product represents the number of bits that can simultaneously be in transit when the sender transmits continuously at the link's capacity.

It is essentially a measure of how much data the link can hold while that data is propagating.

When analyzing transport protocols later, bandwidth-delay product is also commonly expressed using round-trip time:

$$
\text{BDP}_{\text{RTT}}=R\cdot \text{RTT}.
$$

The distinction depends on whether we are considering data physically in transit in one direction or the amount of outstanding data needed to keep a connection fully utilized.

### Pipelining

Packetization allows different packets belonging to the same message to occupy different links simultaneously.

For $P$ equal-sized packets crossing $N$ identical store-and-forward links, ignoring processing, queueing, and propagation delays:

$$
\boxed{T=(N+P-1)\frac{L}{R}}
$$

The first packet must traverse all $N$ links. Subsequent packets can arrive at intervals of one packet transmission time.

This is one of the important performance advantages of dividing messages into packets.

## The Internet protocol stack

<div class="note-detail">In detail: <a href="/notes/computer-networking/1-5">1.5 Protocol Layers and Their Service Models</a></div>

The five-layer Internet protocol stack divides network communication into manageable responsibilities.

| Layer | Responsibility | Examples | Data unit |
|---|---|---|---|
| Application | Communication between applications | HTTP, SMTP, DNS | Message |
| Transport | Communication between application processes | TCP, UDP | Segment or datagram |
| Network | Moving packets between hosts | IP | Packet |
| Data link | Communication between directly connected nodes | Ethernet, Wi-Fi | Frame |
| Physical | Transmission of signals | Copper, fiber, radio | Bits |

The OSI reference model has seven layers. The five-layer Internet model incorporates the responsibilities of the session and presentation layers into the application layer.

### Encapsulation and decapsulation

As data travels down the protocol stack, each layer adds the information necessary to perform its responsibilities.

For a TCP/IP communication over Ethernet, the process is essentially:

1. The application produces a message.
2. TCP adds a transport header containing information such as port numbers.
3. IP adds a network header containing information such as IP addresses.
4. Ethernet adds framing information, including a header and trailer.
5. The physical layer transmits the resulting bits as signals.

The entire data unit produced by one layer becomes the payload of the layer below it.

At the receiving host, this process is reversed through decapsulation.

An important distinction is that port numbers help identify application endpoints, IP addresses identify network-layer endpoints, and link-layer addresses support communication across a particular link.

Routers primarily operate at the network, data link, and physical layers. They do not normally need to interpret application messages to forward IP packets.

Layering makes the Internet modular, interoperable, and easier to maintain because individual technologies can evolve without requiring the entire communication system to be redesigned.

## Networks under attack

<div class="note-detail">In detail: <a href="/notes/computer-networking/1-6">1.6 Networks Under Attack</a></div>

Network communication introduces several security concerns.

### Denial of service

A denial of service (DoS) attack attempts to make a service unavailable to legitimate users.

Three common forms are:

- **Vulnerability attacks:** Exploiting weaknesses that cause a system to crash or become unresponsive.
- **Bandwidth flooding:** Overwhelming the available network bandwidth.
- **Connection flooding:** Exhausting the resources required to establish or maintain connections.

### Distributed denial of service

A distributed denial of service (DDoS) attack generates traffic from multiple sources.

What makes this particularly interesting is that individual sources may not generate enough traffic to appear suspicious, while their combined traffic overwhelms the target.

This is why individual rate limits alone may be insufficient.

### Packet sniffing

Packet sniffers capture network traffic for inspection.

Tools such as Wireshark are useful for troubleshooting, understanding protocols, and security analysis.

Capturing encrypted traffic does not automatically allow someone to read its contents.

### IP spoofing

IP spoofing involves sending packets with forged source IP addresses.

An IP source address is not, by itself, proof of the sender's identity.

IP spoofing is distinct from a man-in-the-middle attack, which involves intercepting communication between parties.

### Establishing trust

Digital certificates and certificate authorities help authenticate communicating systems.

In HTTPS, certificates bind identities such as domain names to cryptographic public keys. This helps establish authenticated and encrypted communication.

Addressing, authentication, and encryption serve different purposes.

## How the Internet evolved

<div class="note-detail">In detail: <a href="/notes/computer-networking/1-7">1.7 History of Computer Networking and the Internet</a></div>

The history is easier to remember as a progression of problems being solved.

| Period | Development |
|---|---|
| 1960s | Packet switching introduced more flexible resource sharing |
| 1969 | ARPANET connected geographically separated research institutions |
| 1971 | Ray Tomlinson introduced networked email |
| 1973 | Ethernet enabled local computer networking |
| 1970s–1983 | TCP/IP enabled independently designed networks to interconnect |
| 1989–1990s | Tim Berners-Lee's World Wide Web made sharing and accessing information easier |
| 2000s onward | Broadband, wireless networks, smartphones, cloud computing, and content delivery networks expanded Internet connectivity and capabilities |

The Internet and the World Wide Web are not interchangeable terms.

The Internet is the underlying network infrastructure. The Web is one of the applications that operates over it.

## Things worth remembering

If I had to revisit this chapter quickly before moving into more advanced networking concepts, these are the distinctions I would want to remember:

- Packet switching shares resources dynamically, while circuit switching reserves them.
- Forwarding determines the next outgoing interface, while routing determines paths through the network.
- Transmission delay depends on packet size and transmission rate. Propagation delay depends on distance and signal speed.
- Queueing delay varies with traffic conditions.
- End-to-end throughput is constrained by the bottleneck.
- Bandwidth-delay product describes how much data can be in transit or outstanding.
- Packetization enables pipelining across links.
- Each layer treats the data unit from the layer above it as payload.
- Port numbers, IP addresses, and link-layer addresses operate at different levels of communication.
- Capturing traffic is not the same as decrypting it.
- An IP address does not prove the identity of its sender.
- The Internet is the infrastructure, not the Web itself.

These concepts provide the foundation for understanding the individual protocols, algorithms, and mechanisms that make Internet communication possible.
