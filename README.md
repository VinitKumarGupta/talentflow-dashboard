# 🎓 TalentFlow - Candidate Management Dashboard

A modern, high-performance Applicant Tracking System (ATS) dashboard built for managing candidate pipelines with ease. Featuring a premium dark-mode UI, real-time searching, and dynamic application tracking.

## ✨ Features

- **Real-time Search**: Instant candidate filtering by name.
- **Status Management**: Track candidates through "Pending", "Reviewed", "Accepted", and "Rejected" stages.
- **Premium UI**: Glassmorphism effects, smooth animations, and responsive dark theme.
- **Dynamic Add**: Add new candidates with automated form validation.
- **Responsive Design**: Optimized for mobile, tablet, and desktop viewing.
- **Detailed Profiles**: View comprehensive candidate info including skills, contact details, and status.

## 🛠️ Tech Stack

- **React.js**: UI Framework
- **Vite**: Ultra-fast build tool
- **Tailwind CSS**: Utility-first styling
- **Lucide React**: Modern iconography
- **DummyJSON API**: Mock candidate data

## 📂 Project Structure

```text
src/
├── components/
│   ├── ApplicantCard.jsx    # Individual candidate cards
│   ├── ApplicantModal.jsx   # Detailed candidate view
│   ├── ApplicantForm.jsx    # Form for adding new applicants
│   ├── SearchFilter.jsx     # Search bar and filter logic
├── App.jsx                  # Main application state and API logic
├── main.jsx                 # Entry point
└── index.css                # Global styles and Tailwind config
```

## 🚀 Setup Instructions

1. **Clone the repository**:
   ```bash
   git clone <your-repo-url>
   cd candidate-management-dashboard
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run development server**:
   ```bash
   npm run dev
   ```

4. **Build for production**:
   ```bash
   npm run build
   ```

## 📡 API Reference

This project uses the [DummyJSON Users API](https://dummyjson.com/users) for mock applicant data. Skills and application statuses are dynamically generated on-the-fly for simulation.

---

Built with ❤️ by Vinit.
