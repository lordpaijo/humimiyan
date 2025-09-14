// ===== Firebase Import via CDN =====
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js";
import {
  getDatabase,
  ref,
  onValue,
} from "https://www.gstatic.com/firebasejs/10.12.5/firebase-database.js";

// ===== Firebase Config =====
const firebaseConfig = {
  apiKey: "AIzaSyCVK9i7Z61Fyj4XUpd20DuoJ-KYXrXRJG8",
  authDomain: "humimiyan.firebaseapp.com",
  databaseURL:
    "https://humimiyan-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "humimiyan",
  storageBucket: "humimiyan.appspot.com", // ✅ sudah diperbaiki
  messagingSenderId: "505811719265",
  appId: "1:505811719265:web:c0906f59bc1ece91b18620",
  measurementId: "G-PXM5BZ4J81",
};

// ===== Init Firebase =====
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

// ===== DOM Elements =====
const moistureValue = document.getElementById("moistureValue");
const statusIndicator = document.getElementById("statusIndicator");
const statusIcon = document.getElementById("statusIcon");
const statusText = document.getElementById("statusText");
const lastUpdated = document.getElementById("lastUpdated");
const moistureData = document.getElementById("moistureData");
const loadingIndicator = document.getElementById("loadingIndicator");

// ===== Function: Update Display =====
function updateMoistureDisplay(moistureLevel) {
  // Update angka
  moistureValue.textContent = Math.round(moistureLevel);

  // Tentukan status
  let statusClass, iconEmoji, statusMessage;

  if (moistureLevel < 30) {
    statusClass = "status-dry";
    iconEmoji = "🔥";
    statusMessage = "Too Dry - Needs Water";
  } else if (moistureLevel > 70) {
    statusClass = "status-wet";
    iconEmoji = "💧";
    statusMessage = "Too Wet - Drainage Needed";
  } else {
    statusClass = "status-optimal";
    iconEmoji = "✅";
    statusMessage = "Optimal Moisture";
  }

  // Update UI status
  statusIndicator.className = `status-indicator ${statusClass}`;
  statusIcon.textContent = iconEmoji;
  statusText.textContent = statusMessage;

  // Update waktu
  lastUpdated.textContent = new Date().toLocaleString();

  // Tampilkan data, sembunyikan loading
  loadingIndicator.style.display = "none";
  moistureData.style.display = "block";
}

// ===== Firebase Listener =====
function initializeListener() {
  const moistureRef = ref(db, "soilMoisture");

  onValue(
    moistureRef,
    (snapshot) => {
      if (snapshot.exists()) {
        const data = snapshot.val();
        console.log("Firebase data:", data);
        updateMoistureDisplay(data);
      } else {
        console.warn("⚠️ No data at path soilMoisture");
        loadingIndicator.textContent = "No Data Available";
      }
    },
    (error) => {
      console.error("Firebase error:", error);
      loadingIndicator.textContent = "❌ Error: " + error.message;
    }
  );
}

// ===== Start after DOM Loaded =====
document.addEventListener("DOMContentLoaded", () => {
  loadingIndicator.textContent = "🔄 Connecting...";
  initializeListener();
});
