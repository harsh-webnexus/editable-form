require("dotenv").config();

const express = require("express");
const cors = require("cors");
const { google } = require("googleapis");

const app = express();

app.use(cors());
app.use(express.json());

// ENV VARIABLES
const PORT = process.env.PORT || 5000;

const SPREADSHEET_ID =
  process.env.GOOGLE_SHEET_ID;

const SHEET_NAME =
  process.env.GOOGLE_SHEET_NAME;

// GOOGLE AUTH
const auth = new google.auth.GoogleAuth({
  keyFile: "service-account.json",
  scopes: [
    "https://www.googleapis.com/auth/spreadsheets",
  ],
});

// GOOGLE SHEETS
const sheets = google.sheets({
  version: "v4",
  auth,
});

// TEST ROUTE
app.get("/", (req, res) => {
  res.send("Server Running");
});

// SEARCH USERS
app.get("/search", async (req, res) => {

  try {

    const query = req.query.query
      ?.toString()
      .trim()
      .toLowerCase();

    if (!query) {

      return res.json([]);
    }

    // GET SHEET DATA
    const response =
      await sheets.spreadsheets.values.get({
        spreadsheetId: SPREADSHEET_ID,
        range: `${SHEET_NAME}!A:E`,
      });

    const rows = response.data.values || [];

    // REMOVE HEADER
    const dataRows = rows.slice(1);

    // FILTER MATCHES
    const matchedUsers = dataRows.filter((row) =>

      row.some((cell) =>
        cell
          ?.toString()
          .toLowerCase()
          .includes(query)
      )
    );

    // FORMAT RESPONSE
    const formattedUsers = matchedUsers.map(
      (user) => ({
        name: user[0] || "",
        email: user[1] || "",
        phone: user[2] || "",
        qualification: user[3] || "",
        tracking_id: user[4] || "",
      })
    );

    res.json(formattedUsers);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
});
// GET SINGLE USER BY TRACKING ID
// GET SINGLE USER
app.get("/user/:trackingId", async (req, res) => {

  try {

    const trackingId = req.params.trackingId;

    const response =
      await sheets.spreadsheets.values.get({
        spreadsheetId: SPREADSHEET_ID,
        range: `${SHEET_NAME}!A:E`,
      });

    const rows = response.data.values || [];

    const dataRows = rows.slice(1);

    const user = dataRows.find(
      (row) =>
        row[4]
          ?.trim()
          .toLowerCase() ===
        trackingId.trim().toLowerCase()
    );

    if (!user) {

      return res.status(404).json({
        message: "User not found",
      });
    }

    res.json({
      name: user[0] || "",
      email: user[1] || "",
      phone: user[2] || "",
      qualification: user[3] || "",
      tracking_id: user[4] || "",
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
});
// UPDATE USER
app.put("/user/:trackingId", async (req, res) => {

  try {

    const trackingId =
      req.params.trackingId;

    const {
      name,
      email,
      phone,
      qualification,
    } = req.body;

    // GET DATA
    const response =
      await sheets.spreadsheets.values.get({
        spreadsheetId: SPREADSHEET_ID,
        range: `${SHEET_NAME}!A:E`,
      });

    const rows = response.data.values || [];

    // FIND ROW INDEX
    const rowIndex = rows.findIndex(
      (row) =>
        row[4]
          ?.trim()
          .toLowerCase() ===
        trackingId.trim().toLowerCase()
    );

    if (rowIndex === -1) {

      return res.status(404).json({
        message: "User not found",
      });
    }

    // SHEET ROW NUMBER
    const sheetRowNumber =
      rowIndex + 1;

    // UPDATE EXISTING ROW
    await sheets.spreadsheets.values.update({
      spreadsheetId: SPREADSHEET_ID,

      range: `${SHEET_NAME}!A${sheetRowNumber}:E${sheetRowNumber}`,

      valueInputOption: "RAW",

      requestBody: {
        values: [[
          name,
          email,
          phone,
          qualification,
          trackingId,
        ]],
      },
    });

    res.json({
      message:
        "User updated successfully",
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
});

// SERVER
app.listen(PORT, () => {

  console.log(
    `Server running on port ${PORT}`
  );
});