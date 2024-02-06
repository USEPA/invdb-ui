import Container from '@mui/material/Container';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import './styles.scss';
import { useState } from 'react';

export default function Login() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    const handleUsernameChange = (event) => {
        setUsername(event.target.value);
    };

    const handlePasswordChange = (event) => {
        setPassword(event.target.value);
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        // Here you can add logic to handle the form submission (e.g., authentication)
        console.log('Username:', username);
        console.log('Password:', password);
    };
    return (
        <Container className="container">
            <Paper className="paper" elevation={3}>
                <Typography variant="h5" gutterBottom>
                    Login
                </Typography>
                <form className="form" onSubmit={handleSubmit}>
                    <TextField
                        label="Username"
                        variant="outlined"
                        value={username}
                        onChange={handleUsernameChange}
                        required
                    />
                    <TextField
                        label="Password"
                        type="password"
                        variant="outlined"
                        value={password}
                        onChange={handlePasswordChange}
                        required
                    />
                    <Button type="submit" variant="contained" color="primary" disableElevation>
                        Login
                    </Button>
                </form>
            </Paper>
        </Container>
    );
}
