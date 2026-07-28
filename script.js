let parkingData = [];

function displayParking(data){

const container=document.getElementById("parkingContainer");

container.innerHTML="";

data.forEach(parking=>{

container.innerHTML+=`

<div class="card">

<h2>${parking.name}</h2>

<p><strong>Location:</strong> ${parking.location}</p>

<p>

<strong>Available Slots:</strong>

<span class="${parking.slots>0?'available':'full'}">

${parking.slots}

</span>

</p>

<div class="button-group">

<button
class="detailsBtn"
onclick="viewDetails(${parking.id})"
>
View Details
</button>

<button
class="bookBtn"
onclick="bookSlot(${parking.id})"
${parking.slots===0?"disabled":""}
>
${parking.slots===0?"Full":"Book Slot"}
</button>

</div>

</div>

`;

});

}

function searchParking() {

    const keyword = document
        .getElementById("location")
        .value
        .toLowerCase();

    const result = parkingData.filter(parking =>

        parking.location.toLowerCase().includes(keyword) ||

        parking.name.toLowerCase().includes(keyword)

    );

    if (result.length === 0) {

        document.getElementById("parkingContainer").innerHTML = `
            <div class="card">
                <h2>🚫 Service Not Available</h2>
                <p>Sorry! Parking service is not available at this location.</p>
            </div>
        `;

    } else {

        displayParking(result);

    }

}

function bookSlot(id){

const parking=parkingData.find(p=>p.id===id);

if(parking.slots>0){

parking.slots--;

alert("Parking Slot Booked Successfully!");

if (document.getElementById("parkingContainer")) {
    displayParking(parkingData);
}

}

else{

alert("No Slots Available");

}

}



function viewDetails(id){

    localStorage.setItem("parkingId", id);

    window.location.href = "parking-details.html";

}

async function loadParkingData() {

    try {

        const response = await fetch("https://wg7s0edky8.execute-api.ap-south-1.amazonaws.com/parking");

        const data = await response.json();

        if (data.body) {
            parkingData = JSON.parse(data.body);
        } else {
            parkingData = data;
        }

        parkingData = parkingData.map(item => ({
            id: item.parkingID,
            name: item.parkingName,
            location: item.location,
            slots: item.AvailableSlots,
            price: "₹" + item.price + "/hour"
        }));

        if (document.getElementById("parkingContainer")) {
            displayParking(parkingData);
        }

    } catch (error) {
        console.error("Error loading parking data:", error);
        alert("Failed to load parking data from AWS.");
    }
}

function loadParkingDetails() {

    const id = localStorage.getItem("parkingId");

    const parking = parkingData.find(p => p.id == id);

    if (!parking) return;

    document.getElementById("parkingName").innerText = parking.name;

    document.getElementById("parkingLocation").innerHTML =
        "<strong>Location:</strong> " + parking.location;

    document.getElementById("parkingPrice").innerHTML =
        "<strong>Price:</strong> " + parking.price;

    document.getElementById("parkingSlots").innerHTML =
        "<strong>Available Slots:</strong> " + parking.slots;

}

async function bookNow() {

    const id = parseInt(localStorage.getItem("parkingId"));

    try {

        const response = await fetch(
            "https://wg7s0edky8.execute-api.ap-south-1.amazonaws.com/book",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    parkingID: id
                })
            }
        );

        const result = await response.json();

        alert(result.message);
        await loadParkingData();
        loadParkingDetails();
       
    } catch (error) {

        console.error(error);

        alert("Booking Failed!");

    }

}

   if (window.location.pathname.includes("parking-details.html")) {

    loadParkingData().then(() => {
        loadParkingDetails();
    });

} else {

    loadParkingData();

}


async function loadParkingData() {

    try {

        const response = await fetch("https://wg7s0edky8.execute-api.ap-south-1.amazonaws.com/parking");

        const data = await response.json();

        // If Lambda returns { statusCode, body }
        if (data.body) {

            parkingData = JSON.parse(data.body);

        } else {

            // If API returns the array directly
            parkingData = data;

        }

        // Convert AWS field names to your frontend field names
        parkingData = parkingData.map(item => ({
            id: item.parkingID,
            name: item.parkingName,
            location: item.location,
            slots: item.AvailableSlots,
            price: "₹" + item.price + "/hour"
        }));

       if (document.getElementById("parkingContainer")) {
    displayParking(parkingData);
}

    } catch (error) {

        console.error("Error loading parking data:", error);

        alert("Failed to load parking data from AWS.");

    }

}

if (document.getElementById("parkingContainer")) {
  if (document.getElementById("parkingContainer")) {
    displayParking(parkingData);
}
}