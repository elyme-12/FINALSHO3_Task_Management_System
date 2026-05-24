# Task Management System

Simple quiz project using Django REST Framework for the backend API and React for the frontend.

## Backend

```bash
cd backend
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

API endpoint:

```text
GET  /api/tasks/
POST /api/tasks/
```

POST body:

```json
{
  "title": "New task",
  "is_completed": false
}
```

## Frontend

```bash
cd frontend
npm install
npm run dev
```

For production, set `VITE_API_URL` to your PythonAnywhere backend endpoint, for example:

```text
VITE_API_URL=https://yourusername.pythonanywhere.com/api/tasks/
```

On PythonAnywhere, set these backend environment values:

```text
DJANGO_DEBUG=False
DJANGO_ALLOWED_HOSTS=yourusername.pythonanywhere.com
CORS_ALLOWED_ORIGINS=https://your-vercel-app.vercel.app
```

## Links To Submit

- GitHub: add your repository URL here
- PythonAnywhere backend: add your deployed backend URL here
- Vercel frontend: add your deployed frontend URL here
