export const modStyle = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",

  width: "95%",
  maxWidth: "1250px",
  maxHeight: "90vh",

  display: "flex",
  flexDirection: "column",

  bgcolor: "#ffffff",
  borderRadius: "14px",

  boxShadow: "0 25px 70px rgba(15, 23, 42, 0.25)",

  overflow: "hidden",
  outline: "none",

  animation: "modalFadeIn 0.3s ease-out",

  "@media (max-width:600px)": {
    width: "96%",
    maxHeight: "94vh",
    borderRadius: "10px",
  },
};

export const headerStyle = {
  background: "linear-gradient(120deg, #0d47a1 0%, #1976d2 60%, #42a5f5 100%)",
  color: "#ffffff",

  px: 3,
  py: 2,

  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",

  flexShrink: 0,
};

export const iconStyle = {
  width: 42,
  height: 42,
  borderRadius: "10px",

  bgcolor: "rgba(255,255,255,0.16)",

  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};

export const resultInfoStyle = {
  px: 3,
  py: 1.8,

  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",

  borderBottom: "1px solid #e2e8f0",
  bgcolor: "#f8fafc",

  flexShrink: 0,
};

export const tableContainerStyle = {
  flex: 1,
  minHeight: 0,
  overflow: "auto",

  px: 2,
  py: 2,

  bgcolor: "#ffffff",

  "&::-webkit-scrollbar": {
    width: "7px",
    height: "7px",
  },

  "&::-webkit-scrollbar-thumb": {
    bgcolor: "#cbd5e1",
    borderRadius: "10px",
  },

  "&::-webkit-scrollbar-track": {
    bgcolor: "#f1f5f9",
  },
};

export const footerStyle = {
  px: 3,
  py: 1.5,

  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",

  borderTop: "1px solid #e2e8f0",
  bgcolor: "#f8fafc",

  flexShrink: 0,
};


export const modStyleSearch = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",

  width: "96%",
  maxWidth: "1450px",

  height: "88vh",
  maxHeight: "900px",

  display: "flex",
  flexDirection: "column",

  bgcolor: "#ffffff",
  borderRadius: "14px",

  boxShadow: "0 25px 70px rgba(15,23,42,0.25)",

  overflow: "hidden",
  outline: "none",

  animation: "modalFadeIn 0.3s ease-out",

  "@media (max-width: 768px)": {
    width: "97%",
    height: "94vh",
    maxHeight: "94vh",
    borderRadius: "10px",
  },
};
