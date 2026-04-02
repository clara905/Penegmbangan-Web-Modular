exports.getWarnets = (req, res) => {
  res.json([
    { id: 1, service: "Sewa komputer", harga: 10000},
    { id: 2, service: "Print", harga: 1000},
    { id: 3, service: "Scan", harga: 2500},
    { id: 4, service: "Gaming room", harga: 15000},
    { id: 5, service: "Console", harga: 5000}
  ])
};