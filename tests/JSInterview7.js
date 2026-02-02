import { rejects } from "node:assert";

function featchData(callback) {
    //featch data from server resolve, pending, rejected.
    return new Promise((resolve) => {
        setTimeout(async () => {
            console.log("Data fetched");
            const data = "Sample Data";
            await rejects(Promise.reject("I am rejected"));
            resolve(data);
        }, 2000);
    })
}

// function processData(data) {
//     console.log("Processing:", data);
// }

featchData().then(function (data) {
    // processData(data);
    console.log("Processing:", data);
});

//This is called Promise-based approach

// Expected output after 2 seconds:
// Data fetched
// Processing: Sample Data

const data = await featchData();
console.log("Processing:", data);

// This is called Async-Await approach