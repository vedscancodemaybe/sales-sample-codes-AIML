// src/components/ChapterWrapper.jsx
import React from "react";

function ChapterWrapper({ id, children, minHeight = "100vh" }) {
  return (
    <section
      id={id}
      data-chapter={id}
      className="chapter-section"
      style={{ minHeight }}
    >
      <div className="chapter-inner">{children}</div>
    </section>
  );
}

export default ChapterWrapper;
