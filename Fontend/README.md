# World of Books Frontend

A React frontend application for browsing books from World of Books website.

## Features

### 🏠 Home Page

- Displays navigation headings from the backend
- Beautiful card-based layout with icons
- Statistics dashboard
- Responsive design

### 📚 Category Page

- Shows categories/subcategories for selected navigation
- Grid layout with category icons
- Breadcrumb navigation
- Category information panel

### 📖 Product Grid Page

- Displays products with pagination
- Product cards with images, titles, authors, and prices
- Page navigation controls
- Data source indicators (cached vs fresh)
- Responsive grid layout

## Setup Instructions

### 1. Install Dependencies

```bash
cd Fontend
npm install react-router-dom axios
```

### 2. Start Development Server

```bash
npm run dev
```

### 3. Make sure Backend is Running

The frontend connects to `http:// https://product-data-explorer-wrcy.onrender.comhost:5000/api` - ensure your backend server is running.

## Navigation Flow

1. **Home** → Click navigation item → **Categories**
2. **Categories** → Click category → **Products**
3. **Products** → View paginated product grid

## API Endpoints Used

- `GET /api/scrape-navigation` - Get navigation headings
- `GET /api/scrape-categories?navId=X&url=Y` - Get categories for navigation
- `GET /api/products/{catId}?page=X&limit=Y&force=true` - Get products with pagination

## Features

### ✨ Responsive Design

- Mobile-first approach
- Grid layouts that adapt to screen size
- Touch-friendly interface

### 🎨 Modern UI

- Clean, modern design with Tailwind CSS
- Smooth transitions and hover effects
- Loading states and error handling
- Custom scrollbars and animations

### 🔄 Real-time Data

- Fresh data scraping with force parameter
- Data source indicators
- Automatic error handling and retry

### 📱 User Experience

- Breadcrumb navigation
- Back button functionality
- Loading spinners
- Error messages with retry options
- Smooth page transitions

## File Structure

```
src/
├── pages/
│   ├── Home.jsx          # Home page with navigation
│   ├── Category.jsx      # Category page with subcategories
│   └── Products.jsx      # Product grid with pagination
├── services/
│   └── api.js           # API service layer
├── App.jsx              # Main app with routing
├── index.css            # Custom styles
└── main.jsx             # App entry point
```

## Customization

### Adding New Features

1. Create new components in `src/pages/`
2. Add API methods in `src/services/api.js`
3. Update routing in `App.jsx`

### Styling

- Uses Tailwind CSS for utility-first styling
- Custom CSS in `index.css` for specific needs
- Responsive breakpoints: sm, md, lg, xl

### API Configuration

- Update `API_BASE_URL` in `src/services/api.js`
- Add new endpoints as needed

## Troubleshooting

### Common Issues

1. **API Connection Failed**

   - Ensure backend server is running on port 5000
   - Check CORS settings in backend
   - Verify API endpoints are correct

2. **No Data Loading**

   - Check browser console for errors
   - Verify backend scraping is working
   - Try force refresh with `?force=true`

3. **Styling Issues**
   - Ensure Tailwind CSS is properly configured
   - Check for CSS conflicts
   - Verify responsive breakpoints

## Development

### Adding New Pages

1. Create component in `src/pages/`
2. Add to routing logic in `App.jsx`
3. Update navigation flow as needed

### API Integration

1. Add new methods to `src/services/api.js`
2. Use in components with proper error handling
3. Add loading states for better UX

## Production Build

```bash
npm run build
```

The built files will be in the `dist/` directory.
