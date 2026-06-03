import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function FirstAnimation() {
  /* ---------- Basic Animations ---------- */

  const box = {
    width: 100,
    height: 100,
    backgroundColor: "#ff0088",
    borderRadius: 5,
  };

  const box2 = {
    width: 100,
    height: 100,
    backgroundColor: "#9911ff",
    borderRadius: 5,
  };

  const ball = {
    width: 100,
    height: 100,
    backgroundColor: "#dd00ee",
    borderRadius: "50%",
  };

  /* ---------- Toggle ---------- */

  const [isOn, setIsOn] = useState(false);

  const toggleContainer = {
    width: 100,
    height: 50,
    backgroundColor: "#eee",
    borderRadius: 50,
    cursor: "pointer",
    display: "flex",
    padding: 5,
  };

  const handle = {
    width: 40,
    height: 40,
    backgroundColor: "#9911ff",
    borderRadius: "50%",
  };

  /* ---------- Tabs ---------- */

  const ingredients = [
    { icon: "🍅", label: "Tomato" },
    { icon: "🥬", label: "Lettuce" },
    { icon: "🧀", label: "Cheese" },
  ];

  const [selectedTab, setSelectedTab] = useState(ingredients[0]);

  /* ---------- Cards Data ---------- */

  const food = [
    ["🍅", 340, 10],
    ["🍊", 20, 40],
    ["🍋", 60, 90],
    ["🍐", 80, 120],
    ["🍏", 100, 140],
    ["🫐", 205, 245],
  ];

  return (
    <div style={{ padding: 40 }}>
      {/* Row Animations */}
      <div style={{ display: "flex", gap: 30 }}>
        <motion.div
          style={box}
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1 }}
        />

        <motion.div
          style={ball}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", bounce: 0.5 }}
        />

        <motion.div
          style={box2}
          whileHover={{ scale: 1.2 }}
          whileTap={{ scale: 0.8 }}
        />

        <div
          onClick={() => setIsOn(!isOn)}
          style={{
            ...toggleContainer,
            justifyContent: isOn ? "flex-start" : "flex-end",
          }}
        >
          <motion.div layout style={handle} />
        </div>
      </div>

      {/* Tabs */}
      <div style={{ marginTop: 50 }}>
        <ul style={{ display: "flex", listStyle: "none", padding: 0 }}>
          {ingredients.map((item) => (
            <motion.li
              key={item.label}
              style={{ padding: "10px 15px", cursor: "pointer" }}
              onClick={() => setSelectedTab(item)}
            >
              {item.icon} {item.label}
            </motion.li>
          ))}
        </ul>

        <AnimatePresence mode="wait">
          <motion.div
            key={selectedTab.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            style={{ fontSize: 100 }}
          >
            {selectedTab.icon}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Scroll Cards */}
      <div style={{ marginTop: 100 }}>
        {food.map(([emoji, hueA, hueB], i) => (
          <Card key={i} emoji={emoji} hueA={hueA} hueB={hueB} />
        ))}
      </div>
    </div>
  );
}

/* ---------- Card Component ---------- */

function Card({ emoji, hueA, hueB }) {
  const background = `linear-gradient(306deg, hsl(${hueA},100%,50%), hsl(${hueB},100%,50%))`;

  return (
    <motion.div
      style={{
        height: 300,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 80,
        background,
        borderRadius: 20,
        fontSize: 120,
      }}
      initial={{ y: 200, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ type: "spring", bounce: 0.4 }}
    >
      {emoji}
    </motion.div>
  );
}
