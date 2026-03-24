# Step-by-Step TMDB API Key Setup

## Follow These Exact Steps:

### 1. Create TMDB Account
1. Go to https://www.themoviedb.org/
2. Click **"Join"** in the top right
3. Fill in your email, username, and password
4. Verify your email address

### 2. Request API Key
1. After logging in, click your **profile icon** → **"Settings"**
2. Click on the **"API"** tab in the left sidebar
3. Click **"Request an API Key"**
4. Select **"Developer"** as the type
5. Fill in the form:
   - **Application Name**: "Movie List App"
   - **Application URL**: "http://localhost:5173"
   - **Description**: "A React app for browsing and favoriting movies"
6. Accept the terms and submit

### 3. Get Your API Key
1. After approval (usually instant), you'll see your API key
2. It will look like: `abcd1234efgh5678ijkl9012mnop3456`
3. Copy this key (it starts with "v3_auth=" or just the key part)

### 4. Add to Your Project
1. In your project folder, create a file named `.env`
2. Add this line:
   ```
   VITE_API_KEY=your_copied_api_key_here
   ```
3. Replace `your_copied_api_key_here` with your actual API key
4. Save the file

### 5. Restart the App
1. Stop the current dev server (Ctrl+C)
2. Run: `npm run dev`
3. Refresh your browser

## Troubleshooting:
- **API Key Not Working?** Make sure it doesn't have quotes around it
- **Still Showing Demo Data?** Check that the `.env` file is in the project root
- **Permission Denied?** Ensure you requested a "Developer" key, not "Personal"

## Need Help?
If you get stuck at any step, let me know what you see and I'll help you troubleshoot!
