import React, { useState } from "react";
import "./App.css";

// Static emoji list
const emojiList = [
  { character: "😀", name: "Happy", image: "https://twemoji.maxcdn.com/v/latest/72x72/1f600.png" },
  { character: "😄", name: "Smile", image: "https://twemoji.maxcdn.com/v/latest/72x72/1f604.png" },
  { character: "😂", name: "Laughter", image: "https://twemoji.maxcdn.com/v/latest/72x72/1f602.png" },
  { character: "😊", name: "Blushing Happy", image: "https://twemoji.maxcdn.com/v/latest/72x72/1f60a.png" },
  { character: "😢", name: "Sad", image: "https://twemoji.maxcdn.com/v/latest/72x72/1f622.png" },
  { character: "😭", name: "Cry", image: "https://twemoji.maxcdn.com/v/latest/72x72/1f62d.png" },
];

export default function App() {
  const [query, setQuery] = useState("");
  const [filteredEmojis, setFilteredEmojis] = useState([]);

  const handleSearch = () => {
    const results = emojiList.filter((emoji) =>
      emoji.name.toLowerCase().includes(query.toLowerCase()) &&
      (emoji.name.toLowerCase().includes("happy") ||
       emoji.name.toLowerCase().includes("sad") ||
       emoji.name.toLowerCase().includes("cry"))
    );
    setFilteredEmojis(results);
  };

  const copyToClipboard = (char) => {
    navigator.clipboard.writeText(char);
    alert(`Copied "${char}" to clipboard!`);
  };

  return (
    <div className="app-container">
      <h1>Emoji Finder</h1>

      <div className="search-container">
        <input
          type="text"
          placeholder="Search happy, sad, cry..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button onClick={handleSearch}>🔍 Search</button>
      </div>

      <div className="emoji-grid">
        {filteredEmojis.length > 0 ? (
          filteredEmojis.map((emoji, index) => (
            <div
              key={index}
              className="emoji-card"
              onClick={() => copyToClipboard(emoji.character)}
              title={`Click to copy: ${emoji.name}`}
            >
              <img
                src={emoji.image}
                alt={emoji.name}
                style={{ width: "48px", height: "48px" }}
              />
              <div style={{ marginTop: "10px", fontSize: "1rem" }}>
                {emoji.character}
              </div>
            </div>
          ))
        ) : (
          <p className="no-result">No matching emojis found</p>
        )}
      </div>
    </div>
  );
}
