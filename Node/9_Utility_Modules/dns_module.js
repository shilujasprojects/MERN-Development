// The DNS (Domain Name System) modulein Node.js provides utilities for performing DNS lookups and name resolution. It allows you to resolve
// domain names into IP addresses and vice versa, enabling applications to worlk seamlessly with network rrsources.

const dns = require('dns');         // Importing dns module

// 1. Domain Name Resolution : Resolve domain names to IP addresses or other records( A, AAAA, MX, etc..)
// 2. Reverse DNS Lookup : Convert IP address to domain names.
// 3. Custom DNS Servers : Set and use custom DNS Servers.

dns.lookup('example.com', (err, address, family) =>{        // Here - example.com : url to look from dns,
                                                            // it provide address,family of that corresponding url
    if(err){
        console.error('Error : ',err);
        return;
    }
    console.log(`Address : ${address}, Family: IPV${family}`);      // Output -- Address : 2606:4700::6812:1b78, Family: IPV6
});
