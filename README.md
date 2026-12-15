
# AI Study Assistant

## About the Project

AI Study Assistant is a simple web application that I created during my APL training. The goal of this project is to help students understand their study materials with the help of Generative AI.

Users can enter their own text and choose what they want the AI to do.

## Main Features

The website has three main functions:

1. **Explain:** Explains difficult texts in simple English.
2. **Summarize:** Creates a short summary of a text.
3. **Create Questions:** Creates study questions and answers based on the user's text. Users can choose 3, 5, 10, 15 or 20 questions.

## Technologies Used

I used the following technologies to build my project:

- **Python:** For the main application.
- **Flask:** To create the web application.
- **Google Gemini AI:** To generate explanations, summaries and questions.
- **HTML, CSS and JavaScript:** To build the website and make it interactive.
- **AWS EC2:** To host the application online.
- **Nginx and Gunicorn:** To run the application on the server.
- **Git and GitHub:** To save and share my project code.

## How It Works

First, the user opens the website and enters a text.

Then, the user chooses Explain, Summarize or Create Questions.

The application sends the request to Google Gemini AI. Gemini processes the text and creates an answer.

Finally, the answer appears on the website.

## Security

I have added basic security measures to my application.

The Gemini API key is stored separately from the project code. I also use request limits to reduce unnecessary API calls.

The website uses HTTPS and requires a username and password.

## AWS Deployment

I created an AWS EC2 server using Amazon Linux 2023.

I installed Python, Flask, Google GenAI and Gunicorn on the server. I also configured Nginx to connect the website to Gunicorn.

I used systemd so that the application can start automatically when the server starts.

I tested the website online, and all three AI functions worked correctly.

## Live Website

https://13-62-76-254.sslip.io

The website requires login details. I can share them separately with my teacher.

Note: The website address may change if the AWS server receives a new public IP address.

## What I Learned

Through this project, I have learned how to build a web application with Python and Flask, connect it to Generative AI, and host it on AWS.

I have also learned more about Linux, Nginx, Gunicorn, HTTPS, Git and GitHub.

This project has helped me improve my programming, cloud computing and troubleshooting skills.

## Author

Rahmatullah Sharifi

APL Project - 2026

## Version 2.0 - Application Improvements

The following features have been added:

- Language selection: English, Swedish, Persian and Arabic.
- Difficulty levels: Easy, Medium and Advanced.
- Copy Answer: Copy generated AI responses.
- Dark Mode: Switch between light and dark themes.
- Improved design and user experience.
- Input validation for language and difficulty.

## Quality Assurance - Version 2.0

The application was tested using Playwright.

- Total automated tests: 10
- Passed: 10
- Failed: 0
- Execution time: 7.3 seconds
- Pass rate: 100%

The new AI features were also tested manually.
Automated API-related tests use simulated AI responses.


## Detailed Explanation of New Features

### 1. Language Selection

Users can choose between English, Swedish, Persian
and Arabic. The selected language is sent from the
frontend to the Flask backend, which instructs Google
Gemini AI to generate a response in that language.

This makes the application more accessible to students
with different language backgrounds.

### 2. Difficulty Level

Users can choose between Easy, Medium and Advanced.

Easy provides simple explanations for beginners.
Medium provides more detailed explanations.
Advanced provides deeper and more technical explanations.

The Flask backend adjusts the AI instructions according
to the selected difficulty level.

### 3. Copy Answer

The Copy Answer feature allows users to copy generated
AI responses with a single click.

This feature was implemented using JavaScript and the
Clipboard API. A confirmation message appears after
the response has been successfully copied.

### 4. Dark Mode and Improved Design

Users can switch between Light Mode and Dark Mode.

The design was improved using CSS, while JavaScript
and Local Storage are used to remember the selected
theme after refreshing the website.

### 5. Quality Assurance

Four new automated Playwright test cases were added
to verify the new features.

All 10 automated tests passed successfully with
no failed tests. Testing was completed in 7.3 seconds.

### 6. AWS Deployment and Security

Version 2.0 was deployed on the existing AWS EC2 server.
The application uses Gunicorn and Nginx, HTTPS with
a Let's Encrypt certificate, and password protection.

A backup of the previous application version was
created before deployment.

