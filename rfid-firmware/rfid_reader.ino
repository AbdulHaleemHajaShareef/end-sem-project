/*
 * Smart Campus RFID Reader
 * ESP32 + RC522 RFID Module
 *
 * Wiring:
 * RC522 → ESP32
 * SDA   → GPIO 5
 * SCK   → GPIO 18
 * MOSI  → GPIO 23
 * MISO  → GPIO 19
 * IRQ   → Not connected
 * GND   → GND
 * RST   → GPIO 22
 * 3.3V  → 3.3V
 */

#include <SPI.h>
#include <MFRC522.h>
#include <WiFi.h>
#include <HTTPClient.h>
#include <ArduinoJson.h>

// RFID pins
#define SS_PIN 5
#define RST_PIN 22

// WiFi credentials - CHANGE THESE
const char* ssid = "YourWiFiSSID";
const char* password = "YourWiFiPassword";

// Backend server URL - CHANGE THIS
const char* serverUrl = "http://192.168.1.100:5000/api/scan";

MFRC522 rfid(SS_PIN, RST_PIN);

// LED indicators (optional)
#define LED_SUCCESS 2
#define LED_ERROR 4

void setup() {
  Serial.begin(115200);

  // Initialize LEDs
  pinMode(LED_SUCCESS, OUTPUT);
  pinMode(LED_ERROR, OUTPUT);

  Serial.println("\n=================================");
  Serial.println("Smart Campus RFID Reader");
  Serial.println("=================================");

  // Initialize SPI
  SPI.begin();

  // Initialize RFID reader
  rfid.PCD_Init();
  Serial.println("RFID Reader initialized");

  // Connect to WiFi
  connectWiFi();

  Serial.println("\nSystem ready. Please tap your card...");
  blinkLED(LED_SUCCESS, 3);
}

void loop() {
  // Check for new card
  if (!rfid.PICC_IsNewCardPresent()) {
    return;
  }

  // Read card UID
  if (!rfid.PICC_ReadCardSerial()) {
    return;
  }

  // Get UID as string
  String uid = getUID();

  Serial.println("\n--- Card Detected ---");
  Serial.print("UID: ");
  Serial.println(uid);

  // Send to backend
  if (WiFi.status() == WL_CONNECTED) {
    sendToBackend(uid);
  } else {
    Serial.println("ERROR: WiFi disconnected!");
    blinkLED(LED_ERROR, 3);
    connectWiFi();
  }

  // Halt PICC
  rfid.PICC_HaltA();
  rfid.PCD_StopCrypto1();

  // Small delay before next read
  delay(2000);
}

void connectWiFi() {
  Serial.print("\nConnecting to WiFi");
  WiFi.begin(ssid, password);

  int attempts = 0;
  while (WiFi.status() != WL_CONNECTED && attempts < 20) {
    delay(500);
    Serial.print(".");
    attempts++;
  }

  if (WiFi.status() == WL_CONNECTED) {
    Serial.println("\nWiFi connected!");
    Serial.print("IP address: ");
    Serial.println(WiFi.localIP());
  } else {
    Serial.println("\nWiFi connection failed!");
    blinkLED(LED_ERROR, 5);
  }
}

String getUID() {
  String uidString = "";
  for (byte i = 0; i < rfid.uid.size; i++) {
    if (rfid.uid.uidByte[i] < 0x10) {
      uidString += "0";
    }
    uidString += String(rfid.uid.uidByte[i], HEX);
  }
  uidString.toUpperCase();
  return uidString;
}

void sendToBackend(String uid) {
  HTTPClient http;

  Serial.println("Sending to backend...");

  http.begin(serverUrl);
  http.addHeader("Content-Type", "application/json");

  // Create JSON payload
  StaticJsonDocument<200> doc;
  doc["uid"] = uid;

  String jsonString;
  serializeJson(doc, jsonString);

  Serial.print("Payload: ");
  Serial.println(jsonString);

  // Send POST request
  int httpResponseCode = http.POST(jsonString);

  if (httpResponseCode > 0) {
    String response = http.getString();
    Serial.print("Response code: ");
    Serial.println(httpResponseCode);
    Serial.print("Response: ");
    Serial.println(response);

    // Parse response
    StaticJsonDocument<1024> responseDoc;
    DeserializationError error = deserializeJson(responseDoc, response);

    if (!error) {
      bool success = responseDoc["success"];

      if (success) {
        Serial.println("✓ Student identified!");

        const char* studentName = responseDoc["data"]["studentInfo"]["name"];
        const char* registerNo = responseDoc["data"]["studentInfo"]["registerNo"];
        const char* department = responseDoc["data"]["studentInfo"]["department"];

        Serial.print("Name: ");
        Serial.println(studentName);
        Serial.print("Register No: ");
        Serial.println(registerNo);
        Serial.print("Department: ");
        Serial.println(department);

        blinkLED(LED_SUCCESS, 2);
      } else {
        Serial.println("✗ Student not found!");
        blinkLED(LED_ERROR, 2);
      }
    }
  } else {
    Serial.print("Error sending request: ");
    Serial.println(httpResponseCode);
    blinkLED(LED_ERROR, 3);
  }

  http.end();
}

void blinkLED(int pin, int times) {
  for (int i = 0; i < times; i++) {
    digitalWrite(pin, HIGH);
    delay(150);
    digitalWrite(pin, LOW);
    delay(150);
  }
}
