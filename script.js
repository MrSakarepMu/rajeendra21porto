const data = {
  game: {
    title: "Game Development",
    images: [
      "images/Unity/game1.jpg",
      "images/Unity/game2.jpg",
      "images/Unity/game3.jpg"
    ]
  },
  android: {
    title: "Android Application",
    images: [
      "images/Android/app1.jpg",
      "images/Android/app2.jpg",
      "images/Android/app3.jpg"
    ]
  },
  "3d": {
    title: "3D Design",
    images: [
      "images/3D/rocket.png",
      "images/3D/gatauapaan.png",
      "images/3D/clock.png"
    ]
  },
  iot: {
    title: "IoT System",
    images: [
      "images/IOT/iot.jpeg",
      "images/IOT/robotic.jpeg",
      "images/IOT/drone.jpeg"
    ]
  }
};

function openGallery(category) {
  const item = data[category];
  if (!item) return;

  document.getElementById("gallery-title").textContent = item.title;
  document.getElementById("img1").src = item.images[0];
  document.getElementById("img2").src = item.images[1];
  document.getElementById("img3").src = item.images[2];

  document.getElementById("gallery").style.display = "flex";
}

function closeGallery() {
  document.getElementById("gallery").style.display = "none";
}

function scrollProject() {
  document.getElementById("project").scrollIntoView({ behavior: "smooth" });
}

// Tutup gallery kalau klik di luar kotak
document.getElementById("gallery").addEventListener("click", function (e) {
  if (e.target === this) closeGallery();
});