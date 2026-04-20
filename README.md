# 💰 FinTrack — Personal Finance & Expense Analytics

A modern, comprehensive personal finance application built with React. FinTrack helps users track their spending, manage monthly budgets, and visualize their financial habits with ease.

![FinTrack Dashboard Screenshot]() <!-- Add a screenshot of your dashboard here -->

## ✨ Features

- **📊 Comprehensive Dashboard:** Get a bird's-eye view of your finances with total income, total expenses, net balance, and an integrated currency converter.
- **💸 Budget Tracking:** Set a monthly budget, monitor your utilization with a visual progress bar, and receive warnings if you exceed your limits.
- **📉 Visual Analytics:** Interactive charts built with *Recharts* (Pie Charts for categories, Bar/Line charts for monthly trends) to clearly understand where your money goes.
- **📝 Transaction Management:** Easily add, edit, and delete transactions. Includes a robust form with validation built via *react-hook-form* and *Yup*.
- **🔄 Recurring Transactions:** Mark transactions (like Netflix, rent, gym) as recurring and view them separately to know your fixed monthly costs.
- **🔍 Advanced Filtering & Search:** Find specific transactions with a debounced search bar and filter by date range, category, or type (income/expense).
- **🌐 Real-time Currency Conversion:** Fetches live exchange rates so you can view your balance in INR, USD, EUR, GBP, JPY, and AED.

## 🛠️ Tech Stack

- **Framework:** React 19 + Vite
- **Routing:** React Router DOM v7
- **State Management:** React Context API + Custom Hooks (`useTransactions`, `useBudget`, `useCurrency`)
- **Forms & Validation:** React Hook Form + Yup
- **Charts:** Recharts
- **Styling:** Custom CSS with Modern Light Fintech UI (Glassmorphism, Gradients)
- **Notifications:** React Toastify
- **Data Persistence:** LocalStorage API
- **External API:** ExchangeRate-API (for live currency conversions)

## 🚀 Getting Started

### Prerequisites

Make sure you have Node.js installed on your machine.

### Installation

1. Clone this repository:
   ```bash
   git clone https://github.com/yourusername/fintrack.git
   cd fintrack
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`.

## 📁 Folder Structure

```
src/
├── components/       # Reusable UI components (TransactionCard, Charts, Filters, etc.)
├── context/          # Global state management (FinanceContext)
├── hooks/            # Custom React Hooks (useTransactions, useBudget, useCurrency)
├── pages/            # Main application pages (Dashboard, Transactions, Budget, Analytics)
├── services/         # API integration (ExchangeRate API)
├── utils/            # Utility functions (Currency formatting, Category constants)
├── App.jsx           # Application routing and layout provider
└── index.css         # Global design tokens and styles (Light Fintech Theme)
```

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).
