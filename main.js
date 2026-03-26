import AgoraRTC from "https://esm.sh/agora-rtc-sdk-ng";

let client = null;
let localAudioTrack = null;
let muted = false;

let statusEl;
let logEl;
let muteBtn;
let usersEl;

// Logging
function log(message) {
  console.log(message);
  if (logEl) {
    logEl.textContent += message + "\n";
  }
}

function setStatus(message) {
  if (statusEl) {
    statusEl.innerHTML = `<strong>Status:</strong> ${message}`;
  }
}

// Users count (accurate)
function updateUsersCount() {
  if (!client || !usersEl) return;

  const totalUsers = 1 + client.remoteUsers.length;
  usersEl.innerHTML = `Users in channel: ${totalUsers}`;
}

// Mute button UI
function updateMuteButton() {
  if (muteBtn) {
    muteBtn.textContent = muted ? "Unmute" : "Mute";
  }
}

// Initialize Agora
function initializeClient() {
  client = AgoraRTC.createClient({ mode: "rtc", codec: "vp8" });
  setupEventListeners();
}

// Events
function setupEventListeners() {
  client.on("user-published", async (user, mediaType) => {
    log(`🟢 User joined: ${user.uid}`);

    await client.subscribe(user, mediaType);

    if (mediaType === "audio") {
      user.audioTrack.play();
      log("Playing remote audio 🔊");
    }

    updateUsersCount();
  });

  client.on("user-unpublished", (user) => {
    log(`🔴 User unpublished: ${user.uid}`);
    updateUsersCount();
  });

  client.on("user-left", (user) => {
    log(`🔴 User left: ${user.uid}`);
    updateUsersCount();
  });
}

// Create mic
async function createLocalAudioTrack() {
  log("Requesting microphone...");
  localAudioTrack = await AgoraRTC.createMicrophoneAudioTrack();
  log("Microphone ready 🎤");
}

// JOIN
async function joinChannel() {
  try {
    const appId = document.getElementById("appId").value.trim();
    const channel = document.getElementById("channel").value.trim();
    const token = document.getElementById("token").value.trim() || null;
    const uidInput = document.getElementById("uid").value.trim();
    const uid = uidInput === "" ? null : Number(uidInput);

    if (!appId || !channel) {
      alert("App ID & Channel required");
      return;
    }

    if (!client) {
      initializeClient();
    }

    log("Joining channel...");

    const assignedUid = await client.join(appId, channel, token, uid);
    log(`Joined as UID: ${assignedUid}`);

    await createLocalAudioTrack();

    await client.publish([localAudioTrack]);
    log("Audio published ✅");

    muted = false;
    updateMuteButton();

    setStatus(`Joined: ${channel}`);
    updateUsersCount();
  } catch (err) {
    console.error(err);
    log("Join error: " + (err?.message || err));
    setStatus("Join failed ❌");
  }
}

// LEAVE
async function leaveChannel() {
  try {
    if (localAudioTrack) {
      localAudioTrack.stop();
      localAudioTrack.close();
      localAudioTrack = null;
    }

    if (client) {
      await client.leave();
    }

    muted = false;
    updateMuteButton();

    if (usersEl) {
      usersEl.innerHTML = "Users in channel: 0";
    }

    log("Left channel");
    setStatus("Left call");
  } catch (err) {
    console.error(err);
    log("Leave error: " + (err?.message || err));
  }
}

// MUTE / UNMUTE
async function toggleMute() {
  try {
    if (!localAudioTrack) {
      log("No audio track found");
      return;
    }

    muted = !muted;

    await localAudioTrack.setEnabled(!muted);

    if (muted) {
      log("🔇 Muted");
      setStatus("Muted");
    } else {
      log("🎤 Unmuted");
      setStatus("Unmuted");
    }

    updateMuteButton();
  } catch (err) {
    console.error(err);
    log("Mute error: " + (err?.message || err));
  }
}

// INIT
window.onload = () => {
  statusEl = document.getElementById("status");
  logEl = document.getElementById("log");
  muteBtn = document.getElementById("mute");
  usersEl = document.getElementById("users");

  document.getElementById("join").onclick = joinChannel;
  document.getElementById("leave").onclick = leaveChannel;
  document.getElementById("mute").onclick = toggleMute;

  updateMuteButton();

  log("System ready 🚀");
};
