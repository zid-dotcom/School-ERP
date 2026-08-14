/**
 * Utility to export an array of objects or table rows to a downloadable CSV file.
 * @param {Array<Object>} data - Array of records
 * @param {string} filename - Desired filename (without .csv)
 */
export const exportToCSV = (data, filename = "report") => {
  if (!data || !data.length) {
    alert("No data available to export.");
    return;
  }

  // Extract column headers
  const headers = Object.keys(data[0]);

  // Construct CSV lines
  const csvRows = [];
  
  // Header row
  csvRows.push(headers.map(header => `"${header.replace(/"/g, '""')}"`).join(","));

  // Data rows
  for (const row of data) {
    const values = headers.map(header => {
      const val = row[header] !== undefined && row[header] !== null ? row[header] : "";
      const stringVal = typeof val === "object" ? JSON.stringify(val) : String(val);
      return `"${stringVal.replace(/"/g, '""')}"`;
    });
    csvRows.push(values.join(","));
  }

  const csvContent = csvRows.join("\n");
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.setAttribute("href", url);
  link.setAttribute("download", `${filename}_${new Date().toISOString().split("T")[0]}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
