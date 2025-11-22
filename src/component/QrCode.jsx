import { useState } from "react";

const QrCode = () => {
  const [img, setImg] = useState("");
  const [loading, setLoading] = useState(false);
  const [qrdata, setQRdata] = useState("harish");
  const [qrSize, setQrsize] = useState("150");

  async function generateQR() {
    setLoading(true);

    try {
      const size = parseInt(qrSize);

      if (isNaN(size) || size < 50) {
        alert("Please enter a valid number (min 50)");
        setLoading(false);
        return;
      }

      const url = `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${encodeURIComponent(
        qrdata
      )}&t=${Date.now()}`;

      setImg(url);
    } catch (err) {
      console.error("Error generating QR code", err);
    } finally {
      setLoading(false);
    }
  }
  function download() {
    fetch(img)
      .then((response) => response.blob())
      .then((blob) => {
        const link = document.createElement("a");
        link.href = URL.createObjectURL(blob);
        link.download = "qr.png";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }).catch((error)=>{
      console.error("error downloading")
      
      })
  }

  return (
    <div className="app-container">
      <h1>QR Code Generator</h1>

      {loading && <p>Please wait...</p>}

      {img && <img src={img} className="img-qr" alt="QR code" />}

      <div>
        <label htmlFor="dataInput" className="input-label">
          Data for QR code
        </label>
        <input
          type="text"
          id="dataInput"
          className="data-input-box"
          placeholder="Enter text"
          value={qrdata}
          onChange={(e) => setQRdata(e.target.value)}
        />

        <label htmlFor="sizeInput" className="input-label">
          Image size (e.g., 150)
        </label>
        <input
          value={qrSize}
          onChange={(e) => setQrsize(e.target.value)}
          type="text"
          id="sizeInput"
          className="size-input-box"
          placeholder="Enter image size"
        />

        <button className="gen-btn" disabled={loading} onClick={generateQR}>
          Generate QR code
        </button>

        <button className="download-btn" onClick={download}>
          Download QR code
        </button>
      </div>

      <p>Created by Harish</p>
    </div>
  );
};

export default QrCode;
