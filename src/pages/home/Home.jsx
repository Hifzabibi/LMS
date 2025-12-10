export default function Home() {
  return (
    <div style={styles.container}>
      <h1 style={styles.text}>Welcome to Our Website</h1>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
  },
  text: {
    fontSize: "40px",
    fontWeight: "bold",
    color: "#333",
  },
};
