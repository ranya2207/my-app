import { useState } from "react";

export default function Calculator() {
  const [display, setDisplay] = useState("");

  const append = (value) => setDisplay((prev) => prev + value);

  const clear = () => setDisplay("");

  const evaluate = () => {
    try {
      // eslint-disable-next-line no-eval
      const result = eval(display);
      setDisplay(String(result));
    } catch {
      setDisplay("Error");
    }
  };

  const digits = ["7", "8", "9", "4", "5", "6", "1", "2", "3", "0"];
  const operators = ["/", "*", "+", "-"];

  return (
    <div style={styles.wrapper}>
      <input
        type="text"
        readOnly
        value={display}
        data-cy="display"
        style={styles.display}
      />

      <div style={styles.grid}>
        {digits.map((d) => (
          <button
            key={d}
            data-cy={`btn-${d}`}
            onClick={() => append(d)}
            style={styles.button}
          >
            {d}
          </button>
        ))}

        {operators.map((op) => (
          <button
            key={op}
            data-cy={`btn-${op}`}
            onClick={() => append(op)}
            style={styles.button}
          >
            {op}
          </button>
        ))}

        {/* Scientific notation: "5E3" -> 5000 */}
        <button data-cy="btn-E" onClick={() => append("E")} style={styles.button}>
          E
        </button>

        <button data-cy="btn-clear" onClick={clear} style={styles.button}>
          C
        </button>

        <button data-cy="btn-equals" onClick={evaluate} style={styles.button}>
          =
        </button>
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    maxWidth: 260,
    margin: "40px auto",
    fontFamily: "sans-serif",
  },
  display: {
    width: "100%",
    boxSizing: "border-box",
    fontSize: 24,
    padding: "10px 12px",
    marginBottom: 10,
    textAlign: "right",
    border: "1px solid #ccc",
    borderRadius: 6,
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: 8,
  },
  button: {
    fontSize: 18,
    padding: "14px 0",
    border: "1px solid #ccc",
    borderRadius: 6,
    background: "#f5f5f5",
    cursor: "pointer",
  },
};
