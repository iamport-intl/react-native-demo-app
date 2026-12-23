// Copy this file to src/secrets.js and fill in the keys of a TEST merchant.
// src/secrets.js is listed in .gitignore and must never be committed.
//
//   cp src/secrets.example.js src/secrets.js
//
// CHAIPAY_KEY: the merchant's client key (sent with every request).
// SECRET_KEY:  the merchant's secret key. The demo uses it to sign the
//              payment request inside the app. That is for demo use only:
//              a real app must sign on its own server and never ship the
//              secret key in the app.
export const CHAIPAY_KEY = "";
export const SECRET_KEY = "";
