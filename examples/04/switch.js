const day = process.argv[2];
switch (day) {
  case "Sat":
  case "Sun":
    console.log("Weekend");
    break;
  case "Fri":
    console.log("Almost weekend");
  default:
    console.log("Work day");
}
