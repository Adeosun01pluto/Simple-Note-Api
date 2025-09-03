# Simple Notes API

A basic RESTful API for creating, reading, updating, and deleting notes. This project is built with Node.js and Express, using the file system to store data in a JSON file.

This is a great starting point for anyone looking to learn about backend development and fundamental API concepts.

## 🚀 Features

* **Create a note:** `POST /notes`
* **List all notes:** `GET /notes`
* **Get a single note:** `GET /notes/:id`
* **Update a note:** `PUT /notes/:id`
* **Delete a note:** `DELETE /notes/:id`

## 🛠️ Technologies Used

* **Node.js:** The JavaScript runtime environment.
* **Express.js:** A fast, unopinionated, minimalist web framework for Node.js.
* **fs Module:** Node.js's built-in file system module for handling file operations.

## 📦 Getting Started

### Prerequisites

Make sure you have Node.js installed on your machine. You can download it from the official [Node.js website](https://nodejs.org/).

### Installation

1.  Clone this repository to your local machine:
    ```bash
    git clone [https://github.com/YOUR_USERNAME/simple-notes-api.git](https://github.com/adeosun01pluto/simple-notes-api.git)
    cd simple-notes-api
    ```
2.  Install the required npm packages:
    ```bash
    npm install
    ```

### Running the API

To start the server, run the following command in your terminal:

```bash
node server.js