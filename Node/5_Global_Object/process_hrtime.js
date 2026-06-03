
// Returns high-resolution real time (in the form of an array [seconds,nanoseconds]) for measuring performanceor benchmarks.

const start = process.hrtime();

// Some code to measure the performace of the system based on the current seconds and nano seconds 
// These are used mainly in rael-time high-level projects like banking and so on.

const end = process.hrtime(start);
console.log(`Execution time : ${end[0]}s ${end[1]/1000000}ms`);
