interface MarkdownRendererProps {
  content: string;
}

const MarkdownRenderer = ({ content }: MarkdownRendererProps) => {
  const renderContent = (text: string) => {
    const lines = text.trim().split("\n");
    const elements: JSX.Element[] = [];
    let i = 0;
    let key = 0;

    while (i < lines.length) {
      const line = lines[i];

      // Code block
      if (line.trim().startsWith("```")) {
        const codeLines: string[] = [];
        i++;
        while (i < lines.length && !lines[i].trim().startsWith("```")) {
          codeLines.push(lines[i]);
          i++;
        }
        elements.push(
          <pre key={key++}>
            <code>{codeLines.join("\n")}</code>
          </pre>
        );
        i++;
        continue;
      }

      // Table
      if (line.includes("|") && line.trim().startsWith("|")) {
        const tableLines: string[] = [];
        while (i < lines.length && lines[i].includes("|") && lines[i].trim().startsWith("|")) {
          tableLines.push(lines[i]);
          i++;
        }
        const rows = tableLines
          .filter((l) => !l.match(/^\|[\s-|]+\|$/))
          .map((l) =>
            l.split("|").filter((c) => c.trim() !== "").map((c) => c.trim())
          );
        if (rows.length > 0) {
          elements.push(
            <table key={key++}>
              <thead>
                <tr>
                  {rows[0].map((h, hi) => (
                    <th key={hi}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.slice(1).map((row, ri) => (
                  <tr key={ri}>
                    {row.map((cell, ci) => (
                      <td key={ci} dangerouslySetInnerHTML={{ __html: inlineFormat(cell) }} />
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          );
        }
        continue;
      }

      // Headings
      if (line.startsWith("### ")) {
        elements.push(<h3 key={key++}>{line.slice(4)}</h3>);
        i++;
        continue;
      }
      if (line.startsWith("## ")) {
        elements.push(<h2 key={key++}>{line.slice(3)}</h2>);
        i++;
        continue;
      }

      // List items
      if (line.trim().startsWith("- ")) {
        const items: string[] = [];
        while (i < lines.length && lines[i].trim().startsWith("- ")) {
          items.push(lines[i].trim().slice(2));
          i++;
        }
        elements.push(
          <ul key={key++}>
            {items.map((item, idx) => (
              <li key={idx} dangerouslySetInnerHTML={{ __html: inlineFormat(item) }} />
            ))}
          </ul>
        );
        continue;
      }

      // Numbered list
      if (line.trim().match(/^\d+\.\s/)) {
        const items: string[] = [];
        while (i < lines.length && lines[i].trim().match(/^\d+\.\s/)) {
          items.push(lines[i].trim().replace(/^\d+\.\s/, ""));
          i++;
        }
        elements.push(
          <ol key={key++}>
            {items.map((item, idx) => (
              <li key={idx} dangerouslySetInnerHTML={{ __html: inlineFormat(item) }} />
            ))}
          </ol>
        );
        continue;
      }

      // Empty line
      if (line.trim() === "") {
        i++;
        continue;
      }

      // Paragraph
      elements.push(
        <p key={key++} dangerouslySetInnerHTML={{ __html: inlineFormat(line) }} />
      );
      i++;
    }

    return elements;
  };

  const inlineFormat = (text: string): string => {
    return text
      .replace(/`([^`]+)`/g, "<code>$1</code>")
      .replace(/\*\*\[([^\]]+)\]\*\*/g, "<strong>[$1]</strong>")
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
      .replace(/\*([^*]+)\*/g, "<em>$1</em>");
  };

  return <div className="prose">{renderContent(content)}</div>;
};

export default MarkdownRenderer;
