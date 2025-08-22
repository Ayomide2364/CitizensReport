document.addEventListener("deviceready", onDeviceReady, false);

function onDeviceReady() {
  console.log("Cordova Ready!");
}

function addIncident() {
  navigator.geolocation.getCurrentPosition(
    function (pos) {
      const lat = pos.coords.latitude;
      const lon = pos.coords.longitude;
      document.getElementById(
        "output"
      ).innerHTML = `Incident submitted! Location: ${lat}, ${lon}`;
    },
    function (err) {
      alert("Error getting location: " + err.message);
    }
  );
}

function viewIncidents() {
  document.getElementById("output").innerHTML =
    "Viewing all incidents (coming soon)";
}
