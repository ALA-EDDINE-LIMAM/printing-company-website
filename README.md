# Printing Company Website

This is a React application for a printing company that showcases its products and services. The website includes various components and pages to provide a comprehensive user experience.

## Project Structure

```
printing-company-website
├── src
│   ├── index.tsx
│   ├── App.tsx
│   ├── components
│   │   ├── common
│   │   │   ├── Header.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── Navbar.tsx
│   │   │   ├── Button.tsx
│   │   │   └── Card.tsx
│   │   ├── home
│   │   │   ├── Hero.tsx
│   │   │   ├── Services.tsx
│   │   │   └── Testimonials.tsx
│   │   ├── products
│   │   │   ├── ProductCard.tsx
│   │   │   ├── ProductGrid.tsx
│   │   │   └── ProductFilter.tsx
│   │   ├── services
│   │   │   ├── ServiceCard.tsx
│   │   │   └── ServiceList.tsx
│   │   ├── contact
│   │   │   ├── ContactForm.tsx
│   │   │   └── ContactInfo.tsx
│   │   └── quote
│   │       ├── QuoteForm.tsx
│   │       └── QuoteCalculator.tsx
│   ├── pages
│   │   ├── Home.tsx
│   │   ├── Products.tsx
│   │   ├── Services.tsx
│   │   ├── About.tsx
│   │   ├── Contact.tsx
│   │   ├── GetQuote.tsx
│   │   └── NotFound.tsx
│   ├── hooks
│   │   └── index.ts
│   ├── utils
│   │   └── index.ts
│   ├── types
│   │   └── index.ts
│   └── styles
│       └── index.css
├── public
│   └── index.html
├── package.json
├── tsconfig.json
└── README.md
```

## Getting Started

To get started with the project, follow these steps:

1. Clone the repository:
   ```
   git clone <repository-url>
   ```

2. Navigate to the project directory:
   ```
   cd printing-company-website
   ```

3. Install the dependencies:
   ```
   npm install
   ```

4. Start the development server:
   ```
   npm start
   ```

5. Open your browser and go to `http://localhost:3000` to view the application.

## Features

- Home page with a hero section, services, and testimonials.
- Products page displaying a grid of products.
- Services page listing all available services.
- Contact page with a contact form and company information.
- Quote page for users to request a quote.
- Responsive design for optimal viewing on various devices.

## Technologies Used

- React
- TypeScript
- CSS
- React Router (for navigation)

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License

This project is licensed under the MIT License.