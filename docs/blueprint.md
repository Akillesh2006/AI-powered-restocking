# **App Name**: RetailFlow AI

## Core Features:

- Authentication: User authentication with signup, login, and password reset, protected routes.
- Dashboard: Dashboard with overview cards (total products, low stock, expiring soon, demand forecast) and charts.
- Product Management: Product listing, add, edit, detail pages with QR code generation. All actions use a mock fallback API, allowing UI to function without a backend.
- QR Code Scanning: In-browser QR code scanner that routes to product details or create-product form.
- AI Demand Prediction: AI-powered demand forecasting; The app has the tool to decide when or if the predicted demand exceeds stock thresholds, suggesting restock actions which can then trigger manual reorders or be confirmed as automated restocks through connecting to the /api/restock.
- Expiry Alerts: Notification center for expiry alerts with color-coded badges and toast notifications.
- Settings and Admin: Profile and global settings pages, including CSV import for bulk upload.

## Style Guidelines:

- Primary color: Soft blue (#77B5FE), inspired by a sense of trust and dependability.
- Background color: Light gray (#F5F7FA), almost the same hue as the primary color but very desaturated.
- Accent color: Soft violet (#B19CD9) analogous to the primary color; to convey a feeling of security, creativity, and calmness.
- Body text: 'PT Sans', a clean sans-serif, is suitable for the body, which would then pair well with Playfair.
- Headline font: 'Playfair', a modern sans-serif, for a crisp, clean aesthetic on headings.
- Simple, modern icons to represent product categories, stock levels, and alert types.
- Subtle transitions and animations for page loading and UI interactions to enhance user experience.