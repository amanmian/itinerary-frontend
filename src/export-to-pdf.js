import jsPDF from "jspdf";

export const exportToPDF = (data) => {
  const doc = new jsPDF();
  let y = 10;

  doc.setFontSize(18);
  doc.text(`Travel Itinerary - ${data.destination}`, 10, y);
  y += 10;

  doc.setFontSize(14);
  doc.text(`Estimated Cost: ₹${data.cost_estimate.estimated_total_cost}`, 10, y);
  y += 10;

  const costBreakdown = data.cost_estimate.breakdown;
  doc.setFontSize(12);
  doc.text(`Hotel: ₹${costBreakdown.hotel}`, 10, y);
  y += 7;
  doc.text(`Meals: ₹${costBreakdown.meals}`, 10, y);
  y += 7;
  doc.text(`Transport: ₹${costBreakdown.transport}`, 10, y);
  y += 10;

  data.itinerary.forEach((day) => {
    doc.setFontSize(14);
    doc.text(`Day ${day.day}`, 10, y);
    y += 8;

    doc.setFontSize(12);
    doc.text(`Weather: ${day.weather.summary}, ${day.weather.temperature}`, 10, y);
    y += 7;
    doc.text(`Travel Info: ${day.travel_info}`, 10, y);
    y += 7;

    doc.text("Meals:", 10, y);
    y += 7;
    doc.text(`Breakfast: ${day.meals.breakfast}`, 15, y);
    y += 6;
    doc.text(`Lunch: ${day.meals.lunch}`, 15, y);
    y += 6;
    doc.text(`Dinner: ${day.meals.dinner}`, 15, y);
    y += 8;

    doc.text("Places to Visit:", 10, y);
    y += 6;
    day.places.forEach((place) => {
      doc.text(`• ${place.title}: ${place.description}`, 15, y);
      y += 6;
    });

    y += 10;

    if (y > 270) {
      doc.addPage();
      y = 10;
    }
  });

  doc.addPage();
  y = 10;
  doc.setFontSize(14);
  doc.text("Recommended Hotels", 10, y);
  y += 10;

  data.recommended_hotels.forEach((hotel) => {
    doc.setFontSize(12);
    doc.text(`Name: ${hotel.name}`, 10, y);
    y += 6;
    doc.text(`Location: ${hotel.location}`, 10, y);
    y += 6;
    doc.text(hotel.description, 10, y);
    y += 10;

    if (y > 270) {
      doc.addPage();
      y = 10;
    }
  });

  doc.save("itinerary.pdf");
};
