# 🚀 Serverless Image Uploader

[![AWS](https://img.shields.io/badge/AWS-Cloud-orange?logo=amazonaws)](https://aws.amazon.com/)
[![Vercel](https://img.shields.io/badge/Frontend-Deployed-black?logo=vercel)](https://vercel.com/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6-yellow?logo=javascript)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

A cloud-native **Serverless Image Uploader** built using **AWS Lambda, Amazon S3, API Gateway**, and a lightweight **HTML/CSS/JavaScript** frontend. This application allows users to upload images directly to cloud storage without managing any servers.

---

## 🌐 Live Demo

🔗 **Frontend:** https://serverless-image-uploader.vercel.app/

---

## 📸 Project Preview


```text
images/
└── homepage.png


---

# 📖 Overview

This project demonstrates how to build a **serverless web application** using AWS cloud services. The frontend is hosted on **Vercel**, while the backend is powered by **AWS Lambda** and exposed through **Amazon API Gateway**. Uploaded images are securely stored in **Amazon S3**.

The application follows a serverless architecture, eliminating the need to provision or maintain traditional web servers.

---

# ✨ Features

- 📤 Upload images from the browser
- ☁️ Store images securely in Amazon S3
- ⚡ Serverless backend using AWS Lambda
- 🔗 REST API using Amazon API Gateway
- 🌍 Fast frontend deployment using Vercel
- 📱 Responsive and user-friendly interface
- 🔒 Cloud-based architecture with minimal infrastructure management

---

# 🏗️ Architecture

```text
                User
                  │
                  ▼
        HTML / CSS / JavaScript
                  │
                  ▼
             Amazon API Gateway
                  │
                  ▼
             AWS Lambda Function
                  │
                  ▼
              Amazon S3 Bucket
```

---

# 🛠️ Tech Stack

### Frontend

- HTML5
- CSS3
- JavaScript (ES6)

### Cloud Services

- AWS Lambda
- Amazon API Gateway
- Amazon S3

### Deployment

- Vercel
- GitHub

---

# 📂 Project Structure

```text
serverless-image-uploader/
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── images/
│   └── homepage.png
│
└── README.md
```

---

# ⚙️ How It Works

1. User selects an image.
2. The frontend sends a request to the AWS API Gateway.
3. API Gateway invokes the AWS Lambda function.
4. Lambda uploads the image to Amazon S3.
5. The application returns a success response.

---

# 🚀 Getting Started

## Clone the Repository

```bash
git clone https://github.com/UpputuriBindu/serverless-image-uploader.git
```

```bash
cd serverless-image-uploader/frontend
```

---

## Run Locally

Simply open:

```text
index.html
```

or use VS Code Live Server.

---

# ☁️ AWS Services Used

| Service | Purpose |
|----------|----------|
| Amazon S3 | Image Storage |
| AWS Lambda | Backend Processing |
| Amazon API Gateway | REST API |
| IAM | Permissions & Security |

---

# 📌 Future Improvements

- User authentication
- Image preview before upload
- Upload progress bar
- Drag-and-drop upload
- Multiple image upload
- Image compression
- Image gallery
- Delete uploaded images
- Download uploaded images

---

# 🎯 Learning Outcomes

Through this project, I gained hands-on experience with:

- Serverless Computing
- AWS Cloud Services
- REST API Integration
- Frontend Deployment
- Cloud Storage
- API Communication
- Static Website Hosting

---

# 👩‍💻 Author

**Bindu Abhi Sathvika**

- GitHub: https://github.com/UpputuriBindu
- LinkedIn: https://www.linkedin.com/in/bindu-abhi-sathvika-upputuri-620a382b1

---

# 📄 License

This project is licensed under the MIT License.

---

⭐ If you found this project helpful, consider giving it a star on GitHub!
