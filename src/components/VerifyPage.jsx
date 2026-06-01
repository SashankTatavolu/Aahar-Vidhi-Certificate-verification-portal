import React, { useState, useEffect } from "react";
import axios from "axios";

const API_URL =
  "https://script.google.com/macros/s/AKfycbybuUCL67xCaGqJvRWVuENih1nda8KMzCfqmcKnMoZDg8DBc1un3Oq9JN82XQV5sala8g/exec";

export default function VerifyPage() {
  const [certificateId, setCertificateId] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const verifyCertificate = async (id) => {
    if (!id) return;

    setLoading(true);

    try {
      const response = await axios.get(
        `${API_URL}?id=${id}`
      );

      setResult(response.data);
    } catch (error) {
      console.error(error);
    }

    setLoading(false);
  };

  useEffect(() => {
    const params = new URLSearchParams(
      window.location.search
    );

    const id = params.get("id");

    if (id) {
      setCertificateId(id);
      verifyCertificate(id);
    }
  }, []);

  return (
    <div className="verify-container">

      <div className="header">
        <h1>AAHAAR VIDHI</h1>
        <h2>Certificate Verification</h2>

        <p>
          Verify the authenticity of certificates
          issued by Aahaar Vidhi.
        </p>
      </div>

      <div className="search-card">

        <label>
          Enter Certificate ID
        </label>

        <input
          type="text"
          value={certificateId}
          onChange={(e) =>
            setCertificateId(e.target.value)
          }
          placeholder="AV-2026-L1-001"
        />

        <button
          onClick={() =>
            verifyCertificate(certificateId)
          }
        >
          VERIFY
        </button>

      </div>

      {loading && (
        <div className="loading">
          Verifying...
        </div>
      )}

      {result && result.found && (

        <div className="success-card">

          <h3>
            ✅ Certificate Verified
          </h3>

          <p>
            <strong>
              Participant Name:
            </strong>{" "}
            {result.name}
          </p>

          <p>
            <strong>
              Program:
            </strong>{" "}
            {result.workshop}
          </p>

          <p>
            <strong>
              Level:
            </strong>{" "}
            {result.level}
          </p>

          <p>
            <strong>
              Workshop Dates:
            </strong>{" "}
            {result.date}
          </p>

          <p>
            <strong>
              Venue:
            </strong>{" "}
            {result.city}
          </p>

          <p>
            <strong>
              Certificate ID:
            </strong>{" "}
            {result.certificateId}
          </p>

          <p>
            <strong>
              Issued By:
            </strong>{" "}
            Aahaar Vidhi
          </p>

        </div>

      )}

      {result && !result.found && (

        <div className="error-card">

          <h3>
            ❌ Certificate Not Found
          </h3>

          <p>
            This certificate does not exist in
            the official database.
          </p>

        </div>

      )}

      <div className="footer-note">

        Only certificates listed in the
        official Aahaar Vidhi database
        are considered valid.

      </div>

    </div>
  );
}