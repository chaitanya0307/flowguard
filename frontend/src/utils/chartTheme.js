// Colours used inside charts.
// Recharts draws SVG and needs real colour values (hex), not CSS variables, so they live here.
// The two series colours were checked for contrast on white and for colour-blind safety.
export const chartTheme = {
  surface: '#FFFFFF',
  text: '#101C2C', // Midnight Navy: values and labels
  textMuted: '#5B6B7B', // axis ticks and legends
  grid: '#E7ECF1', // hairline gridlines
  axis: '#C5CFD9', // baseline
  hover: 'rgba(16, 28, 44, 0.05)', // soft highlight behind a hovered bar
  opened: '#3A64C8', // series 1: blue
  resolved: '#0F9B80', // series 2: teal
}