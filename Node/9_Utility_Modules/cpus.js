// os.cpus(); --  Returns a array of CPU core information. (Gives entire CPU info of my computer)

const os = require('os');       // Importing os module

console.log(os.cpus());

// Output be like :

// [
//   {
//     model: '12th Gen Intel(R) Core(TM) i5-12450H',
//     speed: 2496,
//     times: {
//       user: 1255671,
//       nice: 0,
//       sys: 1852765,
//       idle: 51575140,
//       irq: 359718
//     }
//   },
//   {
//     model: '12th Gen Intel(R) Core(TM) i5-12450H',
//     speed: 2496,
//     times: { user: 532343, nice: 0, sys: 642578, idle: 53508515, irq: 100625 }
//   },
//   {
//     model: '12th Gen Intel(R) Core(TM) i5-12450H',
//     speed: 2496,
//     times: {
//       user: 1577921,
//       nice: 0,
//       sys: 1695296,
//       idle: 51410218,
//       irq: 199515
//     }
//   },
//   {
//     model: '12th Gen Intel(R) Core(TM) i5-12450H',
//     speed: 2496,
//     times: { user: 589718, nice: 0, sys: 618296, idle: 53475421, irq: 82750 }
//   },
//   {
//     model: '12th Gen Intel(R) Core(TM) i5-12450H',
//     speed: 2496,
//     times: {
//       user: 1290765,
//       nice: 0,
//       sys: 1252390,
//       idle: 52140281,
//       irq: 130421
//     }
//   },
//   {
//     model: '12th Gen Intel(R) Core(TM) i5-12450H',
//     speed: 2496,
//     times: { user: 491421, nice: 0, sys: 477187, idle: 53714828, irq: 61531 }
//   },
//   {
//     model: '12th Gen Intel(R) Core(TM) i5-12450H',
//     speed: 2496,
//     times: {
//       user: 1315609,
//       nice: 0,
//       sys: 1171328,
//       idle: 52196500,
//       irq: 102109
//     }
//   },
//   {
//     model: '12th Gen Intel(R) Core(TM) i5-12450H',
//     speed: 2496,
//     times: { user: 512656, nice: 0, sys: 425843, idle: 53744937, irq: 38671 }
//   },
//   {
//     model: '12th Gen Intel(R) Core(TM) i5-12450H',
//     speed: 2496,
//     times: { user: 651531, nice: 0, sys: 497000, idle: 53534906, irq: 38312 }
//   },
//   {
//     model: '12th Gen Intel(R) Core(TM) i5-12450H',
//     speed: 2496,
//     times: { user: 739171, nice: 0, sys: 533656, idle: 53410609, irq: 37046 }
//   },
//   {
//     model: '12th Gen Intel(R) Core(TM) i5-12450H',
//     speed: 2496,
//     times: { user: 783078, nice: 0, sys: 531671, idle: 53368687, irq: 30046 }
//   },
//   {
//     model: '12th Gen Intel(R) Core(TM) i5-12450H',
//     speed: 2496,
//     times: { user: 849234, nice: 0, sys: 553312, idle: 53280890, irq: 29125 }
//   }
// ]