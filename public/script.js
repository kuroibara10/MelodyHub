const baseUrl = window.location.origin;

async function getRoute(path) {
  const res = await fetch(baseUrl + path);
  const text = await res.text();
  document.getElementById("output").innerText = text;
}

function openPicture() {
  window.open(baseUrl + "/picture", "_blank");
}

// async function getProtected() {
//   const username = document.getElementById("username").value;
//   const password = document.getElementById("password").value;
//   const credentials = btoa(`${username}:${password}`);

//   const res = await fetch(baseUrl + "/protected", {
//     headers: {
//       Authorization: "Basic " + credentials,
//     },
//   });

//   const text = await res.text();
//   document.getElementById("output").innerText = text;
// }

async function getProtected() {
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;
  const credentials = btoa(`${username}:${password}`);

  try {
    const res = await fetch(baseUrl + "/protected", {
      headers: { Authorization: "Basic " + credentials },
    });

    const text = await res.text();

    if (res.status === 200) {
      window.location.href = "dashboard.html";
    } else {
      alert("Not authorized!");
    }
  } catch (error) {
    alert("Error: " + error);
  }
}
