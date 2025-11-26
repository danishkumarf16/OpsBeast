// src/components/LoadingSpinner.jsx
export default function LoadingSpinner() {
  return (
    <div style={spinnerContainer}>
      <div style={spinner}></div>
    </div>
  );
}

const spinnerContainer = {
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  minHeight: "200px",
};

const spinner = {
  width: "40px",
  height: "40px",
  border: "4px solid #ddd",
  borderTop: "4px solid #343a40",
  borderRadius: "50%",
  animation: "spin 1s linear infinite",
};

// CSS global style add karo:
