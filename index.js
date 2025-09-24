import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';

const app = express();
const PORT = process.env.PORT || 3000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, 'public')));

const users = [];

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/template/:filename', (req, res) => {
    const filename = req.params.filename;
    res.sendFile(path.join(__dirname, 'public', 'template', filename));
});

//SUendpoint
app.post('/signup', (req, res) => {
    const { firstname, lastname, email, birthdate, password, repassword } = req.body;

    if (!firstname || !lastname || !email || !birthdate || !password || !repassword) {
        return res.json({ success: false, message: 'All fields are required' });
    }

    if (password !== repassword) {
        return res.json({ success: false, message: 'Passwords do not match' });
    }

    if (users.find(user => user.email === email)) {
        return res.json({ success: false, message: 'User already exists with this email' });
    }

    const newUser = {
        id: Date.now().toString(),
        firstname,
        lastname,
        email,
        birthdate,
        password 
    };

    users.push(newUser);
    console.log('New user registered:', { email: newUser.email, firstname: newUser.firstname });
    res.json({ success: true, message: 'Signup successful! You can now login.' });
});

//LIendpoint
app.post('/login', (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.json({ success: false, message: 'Email and password are required' });
    }

    const user = users.find(user => user.email === email && user.password === password);
    
    if (user) {
        res.json({ 
            success: true, 
            message: 'Login successful!', 
            user: { 
                firstname: user.firstname, 
                lastname: user.lastname, 
                email: user.email 
            } 
        });
    } else {
        res.json({ success: false, message: 'Invalid email or password' });
    }
});

app.get('/users', (req, res) => {
    res.json(users);
});

app.listen(PORT, () => {
    console.log('Server running at http://localhost:3000');
    console.log('Users array ready for storage');
});