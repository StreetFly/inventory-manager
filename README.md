# Inventory Manager

## Setup

### 1. Download the Repository
 Install dependencies
 ```bash
npm install
```
### 2. Create Environment Variables

Create a `.env` file in the project root.

Add:

```env
API_KEY=your_api_key
COLLECTION_NAME=your_collection_name
PORT=3000
```

Replace the example values with your RESTful API credentials.

### 3. Start the Backend

```bash
npx tsx backend/server.ts
```

The backend runs on:

```text
http://localhost:3000
```

### 4. Start Angular

Open another terminal and run:

```bash
ng serve
```

The Angular application runs on:

```text
http://localhost:4200
```

Open the Angular address in your browser to use the application.

### 5. Use the manager

 You can view objects, add new ones, edit them, delete them, or save them
