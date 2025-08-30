function Spinner() {
  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <div
        style={{
          border: "6px solid #f3f3f3",
          borderTop: "6px solid #3498db",
          borderRadius: "50%",
          width: "40px",
          height: "40px",
          margin: "auto",
          animation: "spin 1s linear infinite",
        }}
      ></div>
      <p>Loading...</p>
      <style>
        {`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}
      </style>
    </div>
  );
}

export default Spinner;
