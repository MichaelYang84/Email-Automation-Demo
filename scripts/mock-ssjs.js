import fs from "fs";
import csv from "csv-parser";

const subscribers = [];

fs.createReadStream("./data/subscribers.csv")
  .pipe(csv())
  .on("data", (row) => {
    const message = `Email to ${row.Email}: Hi ${row.FirstName}, here’s your discount ${row.DiscountCode}`;
    console.log(message);
    subscribers.push(row);
  })
  .on("end", () => {
    console.log(`Processed ${subscribers.length} subscribers successfully.`);
  });
