function fetchData(callback) {
    //featch data from server
    setTimeout(() => {
        console.log("Data fetched");
        const data = "Sample Data";
        callback(data);
    }, 2000);
}

function processData(data) {
    console.log("Processing:", data);
}

function modifyData(data) {
    console.log("Modifying:", data);
}

fetchData(processData);
fetchData(modifyData);

// Expected output after 2 seconds:
// Data fetched
// Processing: Sample Data
// Data fetched
// Modifying: Sample Data

