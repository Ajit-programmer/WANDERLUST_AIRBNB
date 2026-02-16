# 🏡 Wanderlust - Airbnb Clone

<div align="center">

![Wanderlust Banner](https://img.shields.io/badge/Wanderlust-Full%20Stack-FF5A5F?style=for-the-badge&logo=airbnb&logoColor=white)

**Your Gateway to Dream Stays Around the World** ✈️

[![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Express.js](https://img.shields.io/badge/Express.js-000000?style=flat&logo=express&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=flat&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Bootstrap](https://img.shields.io/badge/Bootstrap-7952B3?style=flat&logo=bootstrap&logoColor=white)](https://getbootstrap.com/)

[Live Demo](#) • [Screenshots](#-screenshots) • [Features](#-features) • [Quick Start](#-quick-start)

</div>

---

## 🎯 What is Wanderlust?

A **full-stack property rental platform** where users can discover unique stays, list their properties, and share experiences through reviews. Built with modern web technologies to deliver a seamless Airbnb-like experience.

<div align="center">

### 🚀 **Built With**

| Frontend | Backend | Database | Auth |
|:--------:|:-------:|:--------:|:----:|
| ![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white) | ![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white) | ![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white) | ![Passport](https://img.shields.io/badge/Passport-34E27A?style=for-the-badge&logo=passport&logoColor=white) |
| ![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white) | ![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white) | ![Mongoose](https://img.shields.io/badge/Mongoose-880000?style=for-the-badge&logoColor=white) | ![Sessions](https://img.shields.io/badge/Sessions-FF6B6B?style=for-the-badge) |
| ![Bootstrap](https://img.shields.io/badge/Bootstrap-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white) | ![EJS](https://img.shields.io/badge/EJS-B4CA65?style=for-the-badge&logo=ejs&logoColor=black) | | |

</div>

---

## ✨ Features

<table>
<tr>
<td width="50%">

### 🔐 User Features
- ✅ Sign Up & Login
- ✅ Secure Authentication
- ✅ Session Management
- ✅ User Profiles
- ✅ Password Protection

</td>
<td width="50%">

### 🏠 Property Features
- ✅ Browse Listings
- ✅ Create New Listings
- ✅ Edit Your Properties
- ✅ Delete Listings
- ✅ Property Details Page

</td>
</tr>
<tr>
<td width="50%">

### ⭐ Review System
- ✅ Write Reviews
- ✅ Star Ratings
- ✅ Edit Reviews
- ✅ Delete Reviews
- ✅ Review Management

</td>
<td width="50%">

### 💎 Design Features
- ✅ Responsive Design
- ✅ Mobile Friendly
- ✅ Bootstrap UI
- ✅ Clean Interface
- ✅ Smooth Navigation

</td>
</tr>
</table>

---

## 📸 Screenshots

<div align="center">

### 🏠 Home Page
```
┌─────────────────────────────────────────────────────────┐
│                                                         │
│          🏡 WANDERLUST - Find Your Perfect Stay         │
│                                                         │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐             │
│  │  Beach   │  │ Mountain │  │   City   │             │
│  │  Villa   │  │  Cabin   │  │  Loft    │             │
│  │  $199/nt │  │  $149/nt │  │  $179/nt │             │
│  └──────────┘  └──────────┘  └──────────┘             │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

### ✍️ Create Listing
```
┌─────────────────────────────────────────────────────────┐
│  Add Your Property                                      │
│  ─────────────────                                      │
│                                                         │
│  Property Title:  [________________]                    │
│  Description:     [________________]                    │
│  Price per Night: [________________]                    │
│  Location:        [________________]                    │
│  Image URL:       [________________]                    │
│                                                         │
│              [  Submit Listing  ]                       │
└─────────────────────────────────────────────────────────┘
```

### 💬 Reviews
```
┌─────────────────────────────────────────────────────────┐
│  ⭐⭐⭐⭐⭐  "Amazing place!"                           │
│  - John Doe                                             │
│  ─────────────────────────────────────                  │
│  ⭐⭐⭐⭐    "Great location"                          │
│  - Jane Smith                                           │
└─────────────────────────────────────────────────────────┘
```

</div>

---

## 🚀 Quick Start

### 📋 Prerequisites
```bash
✓ Node.js (v14+)
✓ MongoDB (Local or Atlas)
✓ Git
```

### ⚡ Installation

```bash
# 1️⃣ Clone the repo
git clone https://github.com/Ajit-programmer/WANDERLUST_AIRBNB.git

# 2️⃣ Navigate to folder
cd WANDERLUST_AIRBNB

# 3️⃣ Install dependencies
npm install

# 4️⃣ Start MongoDB
# On Linux/Mac:
sudo systemctl start mongod
# Or just ensure MongoDB is running

# 5️⃣ Run the app
node app.js

# 6️⃣ Open browser
# Visit: http://localhost:8080/listings
```

### 🎉 You're All Set!

---

## 📁 Project Structure

```
WANDERLUST_AIRBNB/
│
├── 📂 models/              # Database schemas
│   ├── listing.js         # Property model
│   ├── review.js          # Review model
│   └── user.js            # User model
│
├── 📂 views/              # EJS templates
│   ├── listings/          # Property pages
│   ├── users/             # Auth pages
│   └── layouts/           # Base templates
│
├── 📂 init/               # Database initialization
│   └── data.js            # Sample data
│
├── 📄 app.js              # Main application file
├── 📄 package.json        # Dependencies
└── 📄 README.md           # You are here!
```

---

## 🛠️ Tech Stack

<div align="center">

```mermaid
graph LR
    A[Client Browser] -->|HTTP Request| B[Express.js Server]
    B -->|Render| C[EJS Templates]
    B -->|Query| D[MongoDB Database]
    B -->|Authenticate| E[Passport.js]
    E -->|Session| F[Connect-Mongo]
    F -->|Store| D
    D -->|Data| B
    B -->|Response| A
```

</div>

---

## 🎨 Key Features Deep Dive

### 🔒 Authentication Flow

```
Sign Up ➜ Create Account ➜ Hash Password ➜ Store in DB
                                              ⬇
Login ➜ Verify Credentials ➜ Create Session ➜ Access Platform
                                              ⬇
Logout ➜ Destroy Session ➜ Redirect to Home
```

### 📝 Listing Workflow

```
Browse ➜ View Details ➜ Check Reviews ➜ Contact Owner
   ⬇
Create ➜ Fill Form ➜ Submit ➜ Save to DB ➜ Display
   ⬇
Edit ➜ Update Details ➜ Save Changes
   ⬇
Delete ➜ Confirm ➜ Remove from DB
```

### ⭐ Review System

```
View Property ➜ Write Review ➜ Rate (1-5 stars) ➜ Submit
                                                    ⬇
                                              Save to DB
                                                    ⬇
                                          Display with Property
```

---

## 💡 API Endpoints

<div align="center">

| Method | Route | Description | Auth Required |
|:------:|:------|:------------|:-------------:|
| `GET` | `/listings` | View all properties | ❌ |
| `GET` | `/listings/:id` | View single property | ❌ |
| `POST` | `/listings` | Create new listing | ✅ |
| `PUT` | `/listings/:id` | Update listing | ✅ |
| `DELETE` | `/listings/:id` | Delete listing | ✅ |
| `POST` | `/listings/:id/reviews` | Add review | ✅ |
| `DELETE` | `/reviews/:id` | Delete review | ✅ |
| `GET` | `/signup` | Signup page | ❌ |
| `POST` | `/signup` | Register user | ❌ |
| `GET` | `/login` | Login page | ❌ |
| `POST` | `/login` | Authenticate user | ❌ |
| `GET` | `/logout` | Logout user | ✅ |

</div>

---

## 🎓 What I Learned

<table>
<tr>
<td width="33%" align="center">

### 🎯 Backend
- RESTful APIs
- MVC Architecture
- Database Design
- Authentication
- Session Management

</td>
<td width="33%" align="center">

### 🎨 Frontend
- Responsive Design
- Bootstrap Framework
- EJS Templating
- Form Validation
- User Experience

</td>
<td width="33%" align="center">

### 🔧 DevOps
- Git Version Control
- NPM Packages
- Environment Setup
- Debugging
- Deployment

</td>
</tr>
</table>

---

## 🚀 Future Enhancements

<div align="center">

| Feature | Status | Priority |
|:--------|:------:|:--------:|
| 🗺️ Map Integration | 📋 Planned | High |
| 💳 Payment Gateway | 📋 Planned | High |
| 📧 Email Notifications | 📋 Planned | Medium |
| 🔍 Advanced Search | 📋 Planned | Medium |
| 📱 Mobile App | 💡 Idea | Low |
| 🌐 Multi-language | 💡 Idea | Low |

</div>

---

## 🤝 Contributing

Love Wanderlust? Want to contribute?

```bash
# 1️⃣ Fork the repo
# 2️⃣ Create your feature branch
git checkout -b feature/AmazingFeature

# 3️⃣ Commit your changes
git commit -m 'Add some AmazingFeature'

# 4️⃣ Push to the branch
git push origin feature/AmazingFeature

# 5️⃣ Open a Pull Request
```

---

## 📞 Connect With Me

<div align="center">

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/ajit-gupta)
[![GitHub](https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Ajit-programmer)
[![Email](https://img.shields.io/badge/Email-D14836?style=for-the-badge&logo=gmail&logoColor=white)](mailto:ajit12sci324@gmail.com)

**Ajit Gupta** | Full Stack Developer

📍 Mumbai, Maharashtra | 🎓 KJSIT | 💻 Computer Science Engineering

</div>

---

## 📜 License

This project is open source and available under the [MIT License](LICENSE).

---

## 🙏 Acknowledgments

<div align="center">

| Resource | Purpose |
|:---------|:--------|
| 🎓 Apna College | Web Development Course |
| 📚 MongoDB Docs | Database Learning |
| 🎨 Bootstrap | UI Framework |
| 💡 Stack Overflow | Problem Solving |
| 🌟 Open Source Community | Inspiration |

</div>

---

<div align="center">

### ⭐ Star this repo if you find it helpful!

**Made with ❤️ and ☕ by Ajit Gupta**

*Last Updated: February 2026*

</div>

---

## 📊 Project Stats

<div align="center">

![Lines of Code](https://img.shields.io/badge/Lines%20of%20Code-1000%2B-blue?style=flat-square)
![Commits](https://img.shields.io/badge/Commits-3-green?style=flat-square)
![Languages](https://img.shields.io/badge/Languages-2-orange?style=flat-square)
![Status](https://img.shields.io/badge/Status-Active-success?style=flat-square)

</div>
